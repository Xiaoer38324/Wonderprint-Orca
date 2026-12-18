#include "GRenderPanel.hpp"
#include "GRenderHttpServer.hpp"

#include "GUI_App.hpp"
#include "MainFrame.hpp"
#include "I18N.hpp"
#include "MsgDialog.hpp"
#include "Widgets/WebView.hpp"
#include "libslic3r/AppConfig.hpp"
#include "libslic3r/Utils.hpp"

#include <iomanip>
#include <atomic>
#include <cstring>
#include <random>
#include <sstream>
#include <thread>

#include <nlohmann/json.hpp>

#include <boost/algorithm/string/predicate.hpp>
#include <boost/filesystem/operations.hpp>
#include <boost/log/trivial.hpp>
#include <boost/nowide/fstream.hpp>
#include <wx/sizer.h>
#include <wx/stattext.h>
#include <wx/timer.h>
#include <wx/webview.h>

namespace Slic3r {
namespace GUI {

namespace {

constexpr const char* ASSEMBLY_TITLE_MARKER = "__wonderprint_assembly__|";

std::string make_session_suffix()
{
    std::random_device rd;
    std::mt19937_64 gen((static_cast<uint64_t>(rd()) << 32) ^ static_cast<uint64_t>(rd()));
    std::ostringstream oss;
    oss << std::hex << std::setfill('0') << std::setw(8) << (gen() & 0xffffffffULL);
    return oss.str();
}

bool atomic_replace_file(const boost::filesystem::path& tmp_path,
                         const boost::filesystem::path& dst_path,
                         boost::system::error_code& ec)
{
    ec.clear();
    if (boost::filesystem::exists(dst_path, ec)) {
        boost::filesystem::remove(dst_path, ec);
        if (ec)
            return false;
    }
    ec.clear();
    boost::filesystem::rename(tmp_path, dst_path, ec);
    if (!ec)
        return true;

    // Fallback copy across filesystems if rename fails
    boost::system::error_code copy_ec;
    boost::filesystem::copy_file(tmp_path, dst_path, boost::filesystem::copy_options::overwrite_existing, copy_ec);
    boost::system::error_code rm_ec;
    boost::filesystem::remove(tmp_path, rm_ec);
    if (copy_ec) {
        ec = copy_ec;
        return false;
    }
    ec.clear();
    return true;
}

bool write_text_file_atomic(const boost::filesystem::path& dst_path,
                            const std::string&             text,
                            std::string&                   err_out)
{
    const boost::filesystem::path tmp_path = dst_path.string() + ".tmp";
    {
        boost::nowide::ofstream ofs(tmp_path, std::ios::binary | std::ios::trunc);
        if (!ofs.is_open()) {
            err_out = "Failed to create " + dst_path.filename().string() + ".";
            return false;
        }
        ofs.write(text.data(), static_cast<std::streamsize>(text.size()));
        ofs.flush();
        if (!ofs.good()) {
            err_out = "Failed to write " + dst_path.filename().string() + ".";
            return false;
        }
    }

    boost::system::error_code ec;
    if (!atomic_replace_file(tmp_path, dst_path, ec)) {
        err_out = "Failed to stage " + dst_path.filename().string() + ": " + ec.message();
        return false;
    }
    return true;
}

bool gcode_has_object_boundaries(const boost::filesystem::path& path, std::string& err_out)
{
    boost::nowide::ifstream ifs(path, std::ios::binary);
    if (!ifs.is_open()) {
        err_out = "The sliced G-code file could not be opened.";
        return false;
    }

    bool has_start = false;
    bool has_end   = false;
    std::string line;
    while (std::getline(ifs, line)) {
        if (line.find("; printing object") != std::string::npos ||
            line.find("; start printing object") != std::string::npos ||
            line.find("EXCLUDE_OBJECT_START") != std::string::npos)
            has_start = true;
        if (line.find("; stop printing object") != std::string::npos ||
            line.find("EXCLUDE_OBJECT_END") != std::string::npos)
            has_end = true;
        if (has_start && has_end)
            return true;
    }

    if (!has_start || !has_end) {
        err_out = "The sliced G-code does not contain the object ownership markers required for assembly. "
                  "Enable object labels or object exclusion and slice the plate again.";
        return false;
    }
    return true;
}

struct StagedAssemblyJob
{
    std::string           payload_json;
    boost::filesystem::path stage_dir;
};

// Worker-safe half of prepare_assembly_job(). Validates every G-code and copies all
// session files into the already-created temporary session directory.
bool stage_assembly_job(const GRenderAssemblyJob& job,
                        const boost::filesystem::path& session_dir,
                        const std::string& default_language,
                        StagedAssemblyJob& staged_out,
                        std::string& err_out)
{
    staged_out = StagedAssemblyJob{};
    err_out.clear();

    if (job.plates.empty()) {
        err_out = "No non-empty printable plates were provided for the assembly render.";
        return false;
    }
    if (job.raw_3dmodel_xml.empty() || job.raw_model_settings_xml.empty()) {
        err_out = "The cached original 3MF assembly source is incomplete.";
        return false;
    }

    for (const GRenderAssemblyPlateJob& plate : job.plates) {
        boost::system::error_code ec;
        if (plate.plate_id <= 0 || !boost::filesystem::is_regular_file(plate.gcode_path, ec)) {
            err_out = "A sliced G-code file for an assembly plate could not be found on disk.";
            return false;
        }
        if (!gcode_has_object_boundaries(plate.gcode_path, err_out))
            return false;
        if (plate.meta_json.empty()) {
            err_out = "A plate metadata payload is missing.";
            return false;
        }
    }

    const std::string session_suffix = make_session_suffix();
    const std::string dir_name       = "assembly_" + session_suffix;
    const boost::filesystem::path stage_dir = session_dir / dir_name;
    boost::system::error_code ec;
    boost::filesystem::create_directories(stage_dir, ec);
    if (ec) {
        err_out = "Unable to create the GRender assembly staging directory: " + ec.message();
        return false;
    }

    auto cleanup_stage = [&stage_dir]() {
        boost::system::error_code remove_ec;
        boost::filesystem::remove_all(stage_dir, remove_ec);
    };
    auto fail_stage = [&](const std::string& message) {
        cleanup_stage();
        err_out = message;
        return false;
    };

    if (!write_text_file_atomic(stage_dir / "3dmodel.model", job.raw_3dmodel_xml, err_out))
        return fail_stage(err_out);
    if (!write_text_file_atomic(stage_dir / "model_settings.config", job.raw_model_settings_xml, err_out))
        return fail_stage(err_out);

    nlohmann::json plates_json = nlohmann::json::array();
    for (const GRenderAssemblyPlateJob& plate : job.plates) {
        const std::string gcode_name = "plate_" + std::to_string(plate.plate_id) + ".gcode";
        const std::string meta_name  = "plate_" + std::to_string(plate.plate_id) + ".meta.json";
        const boost::filesystem::path gcode_dst = stage_dir / gcode_name;
        const boost::filesystem::path meta_dst  = stage_dir / meta_name;

        const boost::filesystem::path gcode_tmp = gcode_dst.string() + ".tmp";
        boost::filesystem::copy_file(plate.gcode_path, gcode_tmp,
                                     boost::filesystem::copy_options::overwrite_existing, ec);
        if (ec)
            return fail_stage("Failed to copy the sliced G-code for plate " + std::to_string(plate.plate_id) +
                              ": " + ec.message());
        if (!atomic_replace_file(gcode_tmp, gcode_dst, ec))
            return fail_stage("Failed to stage the sliced G-code for plate " + std::to_string(plate.plate_id) +
                              ": " + ec.message());
        if (!write_text_file_atomic(meta_dst, plate.meta_json, err_out))
            return fail_stage(err_out);

        plates_json.push_back({
            { "plateIndex",  plate.plate_id },
            { "gcodeUrl",    "data/" + dir_name + "/" + gcode_name },
            { "metaUrl",     "data/" + dir_name + "/" + meta_name },
            { "plateOrigin", nlohmann::json::array({ plate.plate_origin_x, plate.plate_origin_y }) },
            { "fileName",    plate.file_name.empty() ? gcode_name : plate.file_name }
        });
    }

    nlohmann::json colors = nlohmann::json::array();
    for (const std::string& color : job.filament_colors)
        colors.push_back(color);

    nlohmann::json tds = nlohmann::json::array();
    for (const std::optional<double>& td : job.filament_tds) {
        if (td.has_value())
            tds.push_back(*td);
        else
            tds.push_back(nullptr);
    }

    nlohmann::json payload = {
        { "sessionId",       session_suffix },
        { "totalPlates",     static_cast<int>(job.plates.size()) },
        { "projectName",     job.project_name },
        { "language",        job.language.empty() ? default_language : job.language },
        { "filamentColors",  std::move(colors) },
        { "filamentTds",     std::move(tds) },
        { "plates",          std::move(plates_json) },
        { "modelXmlUrl",     "data/" + dir_name + "/3dmodel.model" },
        { "settingsXmlUrl",  "data/" + dir_name + "/model_settings.config" }
    };

    staged_out.payload_json = payload.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace);
    staged_out.stage_dir    = stage_dir;
    return true;
}

bool percent_decode_title(const std::string& in, std::string& out)
{
    out.clear();
    out.reserve(in.size());
    auto hex = [](char c) -> int {
        if (c >= '0' && c <= '9') return c - '0';
        if (c >= 'a' && c <= 'f') return 10 + (c - 'a');
        if (c >= 'A' && c <= 'F') return 10 + (c - 'A');
        return -1;
    };
    for (size_t i = 0; i < in.size(); ++i) {
        if (in[i] == '%' && i + 2 < in.size()) {
            const int hi = hex(in[i + 1]);
            const int lo = hex(in[i + 2]);
            if (hi >= 0 && lo >= 0) {
                out.push_back(static_cast<char>((hi << 4) | lo));
                i += 2;
                continue;
            }
        }
        out.push_back(in[i]);
    }
    return true;
}

} // namespace

GRenderPanel::GRenderPanel(wxWindow* parent)
    : wxPanel(parent, wxID_ANY, wxDefaultPosition, wxDefaultSize)
{
    m_destroyed = std::make_shared<std::atomic<bool>>(false);
    SetBackgroundColour(wxColour(11, 13, 18));
    m_sizer = new wxBoxSizer(wxVERTICAL);
    SetSizer(m_sizer);
    m_dispatch_retry_timer = std::make_unique<wxTimer>(this);
    Bind(wxEVT_TIMER, &GRenderPanel::on_dispatch_retry, this, m_dispatch_retry_timer->GetId());
}

GRenderPanel::~GRenderPanel()
{
    m_destroyed->store(true);
    shutdown_and_release();
}

boost::filesystem::path GRenderPanel::static_root_dir()
{
    return boost::filesystem::path(Slic3r::resources_dir()) / "grender";
}

bool GRenderPanel::has_static_resources()
{
    boost::system::error_code ec;
    return boost::filesystem::is_regular_file(static_root_dir() / "index.html", ec);
}

static std::string sanitize_lang_code(const std::string& raw)
{
    std::string out;
    out.reserve(raw.size());
    for (unsigned char ch : raw) {
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9') || ch == '_' || ch == '-') {
            out.push_back(static_cast<char>(ch));
        }
    }
    return out;
}

std::string GRenderPanel::current_app_language_code()
{
    std::string lang = sanitize_lang_code(into_u8(wxGetApp().current_language_code()));
    if (lang.empty() && wxGetApp().app_config) {
        lang = sanitize_lang_code(wxGetApp().app_config->get("language"));
    }
    return lang.empty() ? std::string("en") : lang;
}

bool GRenderPanel::ensure_session_dir(std::string& err_out)
{
    boost::system::error_code ec;
    if (!m_session_dir.empty() && boost::filesystem::is_directory(m_session_dir, ec)) {
        return true;
    }

    const boost::filesystem::path base_tmp = boost::filesystem::temp_directory_path(ec);
    if (ec || base_tmp.empty()) {
        err_out = "Unable to locate system temporary directory.";
        return false;
    }

    const std::string dir_name = "wonderprint_grender_" + std::to_string(get_current_pid()) + "_" + make_session_suffix();
    m_session_dir = base_tmp / dir_name;
    boost::filesystem::create_directories(m_session_dir, ec);
    if (ec) {
        err_out = "Unable to create GRender temporary session directory: " + ec.message();
        m_session_dir.clear();
        return false;
    }
    return true;
}

bool GRenderPanel::prepare_gcode_job(const boost::filesystem::path& src_gcode,
                                       const std::string& meta_json,
                                       std::string& err_out)
{
    ++m_prepare_generation;
    if (m_dispatch_retry_timer)
        m_dispatch_retry_timer->Stop();
    m_dispatch_retry_count = 0;
    // A single-plate render supersedes any queued (not yet dispatched) assembly render.
    m_has_pending_assembly = false;
    m_pending_assembly_json.clear();
    m_assembly_dispatch_token.clear();

    if (!has_static_resources()) {
        err_out = "Missing GRender static resources (resources/grender/index.html).";
        return false;
    }

    boost::system::error_code ec;
    if (!boost::filesystem::is_regular_file(src_gcode, ec)) {
        err_out = "Sliced G-code temporary file was not found on disk.";
        return false;
    }

    if (!ensure_session_dir(err_out)) {
        return false;
    }

    const boost::filesystem::path gcode_tmp = m_session_dir / "job.gcode.tmp";
    const boost::filesystem::path gcode_dst = m_session_dir / "job.gcode";
    boost::filesystem::copy_file(src_gcode, gcode_tmp, boost::filesystem::copy_options::overwrite_existing, ec);
    if (ec) {
        err_out = "Failed to copy G-code file for GRender: " + ec.message();
        return false;
    }
    if (!atomic_replace_file(gcode_tmp, gcode_dst, ec)) {
        err_out = "Failed to stage job.gcode for GRender: " + ec.message();
        return false;
    }

    const boost::filesystem::path meta_tmp = m_session_dir / "meta.json.tmp";
    const boost::filesystem::path meta_dst = m_session_dir / "meta.json";
    {
        boost::nowide::ofstream ofs(meta_tmp, std::ios::binary | std::ios::trunc);
        if (!ofs.is_open()) {
            err_out = "Failed to write temporary meta.json for GRender.";
            return false;
        }
        ofs.write(meta_json.data(), static_cast<std::streamsize>(meta_json.size()));
        ofs.flush();
        if (!ofs.good()) {
            err_out = "Failed while flushing meta.json for GRender.";
            return false;
        }
    }
    if (!atomic_replace_file(meta_tmp, meta_dst, ec)) {
        err_out = "Failed to stage meta.json for GRender: " + ec.message();
        return false;
    }

    m_pending_gcode_rel = "data/job.gcode";
    m_pending_meta_rel  = "data/meta.json";
    m_has_pending_load  = true;
    return true;
}

bool GRenderPanel::prepare_assembly_job(const GRenderAssemblyJob& job, std::string& err_out)
{
    ++m_prepare_generation;
    if (m_dispatch_retry_timer)
        m_dispatch_retry_timer->Stop();
    m_dispatch_retry_count = 0;
    m_has_pending_load = false;
    m_pending_gcode_rel.clear();
    m_pending_meta_rel.clear();
    m_has_pending_assembly = false;
    m_pending_assembly_json.clear();
    m_assembly_dispatch_token.clear();

    if (!has_static_resources()) {
        err_out = "Missing GRender static resources (resources/grender/index.html).";
        return false;
    }
    if (!ensure_session_dir(err_out))
        return false;

    StagedAssemblyJob staged;
    if (!stage_assembly_job(job, m_session_dir, current_app_language_code(), staged, err_out))
        return false;
    apply_staged_assembly(std::move(staged.payload_json), staged.stage_dir);
    return true;
}

void GRenderPanel::prepare_assembly_job_async(GRenderAssemblyJob job)
{
    ++m_prepare_generation;
    if (m_dispatch_retry_timer)
        m_dispatch_retry_timer->Stop();
    m_dispatch_retry_count = 0;
    m_has_pending_load = false;
    m_pending_gcode_rel.clear();
    m_pending_meta_rel.clear();
    m_has_pending_assembly = false;
    m_pending_assembly_json.clear();
    m_assembly_dispatch_token.clear();

    auto show_error = [this](const std::string& message) {
        MessageDialog dlg(wxGetApp().mainframe ? static_cast<wxWindow*>(wxGetApp().mainframe) : this,
                          from_u8(message),
                          _L("Render"),
                          wxOK | wxICON_WARNING);
        dlg.ShowModal();
    };

    if (!has_static_resources()) {
        show_error("Missing GRender static resources (resources/grender/index.html).");
        return;
    }
    std::string err;
    if (!ensure_session_dir(err)) {
        show_error(err);
        return;
    }

    const uint64_t generation        = m_prepare_generation.load();
    const std::string default_language = current_app_language_code();
    const boost::filesystem::path session_dir = m_session_dir;
    auto destroyed = m_destroyed;

    std::thread([this, destroyed, generation, job = std::move(job), session_dir, default_language]() mutable {
        StagedAssemblyJob staged;
        std::string err;
        const bool ok = stage_assembly_job(job, session_dir, default_language, staged, err);
        wxGetApp().CallAfter([this, destroyed, generation, ok, staged = std::move(staged), err = std::move(err)]() mutable {
            if (destroyed->load())
                return;
            if (generation != m_prepare_generation.load()) {
                if (!staged.stage_dir.empty()) {
                    boost::system::error_code remove_ec;
                    boost::filesystem::remove_all(staged.stage_dir, remove_ec);
                }
                return;
            }
            if (!ok) {
                MessageDialog dlg(wxGetApp().mainframe ? static_cast<wxWindow*>(wxGetApp().mainframe) : this,
                                  from_u8(err),
                                  _L("Render"),
                                  wxOK | wxICON_WARNING);
                dlg.ShowModal();
                return;
            }
            apply_staged_assembly(std::move(staged.payload_json), staged.stage_dir);
        });
    }).detach();
}

void GRenderPanel::apply_staged_assembly(std::string payload_json, const boost::filesystem::path& stage_dir)
{
    m_pending_assembly_json = std::move(payload_json);
    m_has_pending_assembly  = true;
    m_assembly_dispatch_token.clear();

    // Keep only the latest assembly staging directory inside this temporary session.
    if (!m_assembly_stage_dir.empty() && m_assembly_stage_dir != stage_dir.string()) {
        boost::system::error_code old_ec;
        boost::filesystem::remove_all(boost::filesystem::path(m_assembly_stage_dir), old_ec);
    }
    m_assembly_stage_dir = stage_dir.string();

    if (m_is_active && m_page_loaded)
        dispatch_pending_assembly();
}

void GRenderPanel::show_placeholder_message(const wxString& msg)
{
    clear_placeholder_message();
    m_placeholder_label = new wxStaticText(this, wxID_ANY, msg, wxDefaultPosition, wxDefaultSize, wxALIGN_CENTRE_HORIZONTAL);
    m_placeholder_label->SetForegroundColour(wxColour(203, 213, 225));
    m_sizer->AddStretchSpacer(1);
    m_sizer->Add(m_placeholder_label, 0, wxALIGN_CENTER | wxALL, FromDIP(24));
    m_sizer->AddStretchSpacer(1);
    Layout();
}

void GRenderPanel::clear_placeholder_message()
{
    if (m_placeholder_label) {
        m_sizer->Clear(true);
        m_placeholder_label = nullptr;
    }
}

bool GRenderPanel::ensure_initialized(bool load_pending_job)
{
    if (m_initialized)
        return true;

    if (!has_static_resources()) {
        const wxString msg = _L("GRender resources were not found (resources/grender/index.html). Please verify the installation package.");
        show_placeholder_message(msg);
        MessageDialog dlg(wxGetApp().mainframe ? static_cast<wxWindow*>(wxGetApp().mainframe) : this,
                          msg,
                          _L("Render"),
                          wxOK | wxICON_INFORMATION);
        dlg.ShowModal();
        return false;
    }

    std::string err;
    if (!ensure_session_dir(err)) {
        const wxString msg = from_u8(err);
        show_placeholder_message(msg);
        MessageDialog dlg(wxGetApp().mainframe ? static_cast<wxWindow*>(wxGetApp().mainframe) : this,
                          msg,
                          _L("Render"),
                          wxOK | wxICON_WARNING);
        dlg.ShowModal();
        return false;
    }

    auto server = std::make_unique<GRenderHttpServer>();
    if (!server->start(static_root_dir(), m_session_dir)) {
        const wxString msg = _L("Failed to start the local loopback HTTP server for GRender.");
        show_placeholder_message(msg);
        MessageDialog dlg(wxGetApp().mainframe ? static_cast<wxWindow*>(wxGetApp().mainframe) : this,
                          msg,
                          _L("Render"),
                          wxOK | wxICON_WARNING);
        dlg.ShowModal();
        return false;
    }

    std::string query = "embedded=1";
    if (load_pending_job && !m_pending_gcode_rel.empty()) {
        query += "&gcode=" + m_pending_gcode_rel;
        if (!m_pending_meta_rel.empty()) {
            query += "&meta=" + m_pending_meta_rel;
        }
        m_has_pending_load = false;
    } else {
        query += "&empty=1";
    }
    query += "&lang=" + current_app_language_code();

    const std::string entry = server->entry_url(query);
    BOOST_LOG_TRIVIAL(info) << "GRenderPanel: initializing WebView with " << entry;

    clear_placeholder_message();

    // Create the webview without a URL, bind the load/title handlers first and only then
    // start the navigation. If we let CreateWebView navigate immediately, the page (served
    // from loopback and usually instant) can finish loading before wxEVT_WEBVIEW_LOADED is
    // bound. The pending assembly job would then never be dispatched: the tab switches to
    // GRender, shows the page, but no data is sent until the tab is re-activated later.
    wxWebView* webview = WebView::CreateWebView(this, wxString());
    if (!webview) {
        server->stop();
        const wxString msg = _L("Failed to initialize the embedded WebView runtime for GRender.");
        show_placeholder_message(msg);
        MessageDialog dlg(wxGetApp().mainframe ? static_cast<wxWindow*>(wxGetApp().mainframe) : this,
                          msg,
                          _L("Render"),
                          wxOK | wxICON_WARNING);
        dlg.ShowModal();
        return false;
    }

    m_server  = std::move(server);
    m_webview = webview;
    m_initialized = true;
    m_page_loaded = false;
    m_webview->EnableAccessToDevTools(wxGetApp().app_config->get_bool("developer_mode"));
    m_webview->Bind(wxEVT_WEBVIEW_LOADED, &GRenderPanel::on_webview_loaded, this);
    m_webview->Bind(wxEVT_WEBVIEW_ERROR, &GRenderPanel::on_webview_error, this);
    m_webview->Bind(wxEVT_WEBVIEW_TITLE_CHANGED, &GRenderPanel::on_webview_title_changed, this);

    m_sizer->Add(m_webview, wxSizerFlags(1).Expand());
    Layout();

    WebView::LoadUrl(m_webview, from_u8(entry));
    return true;
}

void GRenderPanel::on_tab_activated(bool active)
{
    m_is_active = active;
    if (active) {
        if (!m_initialized) {
            if (ensure_initialized(m_has_pending_load) && m_page_loaded) {
                // Defensive: if the load event was delivered synchronously during
                // LoadUrl(), on_webview_loaded() already dispatched the pending job.
                run_bridge_script("window.GRenderBridge?.setActive(true);");
                if (m_has_pending_assembly) {
                    dispatch_pending_assembly();
                } else if (m_has_pending_load) {
                    dispatch_pending_load();
                }
            }
        } else if (m_page_loaded) {
            run_bridge_script("window.GRenderBridge?.setActive(true);");
            if (m_has_pending_assembly) {
                dispatch_pending_assembly();
            } else if (m_has_pending_load) {
                dispatch_pending_load();
            }
        }
    } else {
        if (m_initialized && m_webview) {
            run_bridge_script("window.GRenderBridge?.setActive(false);");
        }
    }
}

void GRenderPanel::set_language(const std::string& lang_code)
{
    if (!m_initialized || !m_page_loaded)
        return;
    const std::string clean = sanitize_lang_code(lang_code);
    if (clean.empty())
        return;
    run_bridge_script(wxString::Format("window.GRenderBridge?.setLanguage('%s');", from_u8(clean)));
}

void GRenderPanel::update_developer_mode()
{
    if (m_webview) {
        m_webview->EnableAccessToDevTools(wxGetApp().app_config->get_bool("developer_mode"));
    }
}

void GRenderPanel::dispatch_pending_load()
{
    if (!m_has_pending_load || m_pending_gcode_rel.empty())
        return;

    const std::string gcode_url = m_pending_gcode_rel;
    const std::string meta_url  = m_pending_meta_rel;
    m_has_pending_load          = false;

    if (meta_url.empty()) {
        run_bridge_script(wxString::Format("window.GRenderBridge?.load('%s');", from_u8(gcode_url)));
    } else {
        run_bridge_script(wxString::Format("window.GRenderBridge?.load('%s', '%s');", from_u8(gcode_url), from_u8(meta_url)));
    }
}

void GRenderPanel::dispatch_pending_assembly()
{
    if (!m_has_pending_assembly || m_pending_assembly_json.empty() || !m_page_loaded || m_webview == nullptr ||
        !m_assembly_dispatch_token.empty())
        return;

    const std::string payload = m_pending_assembly_json;
    m_assembly_dispatch_token = make_session_suffix();

    std::ostringstream js;
    js << "(async () => {\n"
       << "  const payload = " << payload << ";\n"
       << "  const token = \"" << m_assembly_dispatch_token << "\";\n"
       << "  const marker = \"" << ASSEMBLY_TITLE_MARKER << "\";\n"
       << "  const finish = (ok, detail) => { document.title = marker + token + \"|\" + "
          "(ok ? \"ok\" : \"error|\" + encodeURIComponent(detail || \"Unknown error\")); };\n"
       << "  let step = \"waitForBridge\";\n"
       << "  try {\n"
       << "    // The native load event may be delivered just before the module bundle\n"
       << "    // has registered the real bridge (the fallback page has a no-op bridge).\n"
       << "    // Wait for the real implementation, with a bounded wait so errors still\n"
       << "    // reach the native title handler instead of hanging forever.\n"
       << "    let bridge = window.GRenderBridge;\n"
       << "    for (let attempt = 0; attempt < 1200; ++attempt) {\n"
       << "      bridge = window.GRenderBridge;\n"
       << "      if (bridge && bridge.__grenderReady === true &&\n"
       << "          typeof bridge.beginAssemblySession === \"function\" &&\n"
       << "          typeof bridge.pushAssemblyPlate === \"function\" &&\n"
       << "          typeof bridge.pushAssemblyMetadata === \"function\" &&\n"
       << "          typeof bridge.commitAssemblySession === \"function\") break;\n"
       << "      await new Promise(resolve => setTimeout(resolve, 50));\n"
       << "    }\n"
       << "    if (!bridge) throw new Error(\"GRender bridge is not ready.\");\n"
       << "    step = \"beginAssemblySession\";\n"
       << "    const required = [\"beginAssemblySession\", \"pushAssemblyPlate\", \"pushAssemblyMetadata\", "
          "\"commitAssemblySession\"];\n"
       << "    for (const name of required) {\n"
       << "      if (typeof bridge[name] !== \"function\") throw new Error("
          "\"The GRender frontend does not support multi-plate assembly rendering: \" + name);\n"
       << "    }\n"
       << "    await bridge.beginAssemblySession({\n"
       << "      sessionId: payload.sessionId, totalPlates: payload.totalPlates,\n"
       << "      projectName: payload.projectName, language: payload.language,\n"
       << "      filamentColors: payload.filamentColors, filamentTds: payload.filamentTds\n"
       << "    });\n"
       << "    for (const plate of payload.plates) {\n"
       << "      step = \"pushAssemblyPlate(\" + plate.plateIndex + \")\";\n"
       << "      await bridge.pushAssemblyPlate({\n"
       << "        sessionId: payload.sessionId, plateIndex: plate.plateIndex,\n"
       << "        gcodeUrl: plate.gcodeUrl, metaUrl: plate.metaUrl,\n"
       << "        plateOrigin: plate.plateOrigin, fileName: plate.fileName\n"
       << "      });\n"
       << "    }\n"
       << "    step = \"pushAssemblyMetadata\";\n"
       << "    await bridge.pushAssemblyMetadata({\n"
       << "      sessionId: payload.sessionId, modelXmlUrl: payload.modelXmlUrl, "
          "settingsXmlUrl: payload.settingsXmlUrl\n"
       << "    });\n"
       << "    step = \"commitAssemblySession\";\n"
       << "    await bridge.commitAssemblySession(payload.sessionId);\n"
       << "    finish(true, \"\");\n"
       << "  } catch (e) {\n"
       << "    finish(false, step + \": \" + (e && e.message ? e.message : String(e)));\n"
       << "  }\n"
       << "})();\n";

    if (!run_bridge_script(from_u8(js.str()))) {
        // Give the WebView a chance to finish constructing its rendering backend.
        // The pending job stays valid until the page acknowledges it.
        m_assembly_dispatch_token.clear();
        if (m_is_active && m_page_loaded && m_has_pending_assembly && m_dispatch_retry_count < 40) {
            ++m_dispatch_retry_count;
            m_dispatch_retry_timer->StartOnce(50);
        }
    }
}

bool GRenderPanel::run_bridge_script(const wxString& js)
{
    if (!m_webview || !m_webview->GetNativeBackend())
        return false;
    return WebView::RunScript(m_webview, js);
}

void GRenderPanel::on_dispatch_retry(wxTimerEvent&)
{
    if (m_is_active && m_page_loaded && m_has_pending_assembly && m_assembly_dispatch_token.empty())
        dispatch_pending_assembly();
}

void GRenderPanel::on_webview_loaded(wxWebViewEvent& evt)
{
    const wxString url = evt.GetURL();
    if (url.IsEmpty() || url == "about:blank")
        return;

    m_page_loaded = true;
    m_assembly_dispatch_token.clear();
    m_dispatch_retry_count = 0;
    if (m_dispatch_retry_timer)
        m_dispatch_retry_timer->Stop();
    set_language(current_app_language_code());
    if (!m_is_active) {
        run_bridge_script("window.GRenderBridge?.setActive(false);");
    } else {
        run_bridge_script("window.GRenderBridge?.setActive(true);");
        if (m_has_pending_assembly) {
            dispatch_pending_assembly();
        } else if (m_has_pending_load) {
            dispatch_pending_load();
        }
    }
}

void GRenderPanel::on_webview_error(wxWebViewEvent& evt)
{
    BOOST_LOG_TRIVIAL(warning) << "GRenderPanel WebView load error: url=" << evt.GetURL().ToUTF8()
                               << " code=" << evt.GetInt()
                               << " info=" << evt.GetString().ToUTF8();
}

void GRenderPanel::on_webview_title_changed(wxWebViewEvent& evt)
{
    const std::string title = into_u8(evt.GetString());
    if (!boost::starts_with(title, ASSEMBLY_TITLE_MARKER))
        return;

    std::string rest = title.substr(std::strlen(ASSEMBLY_TITLE_MARKER));
    const size_t sep = rest.find('|');
    if (sep == std::string::npos)
        return;
    const std::string token = rest.substr(0, sep);
    if (m_assembly_dispatch_token.empty() || token != m_assembly_dispatch_token)
        return;

    const std::string status = rest.substr(sep + 1);
    m_assembly_dispatch_token.clear();

    if (status == "ok") {
        m_has_pending_assembly = false;
        m_pending_assembly_json.clear();
        m_dispatch_retry_count = 0;
        BOOST_LOG_TRIVIAL(info) << "GRenderPanel: assembly render session dispatched successfully.";
        return;
    }

    m_has_pending_assembly = false;
    m_pending_assembly_json.clear();
    std::string detail;
    if (boost::starts_with(status, "error|"))
        percent_decode_title(status.substr(6), detail);
    if (detail.empty())
        detail = "The GRender frontend rejected the assembly render session.";
    BOOST_LOG_TRIVIAL(warning) << "GRenderPanel: assembly render failed: " << detail;

    MessageDialog dlg(wxGetApp().mainframe ? static_cast<wxWindow*>(wxGetApp().mainframe) : this,
                      from_u8(detail),
                      _L("Render"),
                      wxOK | wxICON_WARNING);
    dlg.ShowModal();
}

void GRenderPanel::shutdown_and_release()
{
    ++m_prepare_generation;
    if (m_dispatch_retry_timer)
        m_dispatch_retry_timer->Stop();
    m_dispatch_retry_count = 0;

    // 1. Trigger asynchronous WebGL / Worker cleanup without blocking UI thread
    if (m_webview && m_webview->GetNativeBackend()) {
        run_bridge_script("try{window.GRenderBridge?.dispose();}catch(e){}");
    }

    // 2. Destroy wxWebView first to sever active HTTP connections before stopping server
    if (m_webview) {
        m_webview->Unbind(wxEVT_WEBVIEW_LOADED, &GRenderPanel::on_webview_loaded, this);
        m_webview->Unbind(wxEVT_WEBVIEW_ERROR, &GRenderPanel::on_webview_error, this);
        m_webview->Unbind(wxEVT_WEBVIEW_TITLE_CHANGED, &GRenderPanel::on_webview_title_changed, this);
        m_webview->Stop();
        m_sizer->Detach(m_webview);
        m_webview->Destroy();
        m_webview = nullptr;
    }

    clear_placeholder_message();

    // 3. Stop and join local HTTP server
    if (m_server) {
        m_server->stop();
        m_server.reset();
    }

    // 4. Clean up temporary session directory (job.gcode, meta.json)
    if (!m_session_dir.empty()) {
        boost::system::error_code ec;
        boost::filesystem::remove_all(m_session_dir, ec);
        if (ec) {
            BOOST_LOG_TRIVIAL(warning) << "GRenderPanel: failed to remove session dir "
                                       << m_session_dir.string() << ": " << ec.message();
        }
        m_session_dir.clear();
    }

    // 5. Reset internal state so re-enabling later can lazily initialize cleanly
    m_initialized       = false;
    m_page_loaded       = false;
    m_is_active         = false;
    m_has_pending_load  = false;
    m_pending_gcode_rel.clear();
    m_pending_meta_rel.clear();
    m_has_pending_assembly = false;
    m_pending_assembly_json.clear();
    m_assembly_dispatch_token.clear();
    m_assembly_stage_dir.clear();
}

} // namespace GUI
} // namespace Slic3r
