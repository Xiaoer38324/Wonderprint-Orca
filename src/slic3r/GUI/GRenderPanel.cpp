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
#include <random>
#include <sstream>

#include <boost/filesystem/operations.hpp>
#include <boost/log/trivial.hpp>
#include <boost/nowide/fstream.hpp>
#include <wx/sizer.h>
#include <wx/stattext.h>
#include <wx/webview.h>

namespace Slic3r {
namespace GUI {

namespace {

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

} // namespace

GRenderPanel::GRenderPanel(wxWindow* parent)
    : wxPanel(parent, wxID_ANY, wxDefaultPosition, wxDefaultSize)
{
    SetBackgroundColour(wxColour(11, 13, 18));
    m_sizer = new wxBoxSizer(wxVERTICAL);
    SetSizer(m_sizer);
}

GRenderPanel::~GRenderPanel()
{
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

    wxWebView* webview = WebView::CreateWebView(this, from_u8(entry));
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
    m_webview->EnableAccessToDevTools(wxGetApp().app_config->get_bool("developer_mode"));
    m_webview->Bind(wxEVT_WEBVIEW_LOADED, &GRenderPanel::on_webview_loaded, this);
    m_webview->Bind(wxEVT_WEBVIEW_ERROR, &GRenderPanel::on_webview_error, this);

    m_sizer->Add(m_webview, wxSizerFlags(1).Expand());
    Layout();

    m_initialized = true;
    m_page_loaded = false;
    return true;
}

void GRenderPanel::on_tab_activated(bool active)
{
    m_is_active = active;
    if (active) {
        if (!m_initialized) {
            ensure_initialized(m_has_pending_load);
        } else if (m_page_loaded) {
            run_bridge_script("window.GRenderBridge?.setActive(true);");
            if (m_has_pending_load) {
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

void GRenderPanel::run_bridge_script(const wxString& js)
{
    if (!m_webview || !m_webview->GetNativeBackend())
        return;
    WebView::RunScript(m_webview, js);
}

void GRenderPanel::on_webview_loaded(wxWebViewEvent& evt)
{
    const wxString url = evt.GetURL();
    if (url.IsEmpty() || url == "about:blank")
        return;

    m_page_loaded = true;
    set_language(current_app_language_code());
    if (!m_is_active) {
        run_bridge_script("window.GRenderBridge?.setActive(false);");
    } else {
        run_bridge_script("window.GRenderBridge?.setActive(true);");
        if (m_has_pending_load) {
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

void GRenderPanel::shutdown_and_release()
{
    // 1. Trigger asynchronous WebGL / Worker cleanup without blocking UI thread
    if (m_webview && m_webview->GetNativeBackend()) {
        run_bridge_script("try{window.GRenderBridge?.dispose();}catch(e){}");
    }

    // 2. Destroy wxWebView first to sever active HTTP connections before stopping server
    if (m_webview) {
        m_webview->Unbind(wxEVT_WEBVIEW_LOADED, &GRenderPanel::on_webview_loaded, this);
        m_webview->Unbind(wxEVT_WEBVIEW_ERROR, &GRenderPanel::on_webview_error, this);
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
}

} // namespace GUI
} // namespace Slic3r
