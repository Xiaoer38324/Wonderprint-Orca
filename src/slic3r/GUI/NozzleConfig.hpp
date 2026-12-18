#ifndef slic3r_GUI_NozzleConfig_hpp_
#define slic3r_GUI_NozzleConfig_hpp_

#include <string>
#include <vector>

#include <wx/string.h>

class wxWindow;

namespace Slic3r {
class ConfigOptionDef;
class DynamicPrintConfig;
class PresetBundle;
namespace GUI {
class Line;

// One nozzle per extruder. A nozzle is described by its diameter and its flow type; both are edited in
// the nozzle settings dialog and in the nozzle editor below the printer card in the sidebar.
struct NozzleConfiguration
{
    std::vector<double> diameters;
    std::vector<int>    flow_types;
};

// The four sizes every machine of this family ships with.
const std::vector<double> &nozzle_size_choices();

// Number of nozzles the selected printer carries (nozzle_diameter.size(), at least 1).
int nozzle_count();

// Current per-extruder configuration: diameters from the edited printer preset, flow types from the
// project (they are a project scope option in this fork) with the printer preset as fallback.
NozzleConfiguration current_nozzle_configuration();

bool nozzles_all_equal(const std::vector<double> &diameters);

// True when the plate is sliced for mixed nozzle diameters. Derived from the nozzle sizes, not from the
// stored mode flag: all equal sizes mean single diameter slicing.
bool multi_nozzle_mode_active();

// True when AMS mode is enabled for multi-head mixed printing: physical filaments may choose any nozzle
// diameter installed on the machine. When disabled, filament N maps to extruder N (overflow -> extruder 1).
bool multi_nozzle_ams_mode();
void set_multi_nozzle_ams_mode(bool enabled, bool notify = true);

// Sorted, deduplicated list of nozzle diameters installed on the machine.
std::vector<double> available_nozzle_diameters();
std::vector<double> available_nozzle_diameters(const std::vector<double> &diameters);

// Effective nozzle diameter for a 0-based physical filament index.
double filament_nozzle_diameter(size_t filament_index);
// Explicitly assign a nozzle diameter to a 0-based physical filament (used when AMS mode is enabled).
void set_filament_nozzle_diameter(size_t filament_index, double diameter);

// Status lines of the nozzle settings dialog.
wxString multi_nozzle_mode_status_text();
wxString multi_nozzle_mode_detail_text();

// True when "Smart nozzle adaptation" is enabled in Preferences: changing nozzle diameters loads
// matching extruder JSON parameters and switches filament presets to match each filament's nozzle size.
bool smart_nozzle_adaptation_enabled();

// Current printer's machine model name (e.g. "WonderMaker ZR Ultra S"), or empty if unavailable.
std::string current_printer_model_name();

// Load `<resources>/profiles/<vendor>/extruder/<machine_name>@<diameter>.json` and apply all its
// per-extruder parameters into slot `extruder_idx` of `printer_config`. Returns true if applied.
bool apply_extruder_json_to_config(DynamicPrintConfig &printer_config,
                                   size_t              extruder_idx,
                                   double              diameter,
                                   const std::string  &machine_name,
                                   const std::string  &vendor_name,
                                   size_t              extruder_count);

// Find the best filament preset matching `current_filament_name` for `machine_name` and `target_diameter`.
// Returns empty string when no better match is found.
std::string find_matching_filament_preset(const PresetBundle &bundle,
                                          const std::string  &current_filament_name,
                                          double              target_diameter,
                                          const std::string  &machine_name);

// Apply per-nozzle diameters and flow types. The multi nozzle diameter mode follows the diameters: a set
// of different sizes enables it, a set of equal sizes disables it. A change of the mode shows a warning
// dialog (which can be suppressed with "Do not ask me again"). The printer preset keeps the diameters,
// the project keeps the flow types and the mode flag.
void apply_nozzle_configuration(const NozzleConfiguration &configuration, wxWindow *parent);

// Apply Smart Nozzle Adaptation when nozzle_diameter is edited directly in Printer Settings (TabPrinter).
// Returns true if `printer_config` was updated with extruder JSON parameters.
bool apply_smart_adaptation_for_printer_tab(DynamicPrintConfig &printer_config,
                                            size_t              changed_extruder_idx,
                                            bool                apply_all_extruders);

// ---------------------------------------------------------------------------------------------------
// Printer server nozzle data (debug)
// ---------------------------------------------------------------------------------------------------

// JSON the "Mock Server" box of the debug panel contains. Persisted in the application config so it
// survives a restart while the real printer server request is not implemented yet.
std::string mock_server_json();
void        set_mock_server_json(const std::string &json_text);

// Fetch the nozzle configuration JSON from the printer server.
// MOCK: there is no network request yet. This returns the text typed into the debug panel's "Mock
// Server" box. Only this function body has to be replaced by the real request later; every caller and
// the validation below can stay unchanged. Returns false and fills `error` when there is nothing to
// fetch.
bool fetch_nozzle_config_json(std::string &json_text, wxString &error);

// Parse and validate a firmware response. `nozzle_diameter` must be an array of supported nozzle sizes
// (0.2 / 0.4 / 0.6 / 0.8 mm) and its length must match the number of nozzles the printer carries.
// Values may be JSON numbers or numeric strings. Returns false and fills `error` with the reason on any
// malformed, out of range or mismatching input.
bool parse_nozzle_diameters(const std::string &json_text, std::vector<double> &diameters, wxString &error);

// "Update from printer server" button: fetch the JSON, validate it and apply the reported nozzle
// diameters to the current printer. Shows an error dialog with the reason and keeps the configuration
// untouched on failure. Returns true when the configuration was updated.
bool update_nozzle_configuration_from_server(wxWindow *parent);

// Check before printing that the configured nozzle diameters equal the ones the printer server reports.
// Shows an error dialog and returns false when they differ or when the server JSON cannot be validated.
// An empty Mock Server box means the mock is not configured and the check is skipped, so normal printing
// is not blocked while the real request is missing.
bool validate_nozzle_configuration_against_server(wxWindow *parent);

// Debug toggle: when true, the "Update nozzle data from the printer server" button is hidden and
// server nozzle calibration checks before printing are skipped.
bool server_calibration_disabled();
void set_server_calibration_disabled(bool disabled);

// Restore the debug-panel settings (Mock Server, server calibration switch, experimental features and
// the labels of the experimental / Wondermaker preference filters) to their application defaults.
void reset_debug_settings_to_defaults();

// ---------------------------------------------------------------------------------------------------
// Experimental features visibility (debug)
// ---------------------------------------------------------------------------------------------------

bool        experimental_features_enabled();
void        set_experimental_features_enabled(bool enabled, bool refresh_ui = true);
std::string experimental_features_labels();
void        set_experimental_features_labels(const std::string &labels_csv, bool refresh_ui = true);
bool        is_option_hidden_by_experimental_features(const ConfigOptionDef &opt, const std::string &opt_id = {});
bool        is_line_hidden_by_experimental_features(const Line &line);
bool        is_preference_hidden_by_experimental_features(const std::string              &en_label,
                                                          const wxString                 &localized_label,
                                                          const std::vector<std::string> &param_keys = {});
void        refresh_experimental_features_ui();

// ---------------------------------------------------------------------------------------------------
// Wondermaker preferences tab filter (debug)
// ---------------------------------------------------------------------------------------------------

std::string wondermaker_pref_labels();
void        set_wondermaker_pref_labels(const std::string &labels_csv);
bool        is_preference_in_wondermaker_tab(const std::string              &en_label,
                                             const wxString                 &localized_label,
                                             const std::vector<std::string> &param_keys = {});

} // namespace GUI
} // namespace Slic3r

#endif // slic3r_GUI_NozzleConfig_hpp_
