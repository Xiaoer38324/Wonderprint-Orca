#include "NozzleConfig.hpp"

#include <algorithm>
#include <cctype>
#include <cmath>
#include <cstdlib>
#include <numeric>
#include <unordered_set>

#include <boost/filesystem.hpp>
#include <boost/log/trivial.hpp>
#include <boost/nowide/fstream.hpp>

#include <wx/sizer.h>

#include <nlohmann/json.hpp>

#include "GUI.hpp"
#include "GUI_App.hpp"
#include "GUI_Utils.hpp"
#include "I18N.hpp"
#include "MainFrame.hpp"
#include "MsgDialog.hpp"
#include "OptionsGroup.hpp"
#include "Plater.hpp"
#include "Tab.hpp"
#include "Widgets/CheckBox.hpp"
#include "Widgets/DialogButtons.hpp"
#include "Widgets/Label.hpp"
#include "libslic3r/AppConfig.hpp"
#include "libslic3r/Preset.hpp"
#include "libslic3r/PresetBundle.hpp"
#include "libslic3r/PrintConfig.hpp"
#include "libslic3r/Utils.hpp"

namespace Slic3r {
namespace GUI {

namespace {

const char *const APP_CONFIG_SECTION                     = "multi_nozzle";
const char *const APP_CONFIG_NO_WARN_ON                  = "no_warn_enable";
const char *const APP_CONFIG_NO_WARN_OFF                 = "no_warn_disable";
const char *const APP_CONFIG_MOCK_JSON                   = "mock_server_json";
const char *const APP_CONFIG_DISABLE_SERVER_CALIBRATION  = "disable_server_calibration";
const char *const APP_CONFIG_EXPERIMENTAL_ENABLED        = "experimental_features_enabled";
const char *const APP_CONFIG_EXPERIMENTAL_LABELS         = "experimental_features_labels";
const char *const APP_CONFIG_WONDERMAKER_PREF_LABELS     = "wondermaker_pref_labels";
const char *const APP_CONFIG_SMART_ADAPTATION            = "smart_nozzle_adaptation";
constexpr double  NOZZLE_DIAMETER_EPSILON                = 1e-4;
const char *const DEFAULT_MOCK_SERVER_JSON               = "{\"nozzle_diameter\":[0.4,0.4,0.4,0.4]}";
const char *const DEFAULT_EXPERIMENTAL_LABELS            = "enable_grender_preview,mixed_filament_local_z_flip_threshold,smart_nozzle_adaptation";
const char *const DEFAULT_WONDERMAKER_PREF_LABELS        = "smart_nozzle_adaptation,gcode_cmd_rate_window,gcode_cmd_rate_max,preview_render_type,quick_load_printer,quick_change,auto_mixing_match,enable_grender_preview";
// The firmware never reports more nozzles than a machine can carry; a longer array is a broken response.
constexpr size_t  MAX_SERVER_NOZZLES       = 16;

// Fallback when the application config is not available (for example very early in the startup).
std::string                     g_mock_server_json = DEFAULT_MOCK_SERVER_JSON;
bool                            g_disable_server_calibration   = true;
bool                            g_experimental_features_enabled = false;
std::string                     g_experimental_features_labels = DEFAULT_EXPERIMENTAL_LABELS;
bool                            g_experimental_cache_initialized = false;
std::string                     g_cached_experimental_raw;
std::unordered_set<std::string> g_cached_experimental_tokens;
std::string                     g_wondermaker_pref_labels = DEFAULT_WONDERMAKER_PREF_LABELS;
bool                            g_wondermaker_cache_initialized = false;
std::string                     g_cached_wondermaker_raw;
std::unordered_set<std::string> g_cached_wondermaker_tokens;

// Human readable diameter list for error messages: "0.4, 0.4, 0.8, 0.4".
wxString diameters_to_text(const std::vector<double> &diameters)
{
    wxString text;
    for (size_t i = 0; i < diameters.size(); ++i) {
        if (i > 0)
            text += ", ";
        text += wxString::FromUTF8(format_nozzle_diameter_to_str(diameters[i], 1).c_str());
    }
    return text;
}

void show_nozzle_server_error(wxWindow *parent, const wxString &message)
{
    wxWindow *dialog_parent = parent != nullptr ? parent : static_cast<wxWindow *>(wxGetApp().mainframe);
    MessageDialog dialog(dialog_parent, message, _L("Multi-head mixed printing server data error"), wxOK | wxICON_ERROR);
    dialog.ShowModal();
}

// Strict text to number conversion: the complete string has to be a number, no suffix or unit.
bool parse_strict_double(const std::string &text, double &value)
{
    if (text.empty())
        return false;
    char        *end   = nullptr;
    const double parsed = std::strtod(text.c_str(), &end);
    if (end == text.c_str())
        return false;
    while (*end == ' ' || *end == '\t' || *end == '\r' || *end == '\n')
        ++end;
    if (*end != '\0')
        return false;
    value = parsed;
    return true;
}

const DynamicPrintConfig &edited_printer_config()
{
    static const DynamicPrintConfig empty;
    PresetBundle                  *bundle = wxGetApp().preset_bundle;
    return bundle != nullptr ? bundle->printers.get_edited_preset().config : empty;
}

// The warning is a plain notice: the mode follows the nozzle sizes, the user is not asked to confirm it,
// only informed about the consequence of the size change.
class NozzleModeWarningDialog : public DPIDialog
{
public:
    NozzleModeWarningDialog(wxWindow *parent, bool enabling, const std::vector<double> &diameters)
        : DPIDialog(parent, wxID_ANY, _L("Nozzle diameter changed"), wxDefaultPosition, wxDefaultSize,
                    wxCAPTION | wxCLOSE_BOX)
    {
        SetBackgroundColour(*wxWHITE);
        SetFont(Label::Body_14);

        auto *main_sizer = new wxBoxSizer(wxVERTICAL);

        auto *title = new Label(this, enabling ? _L("Mixed nozzle diameters") : _L("Nozzle diameters are equal"));
        title->SetFont(Label::Head_14);
        main_sizer->Add(title, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(20));

        auto *message = new Label(this, enabling ?
            _L("Multiple nozzle diameters detected. Multi-nozzle diameter mode will be enabled: the plate "
               "is sliced on the layer grid of the smallest nozzle, and each nozzle merges the layers it covers "
               "into a single thicker extrusion.\n\n"
               "Note: Multi-nozzle diameter mode is experimental and may have some limitations or bugs. "
               "Dedicated profiles are not yet available, so you will need to manually tune your extruder "
               "and filament settings.") :
            _L("All nozzle diameters are now identical. Multi-nozzle diameter mode will be disabled, and "
               "the plate will be sliced using a single nozzle diameter."));
        message->SetFont(Label::Body_14);
        message->Wrap(FromDIP(460));
        main_sizer->Add(message, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(20));

        wxString sizes;
        for (size_t i = 0; i < diameters.size(); ++i) {
            if (i > 0)
                sizes += "\n";
            sizes += wxString::Format(_L("Nozzle %d"), int(i) + 1) + ": " +
                     wxString::FromUTF8(format_nozzle_diameter_to_str(diameters[i], 1).c_str()) + " mm";
        }
        if (!sizes.empty()) {
            auto *size_label = new Label(this, sizes);
            size_label->SetFont(Label::Body_12);
            size_label->SetForegroundColour(wxColour(107, 107, 107));
            main_sizer->Add(size_label, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(20));
        }

        auto *dont_ask_sizer = new wxBoxSizer(wxHORIZONTAL);
        m_dont_ask           = new ::CheckBox(this);
        auto *dont_ask_label = new Label(this, _L("Do not ask me again"));
        dont_ask_label->SetFont(Label::Body_14);
        dont_ask_sizer->Add(m_dont_ask, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(6));
        dont_ask_sizer->Add(dont_ask_label, 0, wxALIGN_CENTER_VERTICAL);
        main_sizer->Add(dont_ask_sizer, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(20));

        auto *buttons = new DialogButtons(this, { "OK" });
        buttons->GetOK()->Bind(wxEVT_BUTTON, [this](wxCommandEvent &) { EndModal(wxID_OK); });
        main_sizer->Add(buttons, 0, wxEXPAND | wxALL, FromDIP(10));

        SetSizer(main_sizer);
        main_sizer->Fit(this);
        SetMinSize(wxSize(FromDIP(520), -1));
        CentreOnScreen();
    }

    bool dont_ask_again() const { return m_dont_ask != nullptr && m_dont_ask->GetValue(); }

private:
    void on_dpi_changed(const wxRect &) override {}

    ::CheckBox *m_dont_ask{ nullptr };
};

bool warning_suppressed(bool enabling)
{
    AppConfig *config = wxGetApp().app_config;
    return config != nullptr && config->get_bool(APP_CONFIG_SECTION, enabling ? APP_CONFIG_NO_WARN_ON : APP_CONFIG_NO_WARN_OFF);
}

void suppress_warning(bool enabling)
{
    if (AppConfig *config = wxGetApp().app_config; config != nullptr)
        config->set(APP_CONFIG_SECTION, enabling ? APP_CONFIG_NO_WARN_ON : APP_CONFIG_NO_WARN_OFF, true);
}

std::string trim_ascii(const std::string &input)
{
    const size_t first = input.find_first_not_of(" \t\r\n");
    if (first == std::string::npos)
        return {};
    const size_t last = input.find_last_not_of(" \t\r\n");
    return input.substr(first, last - first + 1);
}

std::string normalize_experimental_token(const std::string &input)
{
    std::string normalized = trim_ascii(input);
    for (char &ch : normalized) {
        const unsigned char uch = static_cast<unsigned char>(ch);
        if (uch >= 'A' && uch <= 'Z')
            ch = static_cast<char>(std::tolower(uch));
    }
    return normalized;
}

void parse_label_tokens(const std::string &raw, std::unordered_set<std::string> &out_tokens)
{
    out_tokens.clear();
    const std::string fullwidth_comma = "\xEF\xBC\x8C";
    size_t            pos             = 0;
    while (pos <= raw.size()) {
        const size_t ascii_comma = raw.find(',', pos);
        const size_t cn_comma    = raw.find(fullwidth_comma, pos);
        size_t       next        = std::string::npos;
        size_t       sep_len     = 0;
        if (ascii_comma != std::string::npos && (cn_comma == std::string::npos || ascii_comma < cn_comma)) {
            next    = ascii_comma;
            sep_len = 1;
        } else if (cn_comma != std::string::npos) {
            next    = cn_comma;
            sep_len = fullwidth_comma.size();
        }

        const std::string piece = next == std::string::npos ? raw.substr(pos) : raw.substr(pos, next - pos);
        const std::string token = normalize_experimental_token(piece);
        if (!token.empty())
            out_tokens.insert(token);

        if (next == std::string::npos)
            break;
        pos = next + sep_len;
    }
}

const std::unordered_set<std::string> &experimental_label_tokens()
{
    const std::string raw = experimental_features_labels();
    if (!g_experimental_cache_initialized || raw != g_cached_experimental_raw) {
        g_cached_experimental_raw = raw;
        parse_label_tokens(raw, g_cached_experimental_tokens);
        g_experimental_cache_initialized = true;
    }
    return g_cached_experimental_tokens;
}

const std::unordered_set<std::string> &wondermaker_label_tokens()
{
    const std::string raw = wondermaker_pref_labels();
    if (!g_wondermaker_cache_initialized || raw != g_cached_wondermaker_raw) {
        g_cached_wondermaker_raw = raw;
        parse_label_tokens(raw, g_cached_wondermaker_tokens);
        g_wondermaker_cache_initialized = true;
    }
    return g_cached_wondermaker_tokens;
}

bool matches_experimental_tokens(const std::unordered_set<std::string> &tokens, const std::string &candidate)
{
    if (candidate.empty())
        return false;
    return tokens.find(normalize_experimental_token(candidate)) != tokens.end();
}

std::string strip_trailing_colon(std::string text)
{
    const std::string fullwidth_colon = "\xEF\xBC\x9A";
    for (;;) {
        text = trim_ascii(text);
        if (!text.empty() && text.back() == ':') {
            text.pop_back();
            continue;
        }
        if (text.size() >= fullwidth_colon.size() &&
            text.compare(text.size() - fullwidth_colon.size(), fullwidth_colon.size(), fullwidth_colon) == 0) {
            text.resize(text.size() - fullwidth_colon.size());
            continue;
        }
        break;
    }
    return text;
}

bool matches_preference_candidates(const std::unordered_set<std::string> &tokens,
                                   const std::string                     &en_label,
                                   const wxString                        &localized_label,
                                   const std::vector<std::string>        &param_keys)
{
    if (matches_experimental_tokens(tokens, en_label))
        return true;
    if (!en_label.empty() && matches_experimental_tokens(tokens, into_u8(_(en_label))))
        return true;

    const std::string loc_u8 = into_u8(localized_label);
    if (matches_experimental_tokens(tokens, loc_u8))
        return true;
    const std::string loc_no_colon = strip_trailing_colon(loc_u8);
    if (!loc_no_colon.empty() && loc_no_colon != loc_u8 && matches_experimental_tokens(tokens, loc_no_colon))
        return true;

    for (const std::string &key : param_keys) {
        if (matches_experimental_tokens(tokens, key))
            return true;
    }
    return false;
}

bool resolve_current_machine_and_vendor(const PresetBundle *bundle, std::string &machine_name, std::string &vendor_name)
{
    machine_name.clear();
    vendor_name.clear();
    if (bundle == nullptr)
        return false;

    const Preset &edited = bundle->printers.get_edited_preset();
    machine_name = edited.config.opt_string("printer_model");
    if (machine_name.empty())
        machine_name = bundle->printers.get_selected_preset().config.opt_string("printer_model");
    if (machine_name.empty()) {
        if (const VendorProfile::PrinterModel *pm = PresetUtils::system_printer_model(edited); pm != nullptr)
            machine_name = pm->name;
    }

    const Preset *parent_preset = nullptr;
    if (!edited.inherits().empty())
        parent_preset = bundle->printers.find_preset(edited.inherits(), false);
    if (machine_name.empty() && parent_preset != nullptr)
        machine_name = parent_preset->config.opt_string("printer_model");

    if (edited.vendor != nullptr && !edited.vendor->name.empty())
        vendor_name = edited.vendor->name;
    else if (parent_preset != nullptr && parent_preset->vendor != nullptr && !parent_preset->vendor->name.empty())
        vendor_name = parent_preset->vendor->name;
    else if (machine_name.rfind("WonderMaker", 0) == 0)
        vendor_name = "WonderMaker";

    return !machine_name.empty();
}

bool preset_is_compatible_with_variant(const Preset *preset, const std::string &target_variant)
{
    if (preset == nullptr)
        return false;
    const auto *compat = preset->config.option<ConfigOptionStrings>("compatible_printers");
    if (compat == nullptr || compat->values.empty())
        return true;
    return std::find(compat->values.begin(), compat->values.end(), target_variant) != compat->values.end();
}

std::vector<double> collect_effective_filament_diameters(const PresetBundle *bundle)
{
    std::vector<double> result;
    if (bundle == nullptr)
        return result;
    const DynamicPrintConfig full_config = bundle->full_config();
    result.reserve(bundle->filament_presets.size());
    for (size_t i = 0; i < bundle->filament_presets.size(); ++i)
        result.push_back(double(nozzle_diameter_for_filament(full_config, unsigned(i) + 1)));
    return result;
}

bool adapt_filaments_for_current_nozzles(PresetBundle              *bundle,
                                         const std::vector<double> &old_filament_diameters,
                                         const std::string         &machine_name,
                                         bool                       check_all_slots)
{
    if (bundle == nullptr || machine_name.empty() || !smart_nozzle_adaptation_enabled())
        return false;

    // Refresh filament compatibility flags against the printer's updated nozzle_diameter list first.
    bundle->update_compatible(PresetSelectCompatibleType::Never);

    const DynamicPrintConfig full_config = bundle->full_config();
    const std::string        prev_selected_fil = bundle->filaments.get_selected_preset_name();
    std::string              new_selected_fil;
    bool                     any_changed = false;

    for (size_t idx = 0; idx < bundle->filament_presets.size(); ++idx) {
        // Resolves from AMS (filament_diameter_map) when AMS mode is ON, or extruder N when OFF.
        const double new_diameter = double(nozzle_diameter_for_filament(full_config, unsigned(idx) + 1));
        if (new_diameter <= NOZZLE_DIAMETER_EPSILON)
            continue;
        const double old_diameter = idx < old_filament_diameters.size() ? old_filament_diameters[idx] : 0.0;
        const bool   diameter_changed = std::abs(old_diameter - new_diameter) > NOZZLE_DIAMETER_EPSILON;

        const std::string &current_name   = bundle->filament_presets[idx];
        const Preset      *current_preset = bundle->filaments.find_preset(current_name, false);
        const std::string  target_variant = machine_name + " " + format_nozzle_diameter_to_str(new_diameter, 1) + " nozzle";
        const bool         currently_matches_variant = preset_is_compatible_with_variant(current_preset, target_variant);

        if (!diameter_changed && (!check_all_slots || currently_matches_variant))
            continue;

        const std::string matched = find_matching_filament_preset(*bundle, current_name, new_diameter, machine_name);
        if (matched.empty() || matched == current_name)
            continue;

        if (Preset *target_preset = bundle->filaments.find_preset(matched, false)) {
            target_preset->is_visible    = true;
            target_preset->is_compatible = true;
        }
        if (prev_selected_fil == current_name && new_selected_fil.empty())
            new_selected_fil = matched;
        bundle->set_filament_preset(idx, matched);
        any_changed = true;
        BOOST_LOG_TRIVIAL(info) << "[NozzleConfig] Smart adaptation filament[" << idx << "] ("
                                << format_nozzle_diameter_to_str(new_diameter, 1) << "mm, ams="
                                << (multi_nozzle_ams_mode_enabled(full_config) ? "on" : "off") << "): \""
                                << current_name << "\" -> \"" << matched << "\"";
    }

    if (any_changed) {
        // Keep PresetCollection::filaments selection aligned so Sidebar::update_presets() does not
        // overwrite an edited filament slot back to the pre-adaptation preset name.
        if (!new_selected_fil.empty())
            bundle->filaments.select_preset_by_name(new_selected_fil, true);
        if (AppConfig *app_cfg = wxGetApp().app_config; app_cfg != nullptr)
            bundle->export_selections(*app_cfg);
    }
    return any_changed;
}

} // namespace

bool smart_nozzle_adaptation_enabled()
{
    AppConfig *config = wxGetApp().app_config;
    if (config == nullptr)
        return true;
    const std::string val = config->get(APP_CONFIG_SMART_ADAPTATION);
    if (val.empty())
        return true;
    return config->get_bool(APP_CONFIG_SMART_ADAPTATION);
}

std::string current_printer_model_name()
{
    std::string machine_name;
    std::string vendor_name;
    resolve_current_machine_and_vendor(wxGetApp().preset_bundle, machine_name, vendor_name);
    return machine_name;
}

bool apply_extruder_json_to_config(DynamicPrintConfig &printer_config,
                                   size_t              extruder_idx,
                                   double              diameter,
                                   const std::string  &machine_name,
                                   const std::string  &vendor_name,
                                   size_t              extruder_count)
{
    if (machine_name.empty() || vendor_name.empty() || diameter <= NOZZLE_DIAMETER_EPSILON || extruder_idx >= extruder_count)
        return false;

    const std::string filename = machine_name + "@" + format_nozzle_diameter_to_str(diameter, 1) + ".json";
    namespace fs = boost::filesystem;
    fs::path json_path = fs::path(resources_dir()) / "profiles" / vendor_name / "extruder" / filename;
    if (!fs::exists(json_path)) {
        fs::path alt_path = fs::path(data_dir()) / "system" / vendor_name / "extruder" / filename;
        if (fs::exists(alt_path))
            json_path = std::move(alt_path);
        else {
            BOOST_LOG_TRIVIAL(debug) << "[NozzleConfig] Extruder JSON not found: " << json_path.string();
            return false;
        }
    }

    nlohmann::json doc;
    try {
        boost::nowide::ifstream ifs(json_path.string());
        if (!ifs.is_open())
            return false;
        ifs >> doc;
    } catch (const std::exception &ex) {
        BOOST_LOG_TRIVIAL(warning) << "[NozzleConfig] Failed to parse extruder JSON \"" << json_path.string()
                                   << "\": " << ex.what();
        return false;
    }
    if (!doc.is_object())
        return false;

    const FullPrintConfig &defaults = FullPrintConfig::defaults();
    ConfigSubstitutionContext subst(ForwardCompatibilitySubstitutionRule::EnableSilent);
    bool applied_any = false;

    for (auto it = doc.begin(); it != doc.end(); ++it) {
        const std::string &key = it.key();
        if (key == "nozzle_diameter")
            continue;

        std::string str_val;
        if (it.value().is_string())
            str_val = it.value().get<std::string>();
        else if (it.value().is_boolean())
            str_val = it.value().get<bool>() ? "1" : "0";
        else if (it.value().is_number())
            str_val = it.value().dump();
        else if (it.value().is_array() && !it.value().empty() && it.value().front().is_string())
            str_val = it.value().front().get<std::string>();
        else
            continue;

        DynamicPrintConfig parsed_single;
        try {
            if (!parsed_single.set_deserialize_nothrow(key, str_val, subst))
                continue;
        } catch (const std::exception &ex) {
            BOOST_LOG_TRIVIAL(debug) << "[NozzleConfig] Skip extruder key \"" << key << "\"=\"" << str_val
                                     << "\": " << ex.what();
            continue;
        }
        const ConfigOption *parsed_opt = parsed_single.option(key);
        if (parsed_opt == nullptr)
            continue;

        ConfigOption *dst_opt = printer_config.option(key);
        if (dst_opt == nullptr) {
            const ConfigOption *def_opt = defaults.option(key);
            if (def_opt == nullptr)
                continue;
            printer_config.set_key_value(key, def_opt->clone());
            dst_opt = printer_config.option(key);
        }
        if (dst_opt == nullptr)
            continue;

        try {
            if (auto *dst_enum = dynamic_cast<ConfigOptionEnumsGeneric *>(dst_opt);
                dst_enum != nullptr && dst_enum->keys_map == nullptr) {
                if (const auto *src_enum = dynamic_cast<const ConfigOptionEnumsGeneric *>(parsed_opt))
                    dst_enum->keys_map = src_enum->keys_map;
            }
            if (dst_opt->is_vector()) {
                auto *vec = dynamic_cast<ConfigOptionVectorBase*>(dst_opt);
                if (vec == nullptr)
                    continue;
                if (vec->size() == 0) {
                    const ConfigOption *def_opt = defaults.option(key);
                    if (def_opt != nullptr)
                        vec->set(def_opt);
                }
                if (vec->size() > 0 && vec->size() < extruder_count)
                    vec->set_at(vec, extruder_count - 1, 0);
                vec->set_at(parsed_opt, extruder_idx, 0);
                applied_any = true;
            } else {
                dst_opt->set(parsed_opt);
                applied_any = true;
            }
        } catch (const std::exception &ex) {
            BOOST_LOG_TRIVIAL(debug) << "[NozzleConfig] Failed applying extruder key \"" << key
                                     << "\" to slot " << extruder_idx << ": " << ex.what();
        }
    }

    if (applied_any)
        BOOST_LOG_TRIVIAL(info) << "[NozzleConfig] Applied extruder JSON \"" << json_path.string()
                                << "\" to extruder " << (extruder_idx + 1);
    return applied_any;
}

std::string find_matching_filament_preset(const PresetBundle &bundle,
                                          const std::string  &current_filament_name,
                                          double              target_diameter,
                                          const std::string  &machine_name)
{
    if (machine_name.empty() || target_diameter <= NOZZLE_DIAMETER_EPSILON)
        return {};

    const std::string size_str       = format_nozzle_diameter_to_str(target_diameter, 1);
    const std::string target_variant = machine_name + " " + size_str + " nozzle";
    const Preset     *current_preset = bundle.filaments.find_preset(current_filament_name, false);

    auto try_exact = [&bundle](const std::string &candidate) -> std::string {
        if (const Preset *p = bundle.filaments.find_preset(candidate, false); p != nullptr)
            return p->name;
        return {};
    };
    auto try_compatible = [&bundle, &target_variant](const std::string &candidate) -> std::string {
        if (const Preset *p = bundle.filaments.find_preset(candidate, false);
            p != nullptr && preset_is_compatible_with_variant(p, target_variant))
            return p->name;
        return {};
    };

    // Extract material prefix before '@' (e.g. "WonderMaker PLA Basic @WonderMaker ZR Ultra S 0.6 nozzle"
    // -> "WonderMaker PLA Basic").
    std::string material_prefix;
    if (const size_t at_pos = current_filament_name.find('@'); at_pos != std::string::npos)
        material_prefix = trim_ascii(current_filament_name.substr(0, at_pos));

    if (!material_prefix.empty()) {
        // Priority 1: "<material> @<machine> <size> nozzle" (and without space before '@').
        if (std::string hit = try_exact(material_prefix + " @" + machine_name + " " + size_str + " nozzle"); !hit.empty())
            return hit;
        if (std::string hit = try_exact(material_prefix + "@" + machine_name + " " + size_str + " nozzle"); !hit.empty())
            return hit;

        // Priority 2: "<material> @<machine>" when compatible with "<machine> <size> nozzle"
        // (covers 0.4mm defaults like "WonderMaker PLA Basic @WonderMaker ZR Ultra S" and multi-size presets).
        if (std::string hit = try_compatible(material_prefix + " @" + machine_name); !hit.empty())
            return hit;
        if (std::string hit = try_compatible(material_prefix + "@" + machine_name); !hit.empty())
            return hit;

        // Priority 3: scan all loaded system presets with identical material prefix and matching compatible_printers.
        for (const Preset &preset : bundle.filaments) {
            if (!preset.is_system)
                continue;
            const size_t pos = preset.name.find('@');
            if (pos == std::string::npos)
                continue;
            if (trim_ascii(preset.name.substr(0, pos)) == material_prefix &&
                preset_is_compatible_with_variant(&preset, target_variant))
                return preset.name;
        }
    }

    // Priority 4: for non-machine-tagged system presets (e.g. Generic PLA), keep if already compatible;
    // otherwise look for a WonderMaker preset of the same filament_type matching the target nozzle variant.
    if (current_preset != nullptr && current_preset->is_system) {
        if (preset_is_compatible_with_variant(current_preset, target_variant))
            return current_preset->name;

        const std::string fil_type = current_preset->config.opt_string("filament_type", 0);
        if (!fil_type.empty()) {
            const std::vector<std::string> base_prefixes = {
                "WonderMaker " + fil_type,
                "WonderMaker " + fil_type + " Basic"
            };
            for (const std::string &prefix : base_prefixes) {
                if (std::string hit = try_exact(prefix + " @" + machine_name + " " + size_str + " nozzle"); !hit.empty())
                    return hit;
                if (std::string hit = try_compatible(prefix + " @" + machine_name); !hit.empty())
                    return hit;
            }
            const std::string wm_prefix = "WonderMaker " + fil_type;
            for (const Preset &preset : bundle.filaments) {
                if (!preset.is_system)
                    continue;
                if (preset.name.rfind(wm_prefix, 0) == 0 && preset_is_compatible_with_variant(&preset, target_variant))
                    return preset.name;
            }
        }
    }

    return {};
}

const std::vector<double> &nozzle_size_choices()
{
    static const std::vector<double> choices{ 0.2, 0.4, 0.6, 0.8 };
    return choices;
}

int nozzle_count()
{
    PresetBundle *bundle = wxGetApp().preset_bundle;
    if (bundle == nullptr)
        return 1;
    return std::max(1, bundle->get_printer_extruder_count());
}

NozzleConfiguration current_nozzle_configuration()
{
    NozzleConfiguration result;

    PresetBundle *bundle = wxGetApp().preset_bundle;
    if (bundle == nullptr) {
        result.diameters.push_back(0.4);
        result.flow_types.push_back(int(NozzleVolumeType::nvtStandard));
        return result;
    }

    const DynamicPrintConfig &printer_config = edited_printer_config();
    if (const ConfigOptionFloats *opt = printer_config.option<ConfigOptionFloats>("nozzle_diameter"))
        result.diameters = opt->values;
    if (result.diameters.empty())
        result.diameters.push_back(0.4);

    // nozzle_volume_type is a project scope option in this fork; the printer preset may still carry the
    // machine default, which is the fallback.
    if (const ConfigOptionEnumsGeneric *opt = bundle->project_config.option<ConfigOptionEnumsGeneric>("nozzle_volume_type"))
        result.flow_types = opt->values;
    if (result.flow_types.empty())
        if (const ConfigOptionEnumsGeneric *opt = printer_config.option<ConfigOptionEnumsGeneric>("nozzle_volume_type"))
            result.flow_types = opt->values;
    if (result.flow_types.empty())
        if (const ConfigOptionEnumsGeneric *opt = printer_config.option<ConfigOptionEnumsGeneric>("default_nozzle_volume_type"))
            result.flow_types = opt->values;

    const int default_flow = result.flow_types.empty() ? int(NozzleVolumeType::nvtStandard) : result.flow_types.front();
    result.flow_types.resize(result.diameters.size(), default_flow);
    return result;
}

bool nozzles_all_equal(const std::vector<double> &diameters)
{
    double first = 0.;
    for (double diameter : diameters) {
        if (diameter <= NOZZLE_DIAMETER_EPSILON)
            continue;
        if (first <= NOZZLE_DIAMETER_EPSILON)
            first = diameter;
        else if (std::abs(diameter - first) > NOZZLE_DIAMETER_EPSILON)
            return false;
    }
    return true;
}

bool multi_nozzle_mode_active()
{
    return !nozzles_all_equal(current_nozzle_configuration().diameters);
}

bool multi_nozzle_ams_mode()
{
    PresetBundle *bundle = wxGetApp().preset_bundle;
    return bundle != nullptr && multi_nozzle_ams_mode_enabled(bundle->project_config);
}

void set_multi_nozzle_ams_mode(bool enabled, bool notify)
{
    PresetBundle *bundle = wxGetApp().preset_bundle;
    if (bundle == nullptr)
        return;

    const std::vector<double> old_filament_diameters = notify ? collect_effective_filament_diameters(bundle) : std::vector<double>{};

    DynamicPrintConfig project_config;
    project_config.set_key_value("multi_nozzle_ams_mode", new ConfigOptionBool(enabled));
    bundle->project_config.apply(project_config);

    if (notify) {
        std::string machine_name, vendor_name;
        const bool  filaments_changed =
            resolve_current_machine_and_vendor(bundle, machine_name, vendor_name) &&
            adapt_filaments_for_current_nozzles(bundle, old_filament_diameters, machine_name, false);

        if (Plater *plater = wxGetApp().plater()) {
            if (filaments_changed) {
                plater->sidebar().update_presets(Preset::TYPE_FILAMENT);
                plater->update_project_dirty_from_presets();
            }
            const DynamicPrintConfig full_config = bundle->full_config();
            plater->on_config_change(full_config, false);
            plater->set_plater_dirty(true);
            plater->sidebar().update_filament_mix_compatibility();
        }
    }
}

std::vector<double> available_nozzle_diameters(const std::vector<double> &diameters)
{
    std::vector<double> unique_sizes;
    for (double diameter : diameters) {
        if (diameter <= NOZZLE_DIAMETER_EPSILON)
            continue;
        const bool exists = std::any_of(unique_sizes.begin(), unique_sizes.end(), [diameter](double existing) {
            return std::abs(existing - diameter) <= NOZZLE_DIAMETER_EPSILON;
        });
        if (! exists)
            unique_sizes.push_back(diameter);
    }
    std::sort(unique_sizes.begin(), unique_sizes.end());
    return unique_sizes;
}

std::vector<double> available_nozzle_diameters()
{
    return available_nozzle_diameters(current_nozzle_configuration().diameters);
}

double filament_nozzle_diameter(size_t filament_index)
{
    PresetBundle *bundle = wxGetApp().preset_bundle;
    if (bundle == nullptr)
        return 0.4;
    const DynamicPrintConfig full_config = bundle->full_config();
    return double(nozzle_diameter_for_filament(full_config, unsigned(filament_index) + 1));
}

void set_filament_nozzle_diameter(size_t filament_index, double diameter)
{
    PresetBundle *bundle = wxGetApp().preset_bundle;
    if (bundle == nullptr)
        return;

    const std::vector<double> old_filament_diameters = collect_effective_filament_diameters(bundle);

    size_t filament_count = std::max(bundle->filament_presets.size(), filament_index + 1);
    std::vector<std::string> map_values;
    if (const ConfigOptionStrings *existing = bundle->project_config.option<ConfigOptionStrings>("filament_diameter_map")) {
        map_values = existing->values;
        filament_count = std::max(filament_count, map_values.size());
    }
    map_values.resize(filament_count);
    map_values[filament_index] = format_nozzle_diameter_to_str(diameter, 1);

    DynamicPrintConfig project_config;
    project_config.set_key_value("filament_diameter_map", new ConfigOptionStrings(std::move(map_values)));
    bundle->project_config.apply(project_config);

    std::string machine_name, vendor_name;
    const bool  filaments_changed =
        resolve_current_machine_and_vendor(bundle, machine_name, vendor_name) &&
        adapt_filaments_for_current_nozzles(bundle, old_filament_diameters, machine_name, false);

    if (Plater *plater = wxGetApp().plater()) {
        if (filaments_changed) {
            plater->sidebar().update_presets(Preset::TYPE_FILAMENT);
            plater->update_project_dirty_from_presets();
        }
        const DynamicPrintConfig full_config = bundle->full_config();
        plater->on_config_change(full_config, false);
        plater->set_plater_dirty(true);
        plater->sidebar().update_filament_mix_compatibility();
    }
}

wxString multi_nozzle_mode_status_text()
{
    return multi_nozzle_mode_active() ? _L("Multi nozzle diameter mode: ON") : _L("Multi nozzle diameter mode: OFF");
}

wxString multi_nozzle_mode_detail_text()
{
    return multi_nozzle_mode_active() ?
        _L("The nozzles have different diameters. The plate is sliced for mixed nozzle diameters: each nozzle "
           "merges the layer grid at its own diameter.") :
        _L("All nozzles have the same diameter. The plate is sliced with a single nozzle diameter.");
}

void apply_nozzle_configuration(const NozzleConfiguration &configuration, wxWindow *parent)
{
    PresetBundle *bundle = wxGetApp().preset_bundle;
    if (bundle == nullptr)
        return;

    const int count = nozzle_count();
    std::vector<double> diameters = configuration.diameters;
    std::vector<int>    flow_types = configuration.flow_types;
    diameters.resize(size_t(count), diameters.empty() ? 0.4 : diameters.front());
    flow_types.resize(size_t(count), flow_types.empty() ? int(NozzleVolumeType::nvtStandard) : flow_types.front());

    const bool want_mode = !nozzles_all_equal(diameters);
    const bool mode_now  = multi_nozzle_diameter_mode_enabled(bundle->project_config);

    if (want_mode != mode_now && !warning_suppressed(want_mode)) {
        NozzleModeWarningDialog dialog(parent != nullptr ? parent : static_cast<wxWindow *>(wxGetApp().mainframe),
                                       want_mode, diameters);
        dialog.ShowModal();
        if (dialog.dont_ask_again())
            suppress_warning(want_mode);
    }

    // Snapshot previous diameters and effective per-filament diameters before applying changes.
    DynamicPrintConfig &edited_printer_cfg = bundle->printers.get_edited_preset().config;
    std::vector<double> old_diameters;
    if (const ConfigOptionFloats *prev_nozzles = edited_printer_cfg.option<ConfigOptionFloats>("nozzle_diameter"))
        old_diameters = prev_nozzles->values;
    const std::vector<double> old_filament_diameters = collect_effective_filament_diameters(bundle);

    // Printer scope: the nozzle size of every extruder. One nozzle per extruder, so the diameter list has
    // exactly one entry per extruder. This is the list nozzle_diameter_for_filament() reads.
    DynamicPrintConfig printer_config;
    printer_config.set_key_value("nozzle_diameter", new ConfigOptionFloats(diameters));
    edited_printer_cfg.apply(printer_config);

    // Smart nozzle adaptation: load per-extruder parameters from "<vendor>/extruder/<machine>@<size>.json"
    // for every extruder whose diameter changed.
    std::string machine_name, vendor_name;
    const bool  smart_adapt  = smart_nozzle_adaptation_enabled();
    const bool  have_machine = resolve_current_machine_and_vendor(bundle, machine_name, vendor_name);
    if (smart_adapt && have_machine) {
        for (size_t i = 0; i < size_t(count); ++i) {
            const double old_d = i < old_diameters.size() ? old_diameters[i] : 0.0;
            if (std::abs(old_d - diameters[i]) > NOZZLE_DIAMETER_EPSILON)
                apply_extruder_json_to_config(edited_printer_cfg, i, diameters[i], machine_name, vendor_name, size_t(count));
        }
    }

    if (Tab *tab = wxGetApp().get_tab(Preset::TYPE_PRINTER)) {
        tab->update_dirty();
        tab->reload_config();
    }

    // Project scope: the mode switch, the flow type of every extruder, and the mirrored one-slot-per-extruder
    // description used by the ported multi-diameter helpers.
    DynamicPrintConfig project_config;
    project_config.set_key_value("multi_nozzle_diameter_mode", new ConfigOptionBool(want_mode));
    project_config.set_key_value("extruder_nozzle_count", new ConfigOptionInts(std::vector<int>(size_t(count), 1)));
    project_config.set_key_value("extruder_nozzle_diameter", new ConfigOptionFloats(diameters));
    std::vector<int> slots;
    slots.resize(size_t(count));
    std::iota(slots.begin(), slots.end(), 0);
    project_config.set_key_value("extruder_nozzle_slot", new ConfigOptionInts(slots));

    auto *nozzle_volume_types      = new ConfigOptionEnumsGeneric(flow_types);
    nozzle_volume_types->keys_map  = &ConfigOptionEnum<NozzleVolumeType>::get_enum_values();
    project_config.set_key_value("nozzle_volume_type", nozzle_volume_types);

    // When AMS mode is OFF, filament N prints with nozzle N (overflow -> nozzle 1), so clear per-filament
    // overrides. When AMS mode is ON, keep valid per-filament selections and clear any diameter that is no
    // longer installed on the machine so it falls back to nozzle 1.
    size_t filament_count = bundle->filament_presets.size();
    const ConfigOptionStrings *existing = bundle->project_config.option<ConfigOptionStrings>("filament_diameter_map");
    if (existing != nullptr)
        filament_count = std::max(filament_count, existing->values.size());
    std::vector<std::string> updated_filament_map(filament_count);
    if (multi_nozzle_ams_mode_enabled(bundle->project_config) && existing != nullptr) {
        for (size_t i = 0; i < existing->values.size(); ++i) {
            const std::string &entry = existing->values[i];
            if (entry.empty() || entry.find(';') != std::string::npos)
                continue;
            double parsed = 0.;
            if (! parse_strict_double(entry, parsed) || parsed <= NOZZLE_DIAMETER_EPSILON)
                continue;
            const bool installed = std::any_of(diameters.begin(), diameters.end(), [parsed](double d) {
                return std::abs(d - parsed) <= NOZZLE_DIAMETER_EPSILON;
            });
            if (installed)
                updated_filament_map[i] = format_nozzle_diameter_to_str(parsed, 1);
        }
    }
    project_config.set_key_value("filament_diameter_map", new ConfigOptionStrings(std::move(updated_filament_map)));

    bundle->project_config.apply(project_config);

    // Smart nozzle adaptation: update filament presets according to each filament's effective nozzle
    // diameter (from AMS filament_diameter_map when AMS mode is ON, or extruder N when OFF).
    const bool filaments_changed = smart_adapt && have_machine
        ? adapt_filaments_for_current_nozzles(bundle, old_filament_diameters, machine_name, true)
        : false;
    if (!smart_adapt)
        bundle->update_compatible(PresetSelectCompatibleType::Never);

    if (Plater *plater = wxGetApp().plater()) {
        if (filaments_changed) {
            plater->sidebar().update_presets(Preset::TYPE_FILAMENT);
            plater->update_project_dirty_from_presets();
        }
        // Push the complete merged config. auto_reslice=false: invalidate the plate and mark it dirty,
        // but leave the actual slicing to the user's Slice button.
        const DynamicPrintConfig full_config = bundle->full_config();
        plater->on_config_change(full_config, false);
        plater->set_plater_dirty(true);
        plater->sidebar().update_filament_mix_compatibility();
    }
    if (Tab *print_tab = wxGetApp().get_tab(Preset::TYPE_PRINT))
        print_tab->toggle_options();
}

bool apply_smart_adaptation_for_printer_tab(DynamicPrintConfig &printer_config,
                                            size_t              changed_extruder_idx,
                                            bool                apply_all_extruders)
{
    PresetBundle *bundle = wxGetApp().preset_bundle;
    if (bundle == nullptr || !smart_nozzle_adaptation_enabled())
        return false;

    std::string machine_name, vendor_name;
    if (!resolve_current_machine_and_vendor(bundle, machine_name, vendor_name))
        return false;

    const auto *nozzles = printer_config.option<ConfigOptionFloats>("nozzle_diameter");
    if (nozzles == nullptr || nozzles->values.empty())
        return false;

    const size_t count = nozzles->values.size();
    bool applied_extruder = false;
    if (apply_all_extruders) {
        for (size_t i = 0; i < count; ++i)
            applied_extruder |= apply_extruder_json_to_config(printer_config, i, nozzles->values[i], machine_name, vendor_name, count);
    } else if (changed_extruder_idx < count) {
        applied_extruder = apply_extruder_json_to_config(
            printer_config, changed_extruder_idx, nozzles->values[changed_extruder_idx], machine_name, vendor_name, count);
    }

    // Keep project multi-nozzle diameter mirror in sync so nozzle_diameter_for_filament() reflects the edit.
    const bool want_mode = !nozzles_all_equal(nozzles->values);
    DynamicPrintConfig project_config;
    project_config.set_key_value("multi_nozzle_diameter_mode", new ConfigOptionBool(want_mode));
    project_config.set_key_value("extruder_nozzle_count", new ConfigOptionInts(std::vector<int>(count, 1)));
    project_config.set_key_value("extruder_nozzle_diameter", new ConfigOptionFloats(nozzles->values));
    std::vector<int> slots(count);
    std::iota(slots.begin(), slots.end(), 0);
    project_config.set_key_value("extruder_nozzle_slot", new ConfigOptionInts(slots));
    bundle->project_config.apply(project_config);

    const bool filaments_changed = adapt_filaments_for_current_nozzles(bundle, {}, machine_name, true);
    if (Plater *plater = wxGetApp().plater()) {
        if (filaments_changed) {
            plater->sidebar().update_presets(Preset::TYPE_FILAMENT);
            plater->update_project_dirty_from_presets();
        }
        plater->sidebar().update_filament_mix_compatibility();
    }
    if (Tab *print_tab = wxGetApp().get_tab(Preset::TYPE_PRINT))
        print_tab->toggle_options();
    return applied_extruder;
}

std::string mock_server_json()
{
    if (AppConfig *config = wxGetApp().app_config)
        return config->get(APP_CONFIG_SECTION, APP_CONFIG_MOCK_JSON);
    return g_mock_server_json;
}

void set_mock_server_json(const std::string &json_text)
{
    g_mock_server_json = json_text;
    if (AppConfig *config = wxGetApp().app_config)
        config->set(APP_CONFIG_SECTION, APP_CONFIG_MOCK_JSON, json_text);
}

bool fetch_nozzle_config_json(std::string &json_text, wxString &error)
{
    // MOCK: there is no printer server request yet. The JSON typed into the debug panel's "Mock Server"
    // box is returned as if the server had answered. Replace only the body of this function with the real
    // request later; the validation below and all callers stay unchanged.
    json_text = mock_server_json();
    if (json_text.find_first_not_of(" \t\r\n") == std::string::npos) {
        error = _L("Mock Server is empty. Enter the JSON the printer server would return in the Mock Server box of "
                   "the Multi-head mixed printing Debug panel.");
        return false;
    }
    return true;
}

bool parse_nozzle_diameters(const std::string &json_text, std::vector<double> &diameters, wxString &error)
{
    diameters.clear();

    nlohmann::json document;
    try {
        document = nlohmann::json::parse(json_text);
    } catch (const std::exception &exception) {
        error = _L("Cannot parse the  Server JSON: ") + wxString::FromUTF8(exception.what());
        return false;
    }

    if (! document.is_object()) {
        error = _L("The server response must be a JSON object that contains a nozzle_diameter array.");
        return false;
    }

    const auto nozzle_it = document.find("nozzle_diameter");
    if (nozzle_it == document.end()) {
        error = _L("The server response has no nozzle_diameter field.");
        return false;
    }
    if (! nozzle_it->is_array()) {
        error = _L("nozzle_diameter must be an array, for example [0.4, 0.4, 0.8, 0.4].");
        return false;
    }
    if (nozzle_it->empty()) {
        error = _L("The nozzle_diameter array is empty; no nozzle diameter can be applied.");
        return false;
    }
    if (nozzle_it->size() > MAX_SERVER_NOZZLES) {
        error = wxString::Format(_L("The nozzle_diameter array has %d entries, more than the %d nozzles a machine can carry."),
                                 int(nozzle_it->size()), int(MAX_SERVER_NOZZLES));
        return false;
    }

    const std::vector<double> &allowed = nozzle_size_choices();
    for (size_t index = 0; index < nozzle_it->size(); ++index) {
        const nlohmann::json &item = (*nozzle_it)[index];
        double                value = 0.;
        if (item.is_number()) {
            value = item.get<double>();
        } else if (item.is_string()) {
            if (! parse_strict_double(item.get<std::string>(), value)) {
                error = wxString::Format(_L("nozzle_diameter entry %d (\""), int(index) + 1) +
                        wxString::FromUTF8(item.get<std::string>().c_str()) + _L("\") is not a valid number.");
                return false;
            }
        } else {
            error = wxString::Format(_L("nozzle_diameter entry %d is not a number."), int(index) + 1);
            return false;
        }

        if (! std::isfinite(value) || value <= 0. || value > 10.) {
            error = wxString::Format(_L("nozzle_diameter entry %d value %.4g is out of range."), int(index) + 1, value);
            return false;
        }

        // Only the four sizes the machine family ships with are accepted; the reported value is snapped to
        // the exact supported size so a firmware rounding (0.40000001) does not poison the comparison.
        double snapped = 0.;
        bool   supported = false;
        for (double size : allowed) {
            if (std::abs(value - size) <= NOZZLE_DIAMETER_EPSILON) {
                snapped   = size;
                supported = true;
                break;
            }
        }
        if (! supported) {
            error = wxString::Format(
                _L("nozzle_diameter entry %d value %.4g mm is not a supported nozzle diameter (only 0.2 / 0.4 / 0.6 / 0.8 mm)."),
                int(index) + 1, value);
            return false;
        }
        diameters.push_back(snapped);
    }

    const int expected_count = nozzle_count();
    if (int(diameters.size()) != expected_count) {
        error = wxString::Format(_L("The server reports %d nozzles but the printer carries %d; the counts do not match."),
                                 int(diameters.size()), expected_count);
        return false;
    }
    return true;
}

bool update_nozzle_configuration_from_server(wxWindow *parent)
{
    std::string json_text;
    wxString    error;
    if (! fetch_nozzle_config_json(json_text, error)) {
        show_nozzle_server_error(parent, error);
        return false;
    }

    std::vector<double> diameters;
    if (! parse_nozzle_diameters(json_text, diameters, error)) {
        show_nozzle_server_error(parent, error);
        return false;
    }

    NozzleConfiguration configuration = current_nozzle_configuration();
    configuration.diameters = diameters;
    const int default_flow  = configuration.flow_types.empty() ? int(NozzleVolumeType::nvtStandard) :
                                                                 configuration.flow_types.front();
    configuration.flow_types.resize(diameters.size(), default_flow);
    apply_nozzle_configuration(configuration, parent);
    return true;
}

bool validate_nozzle_configuration_against_server(wxWindow *parent)
{
    if (server_calibration_disabled())
        return true;

    // An empty Mock Server box means the mock is not set up. Normal printing must not be blocked until the
    // real printer-server request exists, so the check is skipped in that case.
    if (mock_server_json().find_first_not_of(" \t\r\n") == std::string::npos)
        return true;

    std::string json_text;
    wxString    error;
    if (! fetch_nozzle_config_json(json_text, error)) {
        show_nozzle_server_error(parent, error);
        return false;
    }

    std::vector<double> server_diameters;
    if (! parse_nozzle_diameters(json_text, server_diameters, error)) {
        show_nozzle_server_error(parent, error);
        return false;
    }

    const NozzleConfiguration current = current_nozzle_configuration();
    if (current.diameters.size() != server_diameters.size()) {
        error = wxString::Format(_L("Nozzle configuration does not match the server: the server reports %d nozzles ("),
                                 int(server_diameters.size())) +
                diameters_to_text(server_diameters) + _L("), the current configuration has ") +
                wxString::Format("%d", int(current.diameters.size())) + _L(" nozzles (") +
                diameters_to_text(current.diameters) + _L(").");
        show_nozzle_server_error(parent, error);
        return false;
    }

    for (size_t index = 0; index < server_diameters.size(); ++index) {
        if (std::abs(server_diameters[index] - current.diameters[index]) > NOZZLE_DIAMETER_EPSILON) {
            error = _L("Nozzle configuration does not match the server; printing was blocked.\n\nServer nozzles: ") +
                    diameters_to_text(server_diameters) + _L("\nCurrent configuration: ") +
                    diameters_to_text(current.diameters) +
                    _L("\n\nClick \"Update from printer server\" to synchronize the nozzle data, or correct the nozzle "
                       "diameters manually before printing.");
            show_nozzle_server_error(parent, error);
            return false;
        }
    }
    return true;
}

bool server_calibration_disabled()
{
    if (AppConfig *config = wxGetApp().app_config)
        return config->get_bool(APP_CONFIG_SECTION, APP_CONFIG_DISABLE_SERVER_CALIBRATION);
    return g_disable_server_calibration;
}

void set_server_calibration_disabled(bool disabled)
{
    g_disable_server_calibration = disabled;
    if (AppConfig *config = wxGetApp().app_config)
        config->set(APP_CONFIG_SECTION, APP_CONFIG_DISABLE_SERVER_CALIBRATION, disabled);
    if (Plater *plater = wxGetApp().plater())
        plater->sidebar().update_server_calibration_ui();
}

void reset_debug_settings_to_defaults()
{
    if (AppConfig *config = wxGetApp().app_config) {
        // Drop the stored values so AppConfig::set_defaults() restores the canonical defaults and keeps
        // the default values defined in one place.
        config->erase(APP_CONFIG_SECTION, APP_CONFIG_MOCK_JSON);
        config->erase(APP_CONFIG_SECTION, APP_CONFIG_DISABLE_SERVER_CALIBRATION);
        config->erase(APP_CONFIG_SECTION, APP_CONFIG_EXPERIMENTAL_ENABLED);
        config->erase(APP_CONFIG_SECTION, APP_CONFIG_EXPERIMENTAL_LABELS);
        config->erase(APP_CONFIG_SECTION, APP_CONFIG_WONDERMAKER_PREF_LABELS);
        config->set_defaults();
    } else {
        g_mock_server_json              = DEFAULT_MOCK_SERVER_JSON;
        g_disable_server_calibration    = true;
        g_experimental_features_enabled = false;
        g_experimental_features_labels  = DEFAULT_EXPERIMENTAL_LABELS;
        g_wondermaker_pref_labels       = DEFAULT_WONDERMAKER_PREF_LABELS;
    }

    // Keep the process-wide fallback copies in sync with the restored values.
    g_mock_server_json              = mock_server_json();
    g_disable_server_calibration    = server_calibration_disabled();
    g_experimental_features_enabled = experimental_features_enabled();
    g_experimental_features_labels  = experimental_features_labels();
    g_wondermaker_pref_labels       = wondermaker_pref_labels();

    if (Plater *plater = wxGetApp().plater())
        plater->sidebar().update_server_calibration_ui();
    refresh_experimental_features_ui();
}

bool experimental_features_enabled()
{
    if (AppConfig *config = wxGetApp().app_config)
        return config->get_bool(APP_CONFIG_SECTION, APP_CONFIG_EXPERIMENTAL_ENABLED);
    return g_experimental_features_enabled;
}

void set_experimental_features_enabled(bool enabled, bool refresh_ui)
{
    g_experimental_features_enabled = enabled;
    if (AppConfig *config = wxGetApp().app_config)
        config->set(APP_CONFIG_SECTION, APP_CONFIG_EXPERIMENTAL_ENABLED, enabled);
    if (refresh_ui)
        refresh_experimental_features_ui();
}

std::string experimental_features_labels()
{
    if (AppConfig *config = wxGetApp().app_config)
        return config->get(APP_CONFIG_SECTION, APP_CONFIG_EXPERIMENTAL_LABELS);
    return g_experimental_features_labels;
}

void set_experimental_features_labels(const std::string &labels_csv, bool refresh_ui)
{
    g_experimental_features_labels = labels_csv;
    if (AppConfig *config = wxGetApp().app_config)
        config->set(APP_CONFIG_SECTION, APP_CONFIG_EXPERIMENTAL_LABELS, labels_csv);
    if (refresh_ui)
        refresh_experimental_features_ui();
}

bool is_option_hidden_by_experimental_features(const ConfigOptionDef &opt, const std::string &opt_id)
{
    if (experimental_features_enabled())
        return false;

    const std::unordered_set<std::string> &tokens = experimental_label_tokens();
    if (tokens.empty())
        return false;

    std::string base_id = opt_id;
    const size_t hash_pos = base_id.find('#');
    if (hash_pos != std::string::npos)
        base_id.resize(hash_pos);

    if (matches_experimental_tokens(tokens, opt.opt_key) ||
        matches_experimental_tokens(tokens, opt_id) ||
        matches_experimental_tokens(tokens, base_id) ||
        matches_experimental_tokens(tokens, opt.label) ||
        matches_experimental_tokens(tokens, opt.full_label))
        return true;

    if (!opt.label.empty() && matches_experimental_tokens(tokens, into_u8(_(opt.label))))
        return true;
    if (!opt.full_label.empty() && matches_experimental_tokens(tokens, into_u8(_(opt.full_label))))
        return true;

    return false;
}

bool is_line_hidden_by_experimental_features(const Line &line)
{
    if (experimental_features_enabled())
        return false;

    const std::unordered_set<std::string> &tokens = experimental_label_tokens();
    if (tokens.empty())
        return false;

    if (!line.label.IsEmpty() && matches_experimental_tokens(tokens, into_u8(line.label)))
        return true;

    for (const Option &option : line.get_options()) {
        if (is_option_hidden_by_experimental_features(option.opt, option.opt_id))
            return true;
    }
    return false;
}

bool is_preference_hidden_by_experimental_features(const std::string              &en_label,
                                                   const wxString                 &localized_label,
                                                   const std::vector<std::string> &param_keys)
{
    if (experimental_features_enabled())
        return false;

    const std::unordered_set<std::string> &tokens = experimental_label_tokens();
    if (tokens.empty())
        return false;

    return matches_preference_candidates(tokens, en_label, localized_label, param_keys);
}

std::string wondermaker_pref_labels()
{
    if (AppConfig *config = wxGetApp().app_config)
        return config->get(APP_CONFIG_SECTION, APP_CONFIG_WONDERMAKER_PREF_LABELS);
    return g_wondermaker_pref_labels;
}

void set_wondermaker_pref_labels(const std::string &labels_csv)
{
    g_wondermaker_pref_labels = labels_csv;
    if (AppConfig *config = wxGetApp().app_config)
        config->set(APP_CONFIG_SECTION, APP_CONFIG_WONDERMAKER_PREF_LABELS, labels_csv);
}

bool is_preference_in_wondermaker_tab(const std::string              &en_label,
                                      const wxString                 &localized_label,
                                      const std::vector<std::string> &param_keys)
{
    const std::unordered_set<std::string> &tokens = wondermaker_label_tokens();
    if (tokens.empty())
        return false;

    return matches_preference_candidates(tokens, en_label, localized_label, param_keys);
}

void refresh_experimental_features_ui()
{
    for (Tab *tab : wxGetApp().tabs_list) {
        if (tab != nullptr) {
            tab->update_visibility();
            tab->Refresh();
        }
    }
    for (Tab *tab : wxGetApp().model_tabs_list) {
        if (tab != nullptr) {
            tab->update_visibility();
            tab->Refresh();
        }
    }
    if (Plater *plater = wxGetApp().plater())
        plater->sidebar().update_searcher();
}

} // namespace GUI
} // namespace Slic3r
