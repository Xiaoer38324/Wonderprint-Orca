#pragma once
#ifndef slic3r_GUI_MixedColorGamutWarningDialog_hpp_
#define slic3r_GUI_MixedColorGamutWarningDialog_hpp_

#include "GUI_Utils.hpp"
#include "MixedColorMatchEngine.hpp"
#include "libslic3r/MixedColorGamut.hpp"

#include <wx/bitmap.h>
#include <wx/panel.h>
#include <wx/scrolwin.h>

#include <functional>
#include <vector>

class Button;
class StaticBox;

namespace Slic3r { namespace GUI {

// Convert a MixedColorMatchEngine result into a complete gamut report.
MixedColorGamutReport build_gamut_report_from_match(const MixMatchResult& match_result,
                                                    double                delta_e_threshold = kDefaultOutOfGamutDeltaE);

// Custom canvas rendering a CIE 1931 xy chromaticity diagram with the enclosed
// mixable gamut boundary plus a companion vertical CIELAB L* lightness range bar.
class MixedColorGamutChartPanel : public wxPanel
{
public:
    MixedColorGamutChartPanel(wxWindow*                    parent,
                              const MixedColorGamutReport& report,
                              const wxSize&                min_size = wxDefaultSize);

    void set_report(const MixedColorGamutReport& report);
    void set_highlighted_rank(unsigned int rank);
    void set_on_hover_rank_changed(std::function<void(unsigned int)> cb);

private:
    struct LayoutRects
    {
        wxRect plot_rect;
        wxRect lightness_rect;
    };

    struct MarkerHit
    {
        unsigned int rank = 0;
        double       px   = 0.0;
        double       py   = 0.0;
        wxString     tooltip;
    };

    LayoutRects     compute_layout(const wxSize& client_size) const;
    wxPoint2DDouble xy_to_screen(const CieXY& xy, const wxRect& plot_rect) const;
    double          L_to_screen_y(double L, const wxRect& l_rect) const;
    void            ensure_background_cache(const wxSize& client_size, const LayoutRects& rects);
    void            draw_fallback_dc(wxDC& dc, const LayoutRects& rects);
    void            on_paint(wxPaintEvent& evt);
    void            on_size(wxSizeEvent& evt);
    void            on_motion(wxMouseEvent& evt);
    void            on_leave(wxMouseEvent& evt);

    MixedColorGamutReport             m_report;
    wxBitmap                          m_bg_cache;
    wxSize                            m_bg_cache_size;
    wxColour                          m_bg_cache_surface;
    std::vector<MarkerHit>            m_marker_hits;
    unsigned int                      m_highlighted_rank { 0 };
    std::function<void(unsigned int)> m_on_hover_rank_changed;
};

// Dialog warning the user that one or more model colors exceed the mixable gamut
// of the fixed filaments, displaying the gamut diagram and Original -> Boundary swatches.
class MixedColorGamutWarningDialog : public DPIDialog
{
public:
    MixedColorGamutWarningDialog(wxWindow* parent, const MixedColorGamutReport& report);

    void on_dpi_changed(const wxRect& suggested_rect) override;

private:
    void build_ui();
    void set_highlighted_rank(unsigned int rank, bool from_chart);

    struct RowWidgets
    {
        unsigned int rank  = 0;
        wxPanel*     panel = nullptr;
    };

    MixedColorGamutReport      m_report;
    MixedColorGamutChartPanel* m_chart       = nullptr;
    wxScrolledWindow*          m_list_scroll = nullptr;
    Button*                    m_btn_ok      = nullptr;
    std::vector<RowWidgets>    m_rows;
    unsigned int               m_highlighted_rank { 0 };
};

}} // namespace Slic3r::GUI

#endif /* slic3r_GUI_MixedColorGamutWarningDialog_hpp_ */
