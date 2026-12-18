#ifndef slic3r_GUI_GRenderPanel_hpp_
#define slic3r_GUI_GRenderPanel_hpp_

#include <memory>
#include <optional>
#include <string>
#include <vector>

#include <boost/filesystem/path.hpp>
#include <wx/panel.h>

class wxBoxSizer;
class wxStaticText;
class wxWebView;
class wxWebViewEvent;

namespace Slic3r {
namespace GUI {

class GRenderHttpServer;

struct GRenderAssemblyPlateJob
{
    int                         plate_id { 0 };
    boost::filesystem::path     gcode_path;
    std::string                 meta_json;
    double                      plate_origin_x { 0.0 };
    double                      plate_origin_y { 0.0 };
    std::string                 file_name;
};

struct GRenderAssemblyJob
{
    std::string                                       project_name;
    std::string                                       language;
    std::vector<std::string>                          filament_colors;
    std::vector<std::optional<double>>                filament_tds;
    std::vector<GRenderAssemblyPlateJob>              plates;
    std::string                                       raw_3dmodel_xml;
    std::string                                       raw_model_settings_xml;
};

class GRenderPanel : public wxPanel
{
public:
    explicit GRenderPanel(wxWindow* parent);
    ~GRenderPanel() override;

    static boost::filesystem::path static_root_dir();
    static bool has_static_resources();
    static std::string current_app_language_code();

    // Stage job.gcode + meta.json into an isolated session temp directory.
    // Does not start HTTP server or create wxWebView until the tab is actually activated.
    bool prepare_gcode_job(const boost::filesystem::path& src_gcode,
                           const std::string& meta_json,
                           std::string& err_out);

    // Stage all non-empty plates, their metadata and the original 3MF source files for
    // an assembly render session. The WebView bridge is called only after the Render tab
    // is activated and the page has reported that it is loaded.
    bool prepare_assembly_job(const GRenderAssemblyJob& job, std::string& err_out);

    // Notify panel when user switches to/from the Render tab.
    // Performs lazy initialization on first activation (empty=1 or staged job).
    void on_tab_activated(bool active);

    // Update GRender UI language dynamically via window.GRenderBridge.setLanguage(...)
    void set_language(const std::string& lang_code);

    // Update DevTools permission when developer_mode changes.
    void update_developer_mode();

    // Strict ordered cleanup:
    // 1. Async dispose() JS call
    // 2. Destroy wxWebView (drops active HTTP connections)
    // 3. Stop and join GRenderHttpServer
    // 4. Delete temporary session directory
    // 5. Reset internal state
    void shutdown_and_release();

    bool is_initialized() const { return m_initialized; }

private:
    bool ensure_session_dir(std::string& err_out);
    bool ensure_initialized(bool load_pending_job);
    void dispatch_pending_load();
    void dispatch_pending_assembly();
    void run_bridge_script(const wxString& js);
    void show_placeholder_message(const wxString& msg);
    void clear_placeholder_message();

    void on_webview_loaded(wxWebViewEvent& evt);
    void on_webview_error(wxWebViewEvent& evt);
    void on_webview_title_changed(wxWebViewEvent& evt);

    wxBoxSizer*                        m_sizer{ nullptr };
    wxStaticText*                      m_placeholder_label{ nullptr };
    wxWebView*                         m_webview{ nullptr };
    std::unique_ptr<GRenderHttpServer> m_server;
    boost::filesystem::path            m_session_dir;

    bool        m_initialized{ false };
    bool        m_page_loaded{ false };
    bool        m_is_active{ false };
    bool        m_has_pending_load{ false };
    std::string m_pending_gcode_rel;
    std::string m_pending_meta_rel;
    std::string m_pending_assembly_json;
    std::string m_assembly_dispatch_token;
    std::string m_assembly_stage_dir;
    bool        m_has_pending_assembly{ false };
};

} // namespace GUI
} // namespace Slic3r

#endif // slic3r_GUI_GRenderPanel_hpp_
