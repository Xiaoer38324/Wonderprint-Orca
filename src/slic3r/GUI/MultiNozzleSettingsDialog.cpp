#include "MultiNozzleSettingsDialog.hpp"

#include <algorithm>
#include <cmath>

#include <wx/sizer.h>

#include "GUI_App.hpp"
#include "GUI.hpp"
#include "I18N.hpp"
#include "MainFrame.hpp"
#include "MsgDialog.hpp"
#include "NozzleConfig.hpp"
#include "Widgets/StaticLine.hpp"
#include "libslic3r/LocalesUtils.hpp"
#include "libslic3r/PresetBundle.hpp"
#include "libslic3r/PrintConfig.hpp"

namespace Slic3r {
namespace GUI {

namespace {

int nearest_nozzle_size_index(double diameter)
{
    const std::vector<double> &choices = nozzle_size_choices();
    int                        best    = 0;
    for (size_t i = 1; i < choices.size(); ++i)
        if (std::abs(choices[i] - diameter) < std::abs(choices[best] - diameter))
            best = int(i);
    return best;
}

} // namespace

MultiNozzleSettingsDialog::MultiNozzleSettingsDialog(wxWindow *parent)
    : DPIDialog(parent ? parent : static_cast<wxWindow *>(wxGetApp().mainframe), wxID_ANY,
                _L("Multi-head mixed printing Debug panel"), wxDefaultPosition, wxDefaultSize,
                wxCAPTION | wxCLOSE_BOX | wxRESIZE_BORDER)
{
    SetBackgroundColour(*wxWHITE);
    SetFont(Label::Body_14);
    build_ui();
    SetMinSize(wxSize(FromDIP(600), FromDIP(700)));
    SetSize(wxSize(FromDIP(680), FromDIP(860)));
    Layout();
    CentreOnScreen();
}

bool MultiNozzleSettingsDialog::confirm_debug_panel_entry(wxWindow *parent)
{
    wxWindow *dialog_parent = parent != nullptr ? parent : static_cast<wxWindow *>(wxGetApp().mainframe);
    MessageDialog dialog(dialog_parent,
                         _L("This debug panel is for developers only. Please do not modify its settings casually, "
                            "otherwise it may affect the normal operation of the slicer and parameter saving."),
                         _L("Warning"),
                         wxYES_NO | wxICON_WARNING);
    dialog.SetButtonLabel(wxID_YES, _L("I understand, continue"));
    dialog.SetButtonLabel(wxID_NO, _L("Exit"), true);
    return dialog.ShowModal() == wxID_YES;
}

void MultiNozzleSettingsDialog::build_ui()
{
    const NozzleConfiguration configuration = current_nozzle_configuration();

    auto *main_sizer = new wxBoxSizer(wxVERTICAL);

    // Status of the mixed nozzle print. The mode is no longer a switch: it follows the diameters.
    m_mode_status = new Label(this, multi_nozzle_mode_status_text());
    m_mode_status->SetFont(Label::Head_14);
    main_sizer->Add(m_mode_status, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(20));

    m_mode_detail = new Label(this, multi_nozzle_mode_detail_text());
    m_mode_detail->SetFont(Label::Body_12);
    m_mode_detail->SetForegroundColour(wxColour(107, 107, 107));
    m_mode_detail->Wrap(FromDIP(620));
    main_sizer->Add(m_mode_detail, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(6));

    // AMS mode toggle: controls whether physical filaments map by extruder index or can pick any installed size.
    auto *ams_sizer = new wxBoxSizer(wxHORIZONTAL);
    m_ams_checkbox  = new ::CheckBox(this);
    m_ams_checkbox->SetValue(multi_nozzle_ams_mode());
    auto *ams_label = new Label(this, _L("AMS (enable per-filament nozzle size selection)"));
    ams_label->SetFont(Label::Body_14);
    ams_sizer->Add(m_ams_checkbox, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(8));
    ams_sizer->Add(ams_label, 0, wxALIGN_CENTER_VERTICAL);
    main_sizer->Add(ams_sizer, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(14));

    m_filament_hint = new Label(this, wxEmptyString);
    m_filament_hint->SetFont(Label::Body_12);
    m_filament_hint->SetForegroundColour(wxColour(107, 107, 107));
    main_sizer->Add(m_filament_hint, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(6));

    m_ams_checkbox->Bind(wxEVT_CHECKBOX, [this](wxCommandEvent &) {
        update_ams_hint();
        update_filament_table();
        Layout();
    });

    auto *line = new StaticLine(this);
    main_sizer->Add(line, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(12));

    m_content = new wxScrolledWindow(this, wxID_ANY, wxDefaultPosition, wxSize(FromDIP(640), FromDIP(110)), wxVSCROLL);
    m_content->SetScrollRate(0, FromDIP(10));
    m_content->SetBackgroundColour(*wxWHITE);
    m_content_sizer = new wxBoxSizer(wxVERTICAL);

    auto *rack_label = new Label(m_content, _L("Nozzle of every extruder"));
    rack_label->SetFont(Label::Body_14);
    m_content_sizer->Add(rack_label, 0, wxALIGN_LEFT | wxLEFT | wxRIGHT | wxTOP, FromDIP(10));

    auto *rack_hint = new Label(m_content,
                                _L("One nozzle per extruder: choose its size (0.2 / 0.4 / 0.6 / 0.8 mm) and its flow type."));
    rack_hint->SetFont(Label::Body_12);
    rack_hint->SetForegroundColour(wxColour(107, 107, 107));
    rack_hint->Wrap(FromDIP(580));
    m_content_sizer->Add(rack_hint, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(10));

    build_extruder_rows(m_content, configuration.diameters, configuration.flow_types);

    m_content->SetSizer(m_content_sizer);
    m_content->Layout();
    m_content->FitInside();
    main_sizer->Add(m_content, 1, wxEXPAND | wxALL, FromDIP(10));

    // Debug table: physical filament -> effective nozzle size mapping.
    auto *table_label = new Label(this, _L("Physical filament to nozzle size mapping"));
    table_label->SetFont(Label::Body_14);
    main_sizer->Add(table_label, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(8));

    m_filament_table = new wxListView(this, wxID_ANY, wxDefaultPosition, wxSize(-1, FromDIP(100)),
                                      wxLC_REPORT | wxLC_SINGLE_SEL | wxSIMPLE_BORDER);
    m_filament_table->InsertColumn(0, _L("Filament"), wxLIST_FORMAT_LEFT, FromDIP(85));
    m_filament_table->InsertColumn(1, _L("Preset"), wxLIST_FORMAT_LEFT, FromDIP(240));
    m_filament_table->InsertColumn(2, _L("Nozzle size"), wxLIST_FORMAT_LEFT, FromDIP(105));
    m_filament_table->InsertColumn(3, _L("Source"), wxLIST_FORMAT_LEFT, FromDIP(185));
    main_sizer->Add(m_filament_table, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(8));

    update_ams_hint();
    update_filament_table();

    // Debug mock server: JSON the printer server would answer with. The "update from printer server"
    // action reads this text; it is persisted in the application config so it survives a restart.
    auto *mock_label = new Label(this, _L("Mock Server (fake server)"));
    mock_label->SetFont(Label::Body_14);
    main_sizer->Add(mock_label, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(12));

    m_mock_server_text = new wxTextCtrl(this, wxID_ANY, wxString::FromUTF8(mock_server_json().c_str()),
                                        wxDefaultPosition, wxSize(-1, FromDIP(48)), wxTE_MULTILINE);
    m_mock_server_text->SetToolTip(
        _L("Enter the JSON the printer server would return, for example: {\"nozzle_diameter\":[0.4,0.4,0.8,0.4]}"));
    m_mock_server_text->Bind(wxEVT_TEXT, [this](wxCommandEvent &) {
        set_mock_server_json(into_u8(m_mock_server_text->GetValue()));
    });
    main_sizer->Add(m_mock_server_text, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(8));

    // Debug toggle: disable server nozzle calibration and hide the "Update from printer server" button.
    auto *disable_calib_sizer       = new wxBoxSizer(wxHORIZONTAL);
    m_disable_server_calib_checkbox = new ::CheckBox(this);
    m_disable_server_calib_checkbox->SetValue(server_calibration_disabled());
    auto *disable_calib_label = new Label(this, _L("Disable server calibration"));
    disable_calib_label->SetFont(Label::Body_14);
    disable_calib_sizer->Add(m_disable_server_calib_checkbox, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(8));
    disable_calib_sizer->Add(disable_calib_label, 0, wxALIGN_CENTER_VERTICAL);
    main_sizer->Add(disable_calib_sizer, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(10));

    m_disable_server_calib_checkbox->Bind(wxEVT_CHECKBOX, [this](wxCommandEvent &) {
        set_server_calibration_disabled(m_disable_server_calib_checkbox->GetValue());
    });

    auto *exp_line = new StaticLine(this);
    main_sizer->Add(exp_line, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(10));

    // Debug toggle: experimental features visibility controlled by parameter label list.
    auto *exp_sizer         = new wxBoxSizer(wxHORIZONTAL);
    m_experimental_checkbox = new ::CheckBox(this);
    m_experimental_checkbox->SetValue(experimental_features_enabled());
    auto *exp_label = new Label(this, _L("Experimental features"));
    exp_label->SetFont(Label::Body_14);
    exp_sizer->Add(m_experimental_checkbox, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(8));
    exp_sizer->Add(exp_label, 0, wxALIGN_CENTER_VERTICAL);
    main_sizer->Add(exp_sizer, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(10));

    auto *exp_input_label = new Label(this, _L("Experimental parameter labels (comma-separated)"));
    exp_input_label->SetFont(Label::Body_12);
    exp_input_label->SetForegroundColour(wxColour(107, 107, 107));
    main_sizer->Add(exp_input_label, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(6));

    m_experimental_labels_text = new wxTextCtrl(this, wxID_ANY, wxString::FromUTF8(experimental_features_labels().c_str()),
                                                wxDefaultPosition, wxSize(-1, FromDIP(48)), wxTE_MULTILINE);
    m_experimental_labels_text->SetToolTip(
        _L("Enter parameter labels (or keys) separated by commas. Shown when Experimental features is ON, hidden when OFF."));
    m_experimental_labels_text->Bind(wxEVT_TEXT, [this](wxCommandEvent &) {
        set_experimental_features_labels(into_u8(m_experimental_labels_text->GetValue()), false);
    });
    m_experimental_labels_text->Bind(wxEVT_KILL_FOCUS, [this](wxFocusEvent &evt) {
        refresh_experimental_features_ui();
        evt.Skip();
    });
    main_sizer->Add(m_experimental_labels_text, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(6));

    m_experimental_checkbox->Bind(wxEVT_CHECKBOX, [this](wxCommandEvent &) {
        if (m_experimental_labels_text != nullptr)
            set_experimental_features_labels(into_u8(m_experimental_labels_text->GetValue()), false);
        set_experimental_features_enabled(m_experimental_checkbox->GetValue(), true);
    });

    auto *wm_line = new StaticLine(this);
    main_sizer->Add(wm_line, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(10));

    // Debug filter: Preferences parameters listed here are moved to the "Wondermaker" tab in Preferences.
    auto *wm_input_label = new Label(this, _L("Wondermaker preferences parameters (comma-separated)"));
    wm_input_label->SetFont(Label::Body_14);
    main_sizer->Add(wm_input_label, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(8));

    m_wondermaker_pref_labels_text = new wxTextCtrl(this, wxID_ANY, wxString::FromUTF8(wondermaker_pref_labels().c_str()),
                                                    wxDefaultPosition, wxSize(-1, FromDIP(48)), wxTE_MULTILINE);
    m_wondermaker_pref_labels_text->SetToolTip(
        _L("Enter Preferences parameter labels or keys separated by commas. Matching items will be moved to the Wondermaker tab in Preferences."));
    m_wondermaker_pref_labels_text->Bind(wxEVT_TEXT, [this](wxCommandEvent &) {
        set_wondermaker_pref_labels(into_u8(m_wondermaker_pref_labels_text->GetValue()));
    });
    main_sizer->Add(m_wondermaker_pref_labels_text, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(6));

    auto *buttons = new DialogButtons(this, { "One-click restore", "OK", "Cancel" }, "", 1 /*left_aligned*/);
    main_sizer->Add(buttons, 0, wxEXPAND | wxLEFT | wxRIGHT | wxBOTTOM, FromDIP(10));
    buttons->GetFIRST()->Bind(wxEVT_BUTTON, &MultiNozzleSettingsDialog::on_restore_defaults, this);
    buttons->GetOK()->Bind(wxEVT_BUTTON, &MultiNozzleSettingsDialog::on_ok, this);
    buttons->GetCANCEL()->Bind(wxEVT_BUTTON, [this](wxCommandEvent &) { EndModal(wxID_CANCEL); });

    SetSizer(main_sizer);
    Layout();
}

void MultiNozzleSettingsDialog::build_extruder_rows(wxWindow *parent, const std::vector<double> &diameters,
                                                    const std::vector<int>    &flow_types)
{
    m_extruder_rows.clear();
    const std::vector<double> &sizes = nozzle_size_choices();

    for (size_t extruder_index = 0; extruder_index < diameters.size(); ++extruder_index) {
        auto *row_sizer = new wxBoxSizer(wxHORIZONTAL);

        auto *nozzle_label = new Label(parent, wxString::Format(_L("Nozzle %d"), int(extruder_index) + 1));
        nozzle_label->SetFont(Label::Body_12);
        nozzle_label->SetMinSize(wxSize(FromDIP(110), -1));
        row_sizer->Add(nozzle_label, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(10));

        auto *size_label = new Label(parent, _L("Diameter"));
        size_label->SetFont(Label::Body_12);
        row_sizer->Add(size_label, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(6));

        auto *size_combo = new ComboBox(parent, wxID_ANY, wxEmptyString, wxDefaultPosition, wxDefaultSize, 0, nullptr,
                                        wxCB_READONLY);
        size_combo->SetMinSize(wxSize(FromDIP(90), FromDIP(26)));
        for (double size : sizes)
            size_combo->Append(wxString::FromUTF8(format_nozzle_diameter_to_str(size, 1).c_str()), wxNullBitmap);
        size_combo->SetSelection(nearest_nozzle_size_index(diameters[extruder_index]));
        row_sizer->Add(size_combo, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(18));

        auto *flow_label = new Label(parent, _L("Flow"));
        flow_label->SetFont(Label::Body_12);
        row_sizer->Add(flow_label, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(6));

        auto *flow_combo = new ComboBox(parent, wxID_ANY, wxEmptyString, wxDefaultPosition, wxDefaultSize, 0, nullptr,
                                        wxCB_READONLY);
        flow_combo->SetMinSize(wxSize(FromDIP(110), FromDIP(26)));
        flow_combo->Append(_L("Standard"), wxNullBitmap);
        flow_combo->Append(_L("High Flow"), wxNullBitmap);
        const int current_flow = extruder_index < flow_types.size() ? flow_types[extruder_index] :
                                                                      int(NozzleVolumeType::nvtStandard);
        flow_combo->SetSelection(current_flow == int(NozzleVolumeType::nvtHighFlow) ? 1 : 0);
        row_sizer->Add(flow_combo, 0, wxALIGN_CENTER_VERTICAL);

        m_extruder_rows.push_back(ExtruderRow{ size_combo, flow_combo });
        m_content_sizer->Add(row_sizer, 0, wxALIGN_LEFT | wxLEFT | wxRIGHT | wxTOP, FromDIP(10));

        size_combo->Bind(wxEVT_COMBOBOX, [this](wxCommandEvent &) { update_mode_status(); });
        flow_combo->Bind(wxEVT_COMBOBOX, [this](wxCommandEvent &) { update_mode_status(); });
    }
}

std::vector<double> MultiNozzleSettingsDialog::selected_diameters() const
{
    const std::vector<double> &sizes = nozzle_size_choices();
    std::vector<double>        diameters;
    diameters.reserve(m_extruder_rows.size());
    for (const ExtruderRow &row : m_extruder_rows) {
        const int selection = row.diameter != nullptr ? row.diameter->GetSelection() : 0;
        diameters.push_back(selection >= 0 && size_t(selection) < sizes.size() ? sizes[size_t(selection)] : 0.4);
    }
    return diameters;
}

void MultiNozzleSettingsDialog::update_ams_hint()
{
    if (m_filament_hint == nullptr)
        return;
    const bool ams_enabled = m_ams_checkbox != nullptr && m_ams_checkbox->GetValue();
    m_filament_hint->SetLabel(ams_enabled ?
        _L("AMS ON: each physical filament can choose any installed nozzle size from its edit menu (unset defaults to extruder 1).") :
        _L("AMS OFF: filament 1 prints with extruder 1, filament 2 with extruder 2, and so on; extra filaments default to extruder 1."));
    m_filament_hint->Wrap(FromDIP(620));
}

void MultiNozzleSettingsDialog::update_filament_table()
{
    if (m_filament_table == nullptr)
        return;
    m_filament_table->DeleteAllItems();

    PresetBundle *bundle = wxGetApp().preset_bundle;
    if (bundle == nullptr)
        return;

    const std::vector<double> diameters   = selected_diameters();
    const double              first_nozzle = diameters.empty() ? 0.4 : diameters.front();
    const bool                ams_enabled = m_ams_checkbox != nullptr && m_ams_checkbox->GetValue();
    const ConfigOptionStrings *diameter_map =
        bundle->project_config.option<ConfigOptionStrings>("filament_diameter_map");

    const size_t filament_count = bundle->filament_presets.size();
    for (size_t index = 0; index < filament_count; ++index) {
        double   effective_diameter = first_nozzle;
        wxString source_text;

        if (ams_enabled) {
            bool matched = false;
            if (diameter_map != nullptr && index < diameter_map->values.size()) {
                const std::string &entry = diameter_map->values[index];
                if (! entry.empty() && entry.find(';') == std::string::npos) {
                    const double parsed = string_to_double_decimal_point(entry);
                    if (parsed > 1e-4) {
                        for (double installed : diameters) {
                            if (std::abs(installed - parsed) <= 1e-4) {
                                effective_diameter = installed;
                                matched            = true;
                                break;
                            }
                        }
                    }
                }
            }
            source_text = matched ? _L("AMS selected") : _L("Extruder 1 (default)");
        } else {
            if (index < diameters.size()) {
                effective_diameter = diameters[index];
                source_text        = wxString::Format(_L("Extruder %d"), int(index) + 1);
            } else {
                effective_diameter = first_nozzle;
                source_text        = _L("Extruder 1 (default)");
            }
        }

        const Preset *preset      = bundle->filaments.find_preset(bundle->filament_presets[index]);
        const wxString preset_name = preset != nullptr ? from_u8(preset->label(false)) :
                                                         wxString::FromUTF8(bundle->filament_presets[index].c_str());
        const wxString size_text   = wxString::FromUTF8(format_nozzle_diameter_to_str(effective_diameter, 1).c_str()) + " mm";

        const long row_id = m_filament_table->InsertItem(long(index), wxString::Format("F%d", int(index) + 1));
        m_filament_table->SetItem(row_id, 1, preset_name);
        m_filament_table->SetItem(row_id, 2, size_text);
        m_filament_table->SetItem(row_id, 3, source_text);
    }
}

void MultiNozzleSettingsDialog::update_mode_status()
{
    const std::vector<double> diameters = selected_diameters();
    const bool                active    = !nozzles_all_equal(diameters);
    m_mode_status->SetLabel(active ? _L("Multi nozzle diameter mode: ON") : _L("Multi nozzle diameter mode: OFF"));
    m_mode_detail->SetLabel(active ?
        _L("The nozzles have different diameters. The plate will be sliced for mixed nozzle diameters.") :
        _L("All nozzles have the same diameter. The plate will be sliced with a single nozzle diameter."));
    m_mode_detail->Wrap(FromDIP(620));
    update_filament_table();
    Layout();
}

void MultiNozzleSettingsDialog::on_ok(wxCommandEvent &)
{
    apply_to_config();
    EndModal(wxID_OK);
}

void MultiNozzleSettingsDialog::on_restore_defaults(wxCommandEvent &)
{
    reset_debug_settings_to_defaults();

    if (m_mock_server_text != nullptr)
        m_mock_server_text->SetValue(wxString::FromUTF8(mock_server_json().c_str()));
    if (m_disable_server_calib_checkbox != nullptr)
        m_disable_server_calib_checkbox->SetValue(server_calibration_disabled());
    if (m_experimental_checkbox != nullptr)
        m_experimental_checkbox->SetValue(experimental_features_enabled());
    if (m_experimental_labels_text != nullptr)
        m_experimental_labels_text->SetValue(wxString::FromUTF8(experimental_features_labels().c_str()));
    if (m_wondermaker_pref_labels_text != nullptr)
        m_wondermaker_pref_labels_text->SetValue(wxString::FromUTF8(wondermaker_pref_labels().c_str()));

    // Nozzle settings: all nozzles default to 0.4 mm with the standard flow type, and AMS selection is off.
    if (m_ams_checkbox != nullptr)
        m_ams_checkbox->SetValue(false);
    const int default_size_index = nearest_nozzle_size_index(0.4);
    for (ExtruderRow &row : m_extruder_rows) {
        if (row.diameter != nullptr)
            row.diameter->SetSelection(default_size_index);
        if (row.flow != nullptr)
            row.flow->SetSelection(0);
    }

    update_ams_hint();
    update_mode_status();
    apply_to_config();
}

void MultiNozzleSettingsDialog::apply_to_config()
{
    const std::vector<double> &sizes = nozzle_size_choices();

    NozzleConfiguration configuration;
    configuration.diameters.reserve(m_extruder_rows.size());
    configuration.flow_types.reserve(m_extruder_rows.size());
    for (const ExtruderRow &row : m_extruder_rows) {
        int size_selection = row.diameter != nullptr ? row.diameter->GetSelection() : 0;
        if (size_selection < 0 || size_t(size_selection) >= sizes.size())
            size_selection = 0;
        configuration.diameters.push_back(sizes[size_t(size_selection)]);
        configuration.flow_types.push_back(row.flow != nullptr && row.flow->GetSelection() == 1 ?
                                               int(NozzleVolumeType::nvtHighFlow) :
                                               int(NozzleVolumeType::nvtStandard));
    }

    if (m_ams_checkbox != nullptr)
        set_multi_nozzle_ams_mode(m_ams_checkbox->GetValue(), false);
    if (m_disable_server_calib_checkbox != nullptr)
        set_server_calibration_disabled(m_disable_server_calib_checkbox->GetValue());
    if (m_experimental_labels_text != nullptr)
        set_experimental_features_labels(into_u8(m_experimental_labels_text->GetValue()), false);
    if (m_experimental_checkbox != nullptr)
        set_experimental_features_enabled(m_experimental_checkbox->GetValue(), true);
    if (m_wondermaker_pref_labels_text != nullptr)
        set_wondermaker_pref_labels(into_u8(m_wondermaker_pref_labels_text->GetValue()));
    apply_nozzle_configuration(configuration, this);
}

} // namespace GUI
} // namespace Slic3r
