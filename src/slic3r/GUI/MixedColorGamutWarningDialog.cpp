#include "MixedColorGamutWarningDialog.hpp"

#include "I18N.hpp"
#include "MixedColorMatchHelpers.hpp"
#include "Widgets/Button.hpp"
#include "Widgets/Label.hpp"
#include "Widgets/StateColor.hpp"
#include "Widgets/StaticBox.hpp"
#include "libslic3r/MixedFilament.hpp"
#include "wxExtensions.hpp"

#include <wx/dcbuffer.h>
#include <wx/graphics.h>
#include <wx/image.h>
#include <wx/sizer.h>
#include <wx/statbmp.h>
#include <wx/wrapsizer.h>

#include <algorithm>
#include <cmath>
#include <sstream>

namespace Slic3r { namespace GUI {

namespace {

// CIE 1931 xy viewport framing the horseshoe snugly with minimal whitespace.
constexpr double kPlotXMin = -0.02;
constexpr double kPlotXMax = 0.76;
constexpr double kPlotYMin = -0.02;
constexpr double kPlotYMax = 0.86;

inline wxColour to_wx_color(const GamutRgb& rgb)
{
    return wxColour(rgb.r, rgb.g, rgb.b);
}

inline wxString format_hex_upper(const GamutRgb& rgb)
{
    return wxString::Format("#%02X%02X%02X", rgb.r, rgb.g, rgb.b);
}

inline wxColour blend_color_tint(const wxColour& a, const wxColour& b, double t)
{
    t = std::clamp(t, 0.0, 1.0);
    auto ch = [t](unsigned char c1, unsigned char c2) -> unsigned char {
        return static_cast<unsigned char>(std::clamp<long>(std::lround(c1 * (1.0 - t) + c2 * t), 0, 255));
    };
    return wxColour(ch(a.Red(), b.Red()), ch(a.Green(), b.Green()), ch(a.Blue(), b.Blue()));
}

inline bool is_dark_bg(const wxColour& c)
{
    return (0.299 * c.Red() + 0.587 * c.Green() + 0.114 * c.Blue()) < 128.0;
}

std::string format_recipe_text(const MixColorResult& color)
{
    if (color.is_pure)
        return "F" + std::to_string(color.recipe.component_a) + " 100%";

    std::ostringstream out;
    if (!color.recipe.gradient_component_ids.empty()) {
        const std::vector<unsigned int> ids =
            MixedFilamentManager::decode_gradient_component_ids(color.recipe.gradient_component_ids);
        const std::vector<int> weights = normalize_color_match_weights(
            decode_color_match_gradient_weights(color.recipe.gradient_component_weights, ids.size()),
            ids.size());
        for (size_t i = 0; i < ids.size() && i < weights.size(); ++i) {
            if (i > 0)
                out << " + ";
            out << "F" << ids[i] << " " << weights[i] << "%";
        }
    } else {
        const int b = std::clamp(color.recipe.mix_b_percent, 0, 100);
        out << "F" << color.recipe.component_a << " " << (100 - b) << "% + "
            << "F" << color.recipe.component_b << " " << b << "%";
    }
    return out.str();
}

wxString format_gamut_reason(const GamutColorEvaluation& eval)
{
    const bool chroma = eval.outside_chromaticity;
    const bool dark   = eval.too_dark;
    const bool bright = eval.too_bright;

    if (chroma && dark)
        return _L("Out of gamut & too dark");
    if (chroma && bright)
        return _L("Out of gamut & too bright");
    if (chroma)
        return _L("Out of gamut");
    if (dark)
        return _L("Too dark");
    if (bright)
        return _L("Too bright");
    return _L("Boundary limit");
}

wxString join_object_names(const std::vector<std::string>& names, size_t max_visible)
{
    if (names.empty())
        return {};
    const size_t limit = (max_visible == 0) ? names.size() : std::min(names.size(), max_visible);
    wxString     out;
    for (size_t i = 0; i < limit; ++i) {
        if (i > 0)
            out += ", ";
        out += wxString::FromUTF8(names[i].c_str());
    }
    if (names.size() > limit)
        out += " " + wxString::Format(_L("(+%zu more)"), names.size() - limit);
    return out;
}

wxString build_marker_tooltip(const GamutColorEvaluation& eval)
{
    wxString tip;
    if (eval.sample.assigned_filament_id > 0)
        tip = wxString::Format(_L("#%u  Filament %u  %s → %s"),
                               eval.warning_rank,
                               eval.sample.assigned_filament_id,
                               format_hex_upper(eval.sample.source_rgb),
                               format_hex_upper(eval.sample.matched_rgb));
    else
        tip = wxString::Format("#%u  %s → %s",
                               eval.warning_rank,
                               format_hex_upper(eval.sample.source_rgb),
                               format_hex_upper(eval.sample.matched_rgb));

    tip += "\n" + format_gamut_reason(eval);
    if (!eval.sample.object_names.empty())
        tip += "\n" + wxString::Format(_L("Objects: %s"), join_object_names(eval.sample.object_names, 4));
    return tip;
}

// Rounded solid swatch panel for Original and Closest Boundary colors.
class ColorSwatchBox : public wxPanel
{
public:
    ColorSwatchBox(wxWindow* parent, const wxColour& color, const wxSize& size)
        : wxPanel(parent, wxID_ANY, wxDefaultPosition, size, wxBORDER_NONE)
        , m_color(color)
    {
        SetMinSize(size);
        SetMaxSize(size);
        SetBackgroundStyle(wxBG_STYLE_PAINT);
        Bind(wxEVT_PAINT, [this](wxPaintEvent&) {
            wxAutoBufferedPaintDC dc(this);
            const wxSize          sz = GetClientSize();
            const wxColour        bg = GetParent() ? GetParent()->GetBackgroundColour() : StateColor::darkModeColorFor(wxColour("#FFFFFF"));
            dc.SetBrush(wxBrush(bg));
            dc.SetPen(*wxTRANSPARENT_PEN);
            dc.DrawRectangle(0, 0, sz.x, sz.y);

            const wxColour border = StateColor::darkModeColorFor(wxColour("#BDBDBD"));
            if (auto* gc = wxGraphicsContext::Create(dc)) {
                gc->SetBrush(wxBrush(m_color.IsOk() ? m_color : wxColour("#808080")));
                gc->SetPen(wxPen(border, 1));
                gc->DrawRoundedRectangle(0.5, 0.5, std::max(1, sz.x - 1), std::max(1, sz.y - 1), FromDIP(4));
                delete gc;
            } else {
                dc.SetBrush(wxBrush(m_color.IsOk() ? m_color : wxColour("#808080")));
                dc.SetPen(wxPen(border, 1));
                dc.DrawRoundedRectangle(0, 0, sz.x, sz.y, FromDIP(4));
            }
        });
    }

private:
    wxColour m_color;
};

// Crisp vector arrow between original and mixed/boundary swatches.
class MappingArrowPanel : public wxPanel
{
public:
    MappingArrowPanel(wxWindow* parent, const wxSize& size)
        : wxPanel(parent, wxID_ANY, wxDefaultPosition, size, wxBORDER_NONE)
    {
        SetMinSize(size);
        SetMaxSize(size);
        SetBackgroundStyle(wxBG_STYLE_PAINT);
        Bind(wxEVT_PAINT, [this](wxPaintEvent&) {
            wxAutoBufferedPaintDC dc(this);
            const wxSize          sz = GetClientSize();
            const wxColour        bg = GetParent() ? GetParent()->GetBackgroundColour() : StateColor::darkModeColorFor(wxColour("#FFFFFF"));
            dc.SetBrush(wxBrush(bg));
            dc.SetPen(*wxTRANSPARENT_PEN);
            dc.DrawRectangle(0, 0, sz.x, sz.y);

            const wxColour fg = StateColor::darkModeColorFor(wxColour("#E53935"));
            const double   cy = sz.y * 0.5;
            const double   x0 = FromDIP(2);
            const double   x1 = std::max(x0 + 4.0, double(sz.x) - FromDIP(2));
            const double   hl = FromDIP(5);
            const double   hw = FromDIP(4);

            if (auto* gc = wxGraphicsContext::Create(dc)) {
                gc->SetPen(wxPen(fg, std::max(1.5, double(FromDIP(2)))));
                gc->StrokeLine(x0, cy, x1 - 1.0, cy);
                gc->StrokeLine(x1 - hl, cy - hw, x1, cy);
                gc->StrokeLine(x1 - hl, cy + hw, x1, cy);
                delete gc;
            } else {
                dc.SetPen(wxPen(fg, std::max(1, FromDIP(2))));
                dc.DrawLine(int(x0), int(cy), int(x1), int(cy));
                dc.DrawLine(int(x1 - hl), int(cy - hw), int(x1), int(cy));
                dc.DrawLine(int(x1 - hl), int(cy + hw), int(x1), int(cy));
            }
        });
    }
};

// Legend chip for the gamut chart footer.
wxWindow* make_legend_item(wxWindow* parent, const wxColour& bg, const wxString& label, int kind)
{
    auto* row = new wxPanel(parent, wxID_ANY);
    row->SetBackgroundColour(bg);
    auto* sizer = new wxBoxSizer(wxHORIZONTAL);

    auto* icon = new wxPanel(row, wxID_ANY, wxDefaultPosition, wxSize(parent->FromDIP(16), parent->FromDIP(12)), wxBORDER_NONE);
    icon->SetBackgroundColour(bg);
    icon->SetBackgroundStyle(wxBG_STYLE_PAINT);
    icon->Bind(wxEVT_PAINT, [icon, bg, kind](wxPaintEvent&) {
        wxAutoBufferedPaintDC dc(icon);
        const wxSize          sz = icon->GetClientSize();
        dc.SetBrush(wxBrush(bg));
        dc.SetPen(*wxTRANSPARENT_PEN);
        dc.DrawRectangle(0, 0, sz.x, sz.y);

        const int cy = sz.y / 2;
        if (kind == 0) {
            dc.SetPen(wxPen(wxColour("#004D40"), std::max(2, icon->FromDIP(3))));
            dc.DrawLine(1, cy, sz.x - 1, cy);
            dc.SetPen(wxPen(wxColour("#00BFA5"), std::max(1, icon->FromDIP(2))));
            dc.DrawLine(1, cy, sz.x - 1, cy);
        } else if (kind == 1) {
            const int s = std::min(sz.x - 4, sz.y - 2);
            dc.SetPen(wxPen(wxColour("#242424"), 1));
            dc.SetBrush(wxBrush(wxColour("#009688")));
            dc.DrawRectangle((sz.x - s) / 2, (sz.y - s) / 2, s, s);
        } else if (kind == 2) {
            const int r = std::max(3, (std::min(sz.x, sz.y) - 2) / 2);
            dc.SetPen(wxPen(wxColour("#E53935"), std::max(1, icon->FromDIP(2))));
            dc.SetBrush(wxBrush(wxColour("#FFFFFF")));
            dc.DrawCircle(sz.x / 2, cy, r);
        } else {
            dc.SetPen(wxPen(wxColour("#E53935"), 1, wxPENSTYLE_SHORT_DASH));
            dc.DrawLine(1, cy, sz.x - 4, cy);
            dc.SetPen(wxPen(wxColour("#242424"), 1));
            dc.SetBrush(wxBrush(wxColour("#607D8B")));
            dc.DrawCircle(sz.x - 4, cy, std::max(2, icon->FromDIP(2)));
        }
    });

    sizer->Add(icon, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, parent->FromDIP(4));
    auto* text = new wxStaticText(row, wxID_ANY, label);
    text->SetFont(Label::Body_12);
    text->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#616161")));
    text->SetBackgroundColour(bg);
    sizer->Add(text, 0, wxALIGN_CENTER_VERTICAL);
    row->SetSizer(sizer);
    return row;
}

void bind_recursive_mouse_events(wxWindow* root,
                                 std::function<void()> on_enter,
                                 std::function<void()> on_leave,
                                 std::function<void()> on_click)
{
    if (!root)
        return;
    root->Bind(wxEVT_ENTER_WINDOW, [on_enter](wxMouseEvent& e) { on_enter(); e.Skip(); });
    root->Bind(wxEVT_LEAVE_WINDOW, [on_leave](wxMouseEvent& e) { on_leave(); e.Skip(); });
    root->Bind(wxEVT_LEFT_DOWN,    [on_click](wxMouseEvent& e) { on_click(); e.Skip(); });
    for (wxWindow* child : root->GetChildren())
        bind_recursive_mouse_events(child, on_enter, on_leave, on_click);
}

} // namespace

// ---------------------------------------------------------------------------
// Conversion helper
// ---------------------------------------------------------------------------

MixedColorGamutReport build_gamut_report_from_match(
    const MixMatchResult&                                   match_result,
    const std::unordered_map<unsigned int, unsigned int>&   color_index_to_filament_id,
    const std::map<unsigned int, std::vector<std::string>>& objects_per_source_extruder,
    double                                                  delta_e_threshold)
{
    std::vector<GamutBaseFilament> bases;
    bases.reserve(match_result.bases.size());
    for (const MixBaseFilament& b : match_result.bases) {
        wxColour parsed;
        if (!try_parse_color_match_hex(wxString::FromUTF8(b.hex.c_str()), parsed))
            continue;
        GamutBaseFilament gb;
        gb.filament_id = b.filament_id;
        gb.rgb         = GamutRgb{ parsed.Red(), parsed.Green(), parsed.Blue() };
        gb.hex         = normalize_color_match_hex(parsed.GetAsString(wxC2S_HTML_SYNTAX)).ToStdString();
        gb.compat_key  = b.material_family + "|" +
                        std::to_string(b.nozzle_diameter > 0.0 ? std::llround(b.nozzle_diameter * 1000.0) : 0LL);
        bases.push_back(std::move(gb));
    }

    std::vector<GamutModelColorSample> samples;
    samples.reserve(match_result.colors.size());
    for (const MixColorResult& c : match_result.colors) {
        if (!c.sample.color.IsOk() || !c.matched_color.IsOk())
            continue;
        GamutModelColorSample s;
        s.color_index    = c.sample.color_index;
        s.source_rgb     = GamutRgb{ c.sample.color.Red(), c.sample.color.Green(), c.sample.color.Blue() };
        s.source_hex     = normalize_color_match_hex(c.sample.color.GetAsString(wxC2S_HTML_SYNTAX)).ToStdString();
        s.matched_rgb    = GamutRgb{ c.matched_color.Red(), c.matched_color.Green(), c.matched_color.Blue() };
        s.matched_hex    = normalize_color_match_hex(c.matched_color.GetAsString(wxC2S_HTML_SYNTAX)).ToStdString();
        s.delta_e        = c.delta_e;
        s.area           = c.sample.area;
        s.recipe_summary = format_recipe_text(c);
        s.is_pure        = c.is_pure;

        auto fid_it = color_index_to_filament_id.find(c.sample.color_index);
        if (fid_it != color_index_to_filament_id.end())
            s.assigned_filament_id = fid_it->second;
        else if (c.is_pure)
            s.assigned_filament_id = c.recipe.component_a;

        for (unsigned int src_eid : c.sample.extruder_ids) {
            auto obj_it = objects_per_source_extruder.find(src_eid);
            if (obj_it == objects_per_source_extruder.end())
                continue;
            for (const std::string& obj_name : obj_it->second) {
                if (std::find(s.object_names.begin(), s.object_names.end(), obj_name) == s.object_names.end())
                    s.object_names.push_back(obj_name);
            }
        }

        samples.push_back(std::move(s));
    }

    return analyze_mixed_color_gamut(bases, samples, delta_e_threshold);
}

// ---------------------------------------------------------------------------
// MixedColorGamutChartPanel
// ---------------------------------------------------------------------------

MixedColorGamutChartPanel::MixedColorGamutChartPanel(wxWindow*                    parent,
                                                     const MixedColorGamutReport& report,
                                                     const wxSize&                min_size)
    : wxPanel(parent, wxID_ANY, wxDefaultPosition, min_size, wxBORDER_NONE)
    , m_report(report)
{
    SetBackgroundStyle(wxBG_STYLE_PAINT);
    SetBackgroundColour(StateColor::darkModeColorFor(wxColour("#FFFFFF")));
    if (min_size != wxDefaultSize)
        SetMinSize(min_size);

    Bind(wxEVT_PAINT,        &MixedColorGamutChartPanel::on_paint, this);
    Bind(wxEVT_SIZE,         &MixedColorGamutChartPanel::on_size, this);
    Bind(wxEVT_MOTION,       &MixedColorGamutChartPanel::on_motion, this);
    Bind(wxEVT_LEAVE_WINDOW, &MixedColorGamutChartPanel::on_leave, this);
}

void MixedColorGamutChartPanel::set_report(const MixedColorGamutReport& report)
{
    m_report           = report;
    m_highlighted_rank = 0;
    m_bg_cache         = wxBitmap();
    Refresh();
}

void MixedColorGamutChartPanel::set_highlighted_rank(unsigned int rank)
{
    if (m_highlighted_rank == rank)
        return;
    m_highlighted_rank = rank;
    Refresh();
}

void MixedColorGamutChartPanel::set_on_hover_rank_changed(std::function<void(unsigned int)> cb)
{
    m_on_hover_rank_changed = std::move(cb);
}

MixedColorGamutChartPanel::LayoutRects MixedColorGamutChartPanel::compute_layout(const wxSize& client_size) const
{
    LayoutRects rects;
    const int   pad     = FromDIP(14);
    const int   avail_w = std::max(80, client_size.GetWidth() - pad * 2);
    const int   avail_h = std::max(80, client_size.GetHeight() - pad * 2);

    const double aspect = (kPlotXMax - kPlotXMin) / (kPlotYMax - kPlotYMin);
    int          plot_w = avail_w;
    int          plot_h = static_cast<int>(std::lround(plot_w / aspect));
    if (plot_h > avail_h) {
        plot_h = avail_h;
        plot_w = static_cast<int>(std::lround(plot_h * aspect));
    }

    const int plot_x = pad + (avail_w - plot_w) / 2;
    const int plot_y = pad + (avail_h - plot_h) / 2;
    rects.plot_rect  = wxRect(plot_x, plot_y, std::max(1, plot_w), std::max(1, plot_h));
    return rects;
}

wxPoint2DDouble MixedColorGamutChartPanel::xy_to_screen(const CieXY& xy, const wxRect& plot_rect) const
{
    const double nx = (xy.x - kPlotXMin) / (kPlotXMax - kPlotXMin);
    const double ny = (xy.y - kPlotYMin) / (kPlotYMax - kPlotYMin);
    const double sx = plot_rect.GetLeft() + nx * plot_rect.GetWidth();
    const double sy = plot_rect.GetBottom() - ny * plot_rect.GetHeight();
    return wxPoint2DDouble(sx, sy);
}

void MixedColorGamutChartPanel::ensure_background_cache(const wxSize& client_size, const LayoutRects& rects)
{
    const wxColour surface = StateColor::darkModeColorFor(wxColour("#FFFFFF"));
    if (m_bg_cache.IsOk() && m_bg_cache_size == client_size && m_bg_cache_surface == surface)
        return;

    const int      pw   = std::max(1, rects.plot_rect.GetWidth());
    const int      ph   = std::max(1, rects.plot_rect.GetHeight());
    wxImage        img(pw, ph);
    unsigned char* data = img.GetData();

    const std::vector<CieXY>& locus = cie1931_spectral_locus();
    const bool                dark  = is_dark_bg(surface);

    std::vector<const GamutRegion*> poly_regions;
    for (const GamutRegion& r : m_report.regions) {
        if (r.is_polygon && r.boundary_xy.size() >= 3)
            poly_regions.push_back(&r);
    }

    for (int py = 0; py < ph; ++py) {
        const double cie_y = kPlotYMax - (double(py) + 0.5) / double(ph) * (kPlotYMax - kPlotYMin);
        for (int px = 0; px < pw; ++px) {
            const double cie_x = kPlotXMin + (double(px) + 0.5) / double(pw) * (kPlotXMax - kPlotXMin);
            const size_t idx   = (size_t(py) * size_t(pw) + size_t(px)) * 3;
            const CieXY  pt{ cie_x, cie_y };

            if (!point_in_polygon(pt, locus)) {
                data[idx]     = surface.Red();
                data[idx + 1] = surface.Green();
                data[idx + 2] = surface.Blue();
                continue;
            }

            const GamutRgb disp     = cie_xy_to_display_rgb(cie_x, cie_y);
            bool           in_gamut = false;
            if (!poly_regions.empty()) {
                for (const GamutRegion* r : poly_regions) {
                    if (point_in_polygon(pt, r->boundary_xy)) {
                        in_gamut = true;
                        break;
                    }
                }
            }

            if (in_gamut) {
                data[idx]     = disp.r;
                data[idx + 1] = disp.g;
                data[idx + 2] = disp.b;
            } else {
                const double   dim_t  = poly_regions.empty() ? 0.35 : (dark ? 0.68 : 0.62);
                const wxColour washed = blend_color_tint(to_wx_color(disp), surface, dim_t);
                data[idx]             = washed.Red();
                data[idx + 1]         = washed.Green();
                data[idx + 2]         = washed.Blue();
            }
        }
    }

    m_bg_cache         = wxBitmap(img);
    m_bg_cache_size    = client_size;
    m_bg_cache_surface = surface;
}

void MixedColorGamutChartPanel::draw_fallback_dc(wxDC& dc, const LayoutRects& rects)
{
    const wxColour text_fg = StateColor::darkModeColorFor(wxColour("#9E9E9E"));
    dc.DrawBitmap(m_bg_cache, rects.plot_rect.GetTopLeft(), false);

    // Subtle horseshoe outline
    const auto& locus = cie1931_spectral_locus();
    if (locus.size() >= 3) {
        std::vector<wxPoint> pts;
        pts.reserve(locus.size());
        for (const CieXY& xy : locus) {
            const wxPoint2DDouble p = xy_to_screen(xy, rects.plot_rect);
            pts.emplace_back(std::lround(p.m_x), std::lround(p.m_y));
        }
        dc.SetBrush(*wxTRANSPARENT_BRUSH);
        dc.SetPen(wxPen(text_fg, 1));
        dc.DrawPolygon(int(pts.size()), pts.data());
    }

    // Mixable gamut boundary
    for (const GamutRegion& region : m_report.regions) {
        if (region.is_polygon && region.boundary_xy.size() >= 3) {
            std::vector<wxPoint> pts;
            pts.reserve(region.boundary_xy.size());
            for (const CieXY& xy : region.boundary_xy) {
                const wxPoint2DDouble p = xy_to_screen(xy, rects.plot_rect);
                pts.emplace_back(std::lround(p.m_x), std::lround(p.m_y));
            }
            dc.SetBrush(*wxTRANSPARENT_BRUSH);
            dc.SetPen(wxPen(wxColour("#004D40"), 4));
            dc.DrawPolygon(int(pts.size()), pts.data());
            dc.SetPen(wxPen(wxColour("#00BFA5"), 2));
            dc.DrawPolygon(int(pts.size()), pts.data());
        } else if (region.curve_xy.size() >= 2) {
            std::vector<wxPoint> pts;
            pts.reserve(region.curve_xy.size());
            for (const CieXY& xy : region.curve_xy) {
                const wxPoint2DDouble p = xy_to_screen(xy, rects.plot_rect);
                pts.emplace_back(std::lround(p.m_x), std::lround(p.m_y));
            }
            dc.SetPen(wxPen(wxColour("#004D40"), 4));
            dc.DrawLines(int(pts.size()), pts.data());
            dc.SetPen(wxPen(wxColour("#00BFA5"), 2));
            dc.DrawLines(int(pts.size()), pts.data());
        }
    }

    // Out-of-gamut markers
    m_marker_hits.clear();
    for (const GamutColorEvaluation& eval : m_report.colors) {
        const wxPoint2DDouble sp = xy_to_screen(eval.source_xy, rects.plot_rect);
        const wxPoint2DDouble mp = xy_to_screen(eval.matched_xy, rects.plot_rect);
        if (!eval.out_of_gamut) {
            dc.SetPen(wxPen(wxColour("#FFFFFF"), 1));
            dc.SetBrush(wxBrush(to_wx_color(eval.sample.source_rgb)));
            dc.DrawCircle(std::lround(sp.m_x), std::lround(sp.m_y), FromDIP(4));
            continue;
        }
        dc.SetPen(wxPen(wxColour("#E53935"), 1, wxPENSTYLE_SHORT_DASH));
        dc.DrawLine(std::lround(sp.m_x), std::lround(sp.m_y), std::lround(mp.m_x), std::lround(mp.m_y));
        dc.SetPen(wxPen(wxColour("#242424"), 1));
        dc.SetBrush(wxBrush(to_wx_color(eval.sample.matched_rgb)));
        dc.DrawCircle(std::lround(mp.m_x), std::lround(mp.m_y), FromDIP(4));
        dc.SetPen(wxPen(wxColour("#E53935"), 2));
        dc.SetBrush(wxBrush(to_wx_color(eval.sample.source_rgb)));
        dc.DrawCircle(std::lround(sp.m_x), std::lround(sp.m_y), FromDIP(7));
        m_marker_hits.push_back(MarkerHit{ eval.warning_rank, sp.m_x, sp.m_y, build_marker_tooltip(eval) });
    }
}

void MixedColorGamutChartPanel::on_paint(wxPaintEvent&)
{
    wxAutoBufferedPaintDC dc(this);
    const wxSize          sz      = GetClientSize();
    const wxColour        surface = StateColor::darkModeColorFor(wxColour("#FFFFFF"));
    const bool            dark    = is_dark_bg(surface);

    dc.SetBrush(wxBrush(surface));
    dc.SetPen(*wxTRANSPARENT_PEN);
    dc.DrawRectangle(0, 0, sz.x, sz.y);

    if (sz.x < 40 || sz.y < 40)
        return;

    const LayoutRects rects = compute_layout(sz);
    ensure_background_cache(sz, rects);

    wxGraphicsContext* gc = wxGraphicsContext::Create(dc);
    if (!gc) {
        draw_fallback_dc(dc, rects);
        return;
    }

    const wxColour text_color = StateColor::darkModeColorFor(wxColour("#424242"));
    const wxColour halo_dark  = wxColour(0, 77, 64);
    const wxColour gamut_line = wxColour(0, 191, 165);
    const wxColour warn_red   = wxColour(229, 57, 53);

    // 1. Cached CIE 1931 horseshoe background bitmap
    gc->DrawBitmap(m_bg_cache, rects.plot_rect.GetLeft(), rects.plot_rect.GetTop(),
                   rects.plot_rect.GetWidth(), rects.plot_rect.GetHeight());

    // 2. Subtle horseshoe outline (no technical axes, ticks, or sRGB triangle)
    const std::vector<CieXY>& locus = cie1931_spectral_locus();
    if (locus.size() >= 3) {
        wxGraphicsPath        path = gc->CreatePath();
        const wxPoint2DDouble p0   = xy_to_screen(locus.front(), rects.plot_rect);
        path.MoveToPoint(p0.m_x, p0.m_y);
        for (size_t i = 1; i < locus.size(); ++i) {
            const wxPoint2DDouble p = xy_to_screen(locus[i], rects.plot_rect);
            path.AddLineToPoint(p.m_x, p.m_y);
        }
        path.CloseSubpath();
        gc->SetPen(wxPen(dark ? wxColour(110, 110, 118) : wxColour(200, 206, 212), 1.2));
        gc->StrokePath(path);
    }

    // 3. Mixable gamut boundary (double-stroked for crisp visibility on any hue)
    const double outer_w = std::max(3.0, double(FromDIP(4)));
    const double inner_w = std::max(1.6, double(FromDIP(2)));
    for (const GamutRegion& region : m_report.regions) {
        if (region.is_polygon && region.boundary_xy.size() >= 3) {
            wxGraphicsPath        path = gc->CreatePath();
            const wxPoint2DDouble p0   = xy_to_screen(region.boundary_xy.front(), rects.plot_rect);
            path.MoveToPoint(p0.m_x, p0.m_y);
            for (size_t i = 1; i < region.boundary_xy.size(); ++i) {
                const wxPoint2DDouble p = xy_to_screen(region.boundary_xy[i], rects.plot_rect);
                path.AddLineToPoint(p.m_x, p.m_y);
            }
            path.CloseSubpath();
            gc->SetPen(wxPen(halo_dark, outer_w));
            gc->StrokePath(path);
            gc->SetPen(wxPen(gamut_line, inner_w));
            gc->StrokePath(path);
        } else if (region.curve_xy.size() >= 2) {
            wxGraphicsPath        path = gc->CreatePath();
            const wxPoint2DDouble p0   = xy_to_screen(region.curve_xy.front(), rects.plot_rect);
            path.MoveToPoint(p0.m_x, p0.m_y);
            for (size_t i = 1; i < region.curve_xy.size(); ++i) {
                const wxPoint2DDouble p = xy_to_screen(region.curve_xy[i], rects.plot_rect);
                path.AddLineToPoint(p.m_x, p.m_y);
            }
            gc->SetPen(wxPen(halo_dark, outer_w));
            gc->StrokePath(path);
            gc->SetPen(wxPen(gamut_line, inner_w));
            gc->StrokePath(path);
        } else if (!region.boundary_xy.empty()) {
            const wxPoint2DDouble p = xy_to_screen(region.boundary_xy.front(), rects.plot_rect);
            const double          r = FromDIP(7);
            gc->SetBrush(*wxTRANSPARENT_BRUSH);
            gc->SetPen(wxPen(halo_dark, outer_w));
            gc->DrawEllipse(p.m_x - r, p.m_y - r, r * 2.0, r * 2.0);
            gc->SetPen(wxPen(gamut_line, inner_w));
            gc->DrawEllipse(p.m_x - r, p.m_y - r, r * 2.0, r * 2.0);
        }
    }

    // Compute centroid of base filaments for outward label offsets.
    CieXY centroid{ kCieD65X, kCieD65Y };
    if (!m_report.base_xy.empty()) {
        double sx = 0.0, sy = 0.0;
        for (const CieXY& xy : m_report.base_xy) {
            sx += xy.x;
            sy += xy.y;
        }
        centroid = CieXY{ sx / m_report.base_xy.size(), sy / m_report.base_xy.size() };
    }
    const wxPoint2DDouble centroid_pt = xy_to_screen(centroid, rects.plot_rect);

    // 4. Fixed filament markers (filled squares with dark+white border & F<id> label)
    const double base_s = FromDIP(9);
    for (size_t i = 0; i < m_report.bases.size() && i < m_report.base_xy.size(); ++i) {
        const GamutBaseFilament& base = m_report.bases[i];
        const wxPoint2DDouble    p    = xy_to_screen(m_report.base_xy[i], rects.plot_rect);

        gc->SetBrush(wxBrush(to_wx_color(base.rgb)));
        gc->SetPen(wxPen(wxColour("#FFFFFF"), 3.0));
        gc->DrawRectangle(p.m_x - base_s * 0.5, p.m_y - base_s * 0.5, base_s, base_s);
        gc->SetPen(wxPen(wxColour("#212121"), 1.2));
        gc->DrawRectangle(p.m_x - base_s * 0.5, p.m_y - base_s * 0.5, base_s, base_s);

        double       dx  = p.m_x - centroid_pt.m_x;
        double       dy  = p.m_y - centroid_pt.m_y;
        const double len = std::hypot(dx, dy);
        if (len > 1.0) {
            dx /= len;
            dy /= len;
        } else {
            dx = 0.7;
            dy = -0.7;
        }
        const wxString lbl = wxString::Format("F%u", base.filament_id);
        double         tw = 0.0, th = 0.0;
        gc->SetFont(Label::Body_12, text_color);
        gc->GetTextExtent(lbl, &tw, &th);
        const double lx = std::clamp(p.m_x + dx * FromDIP(14) - tw * 0.5,
                                     double(rects.plot_rect.GetLeft() + 2),
                                     double(rects.plot_rect.GetRight() - tw - 2));
        const double ly = std::clamp(p.m_y + dy * FromDIP(14) - th * 0.5,
                                     double(rects.plot_rect.GetTop() + 2),
                                     double(rects.plot_rect.GetBottom() - th - 2));
        gc->SetBrush(wxBrush(dark ? wxColour(34, 34, 38, 215) : wxColour(255, 255, 255, 220)));
        gc->SetPen(*wxTRANSPARENT_PEN);
        gc->DrawRoundedRectangle(lx - 2, ly - 1, tw + 4, th + 2, 2);
        gc->DrawText(lbl, lx, ly);
    }

    // 5. Model color markers (in-gamut first, then out-of-gamut, highlighted last on top)
    m_marker_hits.clear();

    const double ok_r = FromDIP(4);
    for (const GamutColorEvaluation& eval : m_report.colors) {
        if (eval.out_of_gamut)
            continue;
        const wxPoint2DDouble sp = xy_to_screen(eval.source_xy, rects.plot_rect);
        gc->SetBrush(wxBrush(to_wx_color(eval.sample.source_rgb)));
        gc->SetPen(wxPen(wxColour("#FFFFFF"), 1.5));
        gc->DrawEllipse(sp.m_x - ok_r, sp.m_y - ok_r, ok_r * 2.0, ok_r * 2.0);
        gc->SetPen(wxPen(wxColour("#37474F"), 1.0));
        gc->DrawEllipse(sp.m_x - ok_r, sp.m_y - ok_r, ok_r * 2.0, ok_r * 2.0);
    }

    auto draw_oog_marker = [&](const GamutColorEvaluation& eval, bool highlighted) {
        const wxPoint2DDouble sp = xy_to_screen(eval.source_xy, rects.plot_rect);
        const wxPoint2DDouble mp = xy_to_screen(eval.matched_xy, rects.plot_rect);

        const double dist_px = std::hypot(mp.m_x - sp.m_x, mp.m_y - sp.m_y);
        if (dist_px > 2.0) {
            gc->SetPen(wxPen(warn_red, highlighted ? 2.2 : 1.4, wxPENSTYLE_SHORT_DASH));
            gc->StrokeLine(sp.m_x, sp.m_y, mp.m_x, mp.m_y);

            if (dist_px > FromDIP(14)) {
                const double ux = (mp.m_x - sp.m_x) / dist_px;
                const double uy = (mp.m_y - sp.m_y) / dist_px;
                const double ax = mp.m_x - ux * FromDIP(5);
                const double ay = mp.m_y - uy * FromDIP(5);
                const double ah = FromDIP(4);
                gc->SetPen(wxPen(warn_red, highlighted ? 2.0 : 1.3));
                gc->StrokeLine(ax - ux * ah - uy * ah * 0.65, ay - uy * ah + ux * ah * 0.65, ax, ay);
                gc->StrokeLine(ax - ux * ah + uy * ah * 0.65, ay - uy * ah - ux * ah * 0.65, ax, ay);
            }
        }

        const double mr = highlighted ? FromDIP(5) : FromDIP(4);
        gc->SetBrush(wxBrush(to_wx_color(eval.sample.matched_rgb)));
        gc->SetPen(wxPen(wxColour("#FFFFFF"), 2.0));
        gc->DrawEllipse(mp.m_x - mr, mp.m_y - mr, mr * 2.0, mr * 2.0);
        gc->SetPen(wxPen(wxColour("#212121"), 1.0));
        gc->DrawEllipse(mp.m_x - mr, mp.m_y - mr, mr * 2.0, mr * 2.0);

        const double sr = highlighted ? FromDIP(9) : FromDIP(7);
        if (highlighted) {
            const double hr = sr + FromDIP(4);
            gc->SetBrush(*wxTRANSPARENT_BRUSH);
            gc->SetPen(wxPen(wxColour(229, 57, 53, 140), 2.5));
            gc->DrawEllipse(sp.m_x - hr, sp.m_y - hr, hr * 2.0, hr * 2.0);
        }
        gc->SetBrush(wxBrush(to_wx_color(eval.sample.source_rgb)));
        gc->SetPen(wxPen(warn_red, highlighted ? 3.2 : 2.5));
        gc->DrawEllipse(sp.m_x - sr, sp.m_y - sr, sr * 2.0, sr * 2.0);
        gc->SetPen(wxPen(wxColour("#FFFFFF"), 1.2));
        gc->DrawEllipse(sp.m_x - (sr - 1.5), sp.m_y - (sr - 1.5), (sr - 1.5) * 2.0, (sr - 1.5) * 2.0);

        const wxString rank_str = wxString::Format("%u", eval.warning_rank);
        const bool     src_dark = is_dark_bg(to_wx_color(eval.sample.source_rgb));
        gc->SetFont(Label::Body_12, src_dark ? wxColour("#FFFFFF") : wxColour("#1A1A1A"));
        double tw = 0.0, th = 0.0;
        gc->GetTextExtent(rank_str, &tw, &th);
        gc->DrawText(rank_str, sp.m_x - tw * 0.5, sp.m_y - th * 0.5);

        m_marker_hits.push_back(MarkerHit{ eval.warning_rank, sp.m_x, sp.m_y, build_marker_tooltip(eval) });
    };

    const GamutColorEvaluation* highlighted_eval = nullptr;
    for (const GamutColorEvaluation& eval : m_report.colors) {
        if (!eval.out_of_gamut)
            continue;
        if (eval.warning_rank == m_highlighted_rank) {
            highlighted_eval = &eval;
            continue;
        }
        draw_oog_marker(eval, false);
    }
    if (highlighted_eval)
        draw_oog_marker(*highlighted_eval, true);

    delete gc;
}

void MixedColorGamutChartPanel::on_size(wxSizeEvent& evt)
{
    m_bg_cache = wxBitmap();
    Refresh();
    evt.Skip();
}

void MixedColorGamutChartPanel::on_motion(wxMouseEvent& evt)
{
    const double mx         = evt.GetX();
    const double my         = evt.GetY();
    const double hit_radius = FromDIP(12);

    unsigned int best_rank = 0;
    double       best_dist = hit_radius;
    wxString     best_tip;
    for (const MarkerHit& hit : m_marker_hits) {
        const double d = std::hypot(mx - hit.px, my - hit.py);
        if (d <= best_dist) {
            best_dist = d;
            best_rank = hit.rank;
            best_tip  = hit.tooltip;
        }
    }

    if (best_rank != m_highlighted_rank) {
        m_highlighted_rank = best_rank;
        SetToolTip(best_tip);
        Refresh();
        if (m_on_hover_rank_changed)
            m_on_hover_rank_changed(best_rank);
    }
    evt.Skip();
}

void MixedColorGamutChartPanel::on_leave(wxMouseEvent& evt)
{
    if (m_highlighted_rank != 0) {
        m_highlighted_rank = 0;
        UnsetToolTip();
        Refresh();
        if (m_on_hover_rank_changed)
            m_on_hover_rank_changed(0);
    }
    evt.Skip();
}

// ---------------------------------------------------------------------------
// MixedColorGamutWarningDialog
// ---------------------------------------------------------------------------

MixedColorGamutWarningDialog::MixedColorGamutWarningDialog(wxWindow*                    parent,
                                                           const MixedColorGamutReport& report)
    : DPIDialog(parent, wxID_ANY, _L("Color Mixing Gamut Warning"),
                wxDefaultPosition, wxDefaultSize,
                wxDEFAULT_DIALOG_STYLE | wxRESIZE_BORDER | wxCLOSE_BOX)
    , m_report(report)
{
    SetBackgroundColour(StateColor::darkModeColorFor(wxColour("#F8F7F7")));
    build_ui();
    Fit();
    CenterOnParent();
}

void MixedColorGamutWarningDialog::on_dpi_changed(const wxRect&)
{
    Layout();
    Fit();
}

void MixedColorGamutWarningDialog::set_highlighted_rank(unsigned int rank, bool from_chart)
{
    if (m_highlighted_rank == rank)
        return;
    m_highlighted_rank = rank;

    if (!from_chart && m_chart)
        m_chart->set_highlighted_rank(rank);

    const wxColour normal_bg = StateColor::darkModeColorFor(wxColour("#FFFFFF"));
    const wxColour hover_bg  = StateColor::darkModeColorFor(wxColour("#FFF3EB"));
    for (const RowWidgets& rw : m_rows) {
        if (!rw.panel)
            continue;
        const wxColour target = (rank != 0 && rw.rank == rank) ? hover_bg : normal_bg;
        rw.panel->SetBackgroundColour(target);
        for (wxWindow* child : rw.panel->GetChildren()) {
            if (dynamic_cast<wxStaticText*>(child))
                child->SetBackgroundColour(target);
            else if (child->GetName() == "row_bg_sync")
                child->SetBackgroundColour(target);
        }
        rw.panel->Refresh();
    }
}

void MixedColorGamutWarningDialog::build_ui()
{
    auto* root = new wxBoxSizer(wxVERTICAL);

    // 1. Friendly warning banner
    {
        auto* banner = new wxPanel(this, wxID_ANY, wxDefaultPosition, wxDefaultSize, wxBORDER_NONE);
        banner->SetBackgroundColour(StateColor::darkModeColorFor(wxColour("#FFF3EB")));
        auto* banner_sizer = new wxBoxSizer(wxVERTICAL);

        auto* msg_row = new wxBoxSizer(wxHORIZONTAL);
        ScalableBitmap warn_bmp(banner, "warning", 16);
        msg_row->Add(new wxStaticBitmap(banner, wxID_ANY, warn_bmp.bmp()), 0, wxALIGN_TOP | wxTOP, FromDIP(2));
        msg_row->AddSpacer(FromDIP(8));

        const wxString summary = wxString::Format(
            _L("%zu of %zu model color(s) exceed the mixable color gamut of your fixed filaments. They will be approximated with the closest boundary colors."),
            m_report.out_of_gamut_count, m_report.colors.size());
        auto* msg_label = new Label(banner, Label::Body_12, summary, LB_AUTO_WRAP);
        msg_label->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#C85A00")));
        msg_label->SetBackgroundColour(banner->GetBackgroundColour());
        msg_row->Add(msg_label, 1, wxEXPAND);
        banner_sizer->Add(msg_row, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(14));

        if (!m_report.bases.empty()) {
            auto* chips_sizer = new wxWrapSizer(wxHORIZONTAL);
            auto* prefix      = new wxStaticText(banner, wxID_ANY, _L("Fixed filaments:"));
            prefix->SetFont(Label::Body_12);
            prefix->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#6D4C41")));
            prefix->SetBackgroundColour(banner->GetBackgroundColour());
            chips_sizer->Add(prefix, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(8));

            for (const GamutBaseFilament& base : m_report.bases) {
                auto* chip = new wxPanel(banner, wxID_ANY);
                chip->SetBackgroundColour(banner->GetBackgroundColour());
                auto* cs = new wxBoxSizer(wxHORIZONTAL);
                cs->Add(new ColorSwatchBox(chip, to_wx_color(base.rgb), wxSize(FromDIP(14), FromDIP(14))),
                        0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(4));
                auto* clbl = new wxStaticText(chip, wxID_ANY,
                    wxString::Format("F%u %s", base.filament_id, format_hex_upper(base.rgb)));
                clbl->SetFont(Label::Body_12);
                clbl->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#3E2723")));
                clbl->SetBackgroundColour(banner->GetBackgroundColour());
                cs->Add(clbl, 0, wxALIGN_CENTER_VERTICAL);
                chip->SetSizer(cs);
                chips_sizer->Add(chip, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT | wxBOTTOM, FromDIP(10));
            }
            banner_sizer->Add(chips_sizer, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(10));
        }
        banner_sizer->AddSpacer(FromDIP(4));
        banner->SetSizer(banner_sizer);
        root->Add(banner, 0, wxEXPAND);
    }

    const wxColour card_bg = StateColor::darkModeColorFor(wxColour("#FFFFFF"));

    // 2. Simplified gamut diagram card
    {
        auto* card = new StaticBox(this, wxID_ANY, wxDefaultPosition, wxDefaultSize, wxBORDER_NONE);
        card->SetCornerRadius(FromDIP(4));
        card->SetBackgroundColor(StateColor(std::pair(card_bg, int(StateColor::Normal))));
        card->SetBorderWidth(FromDIP(1));
        card->SetBorderColorNormal(StateColor::darkModeColorFor(wxColour("#E8E8E8")));
        auto* card_sizer = new wxBoxSizer(wxVERTICAL);

        auto* title = new wxStaticText(card, wxID_ANY, _L("Mixable Color Gamut"));
        title->SetFont(Label::Head_14);
        title->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#242424")));
        title->SetBackgroundColour(card_bg);
        card_sizer->Add(title, 0, wxLEFT | wxRIGHT | wxTOP, FromDIP(14));

        m_chart = new MixedColorGamutChartPanel(card, m_report, wxSize(FromDIP(480), FromDIP(300)));
        m_chart->set_on_hover_rank_changed([this](unsigned int rank) {
            set_highlighted_rank(rank, true);
        });
        card_sizer->Add(m_chart, 1, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(8));

        auto* legend = new wxWrapSizer(wxHORIZONTAL);
        legend->Add(make_legend_item(card, card_bg, _L("Mixable gamut boundary"), 0),        0, wxRIGHT | wxBOTTOM, FromDIP(12));
        legend->Add(make_legend_item(card, card_bg, _L("Fixed filament"), 1),                0, wxRIGHT | wxBOTTOM, FromDIP(12));
        legend->Add(make_legend_item(card, card_bg, _L("Original color (out of gamut)"), 2), 0, wxRIGHT | wxBOTTOM, FromDIP(12));
        legend->Add(make_legend_item(card, card_bg, _L("Closest boundary shift"), 3),        0, wxRIGHT | wxBOTTOM, FromDIP(12));
        card_sizer->Add(legend, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP | wxBOTTOM, FromDIP(8));

        card->SetSizer(card_sizer);
        root->Add(card, 1, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(14));
    }

    // 3. Out-of-gamut color comparison list card (with filament number and object names)
    {
        auto* card = new StaticBox(this, wxID_ANY, wxDefaultPosition, wxDefaultSize, wxBORDER_NONE);
        card->SetCornerRadius(FromDIP(4));
        card->SetBackgroundColor(StateColor(std::pair(card_bg, int(StateColor::Normal))));
        card->SetBorderWidth(FromDIP(1));
        card->SetBorderColorNormal(StateColor::darkModeColorFor(wxColour("#E8E8E8")));
        auto* card_sizer = new wxBoxSizer(wxVERTICAL);

        auto* title = new wxStaticText(card, wxID_ANY, _L("Out-of-Gamut Colors (Original → Closest Boundary Color)"));
        title->SetFont(Label::Head_14);
        title->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#242424")));
        title->SetBackgroundColour(card_bg);
        card_sizer->Add(title, 0, wxLEFT | wxRIGHT | wxTOP, FromDIP(14));

        std::vector<const GamutColorEvaluation*> oog;
        oog.reserve(m_report.out_of_gamut_count);
        for (const GamutColorEvaluation& eval : m_report.colors) {
            if (eval.out_of_gamut)
                oog.push_back(&eval);
        }
        std::sort(oog.begin(), oog.end(), [](const GamutColorEvaluation* a, const GamutColorEvaluation* b) {
            return a->warning_rank < b->warning_rank;
        });

        m_list_scroll = new wxScrolledWindow(card, wxID_ANY, wxDefaultPosition,
                                             wxSize(-1, FromDIP(std::min<int>(230, std::max<int>(72, int(oog.size()) * 64)))),
                                             wxVSCROLL | wxBORDER_NONE);
        m_list_scroll->SetBackgroundColour(card_bg);
        m_list_scroll->SetScrollRate(0, FromDIP(10));
        auto* list_sizer = new wxBoxSizer(wxVERTICAL);

        for (size_t idx = 0; idx < oog.size(); ++idx) {
            const GamutColorEvaluation& eval = *oog[idx];
            const unsigned int          rank = eval.warning_rank;

            if (idx > 0) {
                auto* divider = new wxPanel(m_list_scroll, wxID_ANY, wxDefaultPosition, wxSize(-1, 1));
                divider->SetBackgroundColour(StateColor::darkModeColorFor(wxColour("#F0F0F0")));
                list_sizer->Add(divider, 0, wxEXPAND | wxLEFT | wxRIGHT, FromDIP(8));
            }

            auto* row = new wxPanel(m_list_scroll, wxID_ANY);
            row->SetBackgroundColour(card_bg);
            auto* rs = new wxBoxSizer(wxHORIZONTAL);

            auto* rank_pill = new wxStaticText(row, wxID_ANY, wxString::Format("#%u", rank),
                                               wxDefaultPosition, wxSize(FromDIP(28), -1), wxALIGN_CENTER_HORIZONTAL);
            rank_pill->SetFont(Label::Body_12);
            rank_pill->SetForegroundColour(wxColour("#E53935"));
            rank_pill->SetBackgroundColour(card_bg);
            rs->Add(rank_pill, 0, wxALIGN_CENTER_VERTICAL | wxLEFT | wxRIGHT, FromDIP(4));

            auto* orig_col    = new wxBoxSizer(wxVERTICAL);
            auto* orig_swatch = new ColorSwatchBox(row, to_wx_color(eval.sample.source_rgb), wxSize(FromDIP(42), FromDIP(22)));
            orig_col->Add(orig_swatch, 0, wxALIGN_CENTER_HORIZONTAL | wxBOTTOM, FromDIP(2));
            auto* orig_hex = new wxStaticText(row, wxID_ANY, format_hex_upper(eval.sample.source_rgb));
            orig_hex->SetFont(Label::Body_12);
            orig_hex->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#424242")));
            orig_hex->SetBackgroundColour(card_bg);
            orig_col->Add(orig_hex, 0, wxALIGN_CENTER_HORIZONTAL);
            rs->Add(orig_col, 0, wxALIGN_CENTER_VERTICAL | wxTOP | wxBOTTOM, FromDIP(6));

            rs->Add(new MappingArrowPanel(row, wxSize(FromDIP(26), FromDIP(22))),
                    0, wxALIGN_CENTER_VERTICAL | wxLEFT | wxRIGHT, FromDIP(6));

            auto* mix_col    = new wxBoxSizer(wxVERTICAL);
            auto* mix_swatch = new ColorSwatchBox(row, to_wx_color(eval.sample.matched_rgb), wxSize(FromDIP(42), FromDIP(22)));
            mix_col->Add(mix_swatch, 0, wxALIGN_CENTER_HORIZONTAL | wxBOTTOM, FromDIP(2));
            auto* mix_hex = new wxStaticText(row, wxID_ANY, format_hex_upper(eval.sample.matched_rgb));
            mix_hex->SetFont(Label::Body_12);
            mix_hex->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#424242")));
            mix_hex->SetBackgroundColour(card_bg);
            mix_col->Add(mix_hex, 0, wxALIGN_CENTER_HORIZONTAL);
            rs->Add(mix_col, 0, wxALIGN_CENTER_VERTICAL | wxTOP | wxBOTTOM | wxRIGHT, FromDIP(12));

            // Right info column: Filament # + reason + mix formula, and Objects row below
            auto* info_col = new wxBoxSizer(wxVERTICAL);
            auto* top_line = new wxBoxSizer(wxHORIZONTAL);

            if (eval.sample.assigned_filament_id > 0) {
                auto* fid_lbl = new wxStaticText(row, wxID_ANY,
                    wxString::Format(_L("Filament %u"), eval.sample.assigned_filament_id));
                wxFont fid_font = Label::Body_12;
                fid_font.MakeBold();
                fid_lbl->SetFont(fid_font);
                fid_lbl->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#00796B")));
                fid_lbl->SetBackgroundColour(card_bg);
                top_line->Add(fid_lbl, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(8));
            }

            const wxColour reason_color = (eval.sample.delta_e >= 12.0) ? wxColour("#D32F2F") : wxColour("#E65100");
            auto*          reason_lbl   = new wxStaticText(row, wxID_ANY, format_gamut_reason(eval));
            reason_lbl->SetFont(Label::Body_12);
            reason_lbl->SetForegroundColour(reason_color);
            reason_lbl->SetBackgroundColour(card_bg);
            top_line->Add(reason_lbl, 0, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(8));

            if (!eval.sample.recipe_summary.empty()) {
                auto* recipe_lbl = new wxStaticText(row, wxID_ANY,
                    wxString::FromUTF8(eval.sample.recipe_summary.c_str()));
                recipe_lbl->SetFont(Label::Body_12);
                recipe_lbl->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#757575")));
                recipe_lbl->SetBackgroundColour(card_bg);
                top_line->Add(recipe_lbl, 1, wxALIGN_CENTER_VERTICAL);
            }
            info_col->Add(top_line, 0, wxEXPAND | wxBOTTOM, FromDIP(3));

            if (!eval.sample.object_names.empty()) {
                const wxString short_objs = wxString::Format(_L("Objects: %s"), join_object_names(eval.sample.object_names, 4));
                const wxString full_objs  = join_object_names(eval.sample.object_names, 0);
                auto*          obj_lbl    = new wxStaticText(row, wxID_ANY, short_objs,
                                                             wxDefaultPosition, wxDefaultSize, wxST_ELLIPSIZE_END);
                obj_lbl->SetFont(Label::Body_12);
                obj_lbl->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#616161")));
                obj_lbl->SetBackgroundColour(card_bg);
                obj_lbl->SetToolTip(full_objs);
                info_col->Add(obj_lbl, 0, wxEXPAND);
            }

            rs->Add(info_col, 1, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(8));
            row->SetSizer(rs);
            list_sizer->Add(row, 0, wxEXPAND | wxLEFT | wxRIGHT, FromDIP(4));

            bind_recursive_mouse_events(
                row,
                [this, rank]() { set_highlighted_rank(rank, false); },
                [this, rank]() {
                    if (m_highlighted_rank == rank)
                        set_highlighted_rank(0, false);
                },
                [this, rank]() { set_highlighted_rank(rank, false); });
            m_rows.push_back(RowWidgets{ rank, row });
        }

        m_list_scroll->SetSizer(list_sizer);
        m_list_scroll->FitInside();
        card_sizer->Add(m_list_scroll, 1, wxEXPAND | wxLEFT | wxRIGHT | wxTOP | wxBOTTOM, FromDIP(10));

        card->SetSizer(card_sizer);
        root->Add(card, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP, FromDIP(14));
    }

    // 4. Footer bar
    {
        auto* footer = new wxPanel(this, wxID_ANY, wxDefaultPosition, wxDefaultSize, wxBORDER_NONE);
        footer->SetBackgroundColour(StateColor::darkModeColorFor(wxColour("#FFFFFF")));
        auto* f_outer = new wxBoxSizer(wxVERTICAL);

        auto* top_line = new wxPanel(footer, wxID_ANY, wxDefaultPosition, wxSize(-1, 1));
        top_line->SetBackgroundColour(StateColor::darkModeColorFor(wxColour("#E8E8E8")));
        f_outer->Add(top_line, 0, wxEXPAND);

        auto* f_row = new wxBoxSizer(wxHORIZONTAL);
        auto* tip   = new Label(footer, Label::Body_12,
                                _L("Tip: Swap or add filaments closer to the out-of-gamut hues for better color accuracy."),
                                LB_AUTO_WRAP);
        tip->SetForegroundColour(StateColor::darkModeColorFor(wxColour("#757575")));
        tip->SetBackgroundColour(footer->GetBackgroundColour());
        f_row->Add(tip, 1, wxALIGN_CENTER_VERTICAL | wxRIGHT, FromDIP(12));

        m_btn_ok = new Button(footer, _L("OK"));
        m_btn_ok->SetMinSize(wxSize(FromDIP(92), FromDIP(32)));
        m_btn_ok->SetCornerRadius(FromDIP(4));
        m_btn_ok->SetBorderWidth(0);
        m_btn_ok->SetBackgroundColor(StateColor(
            std::pair(wxColour("#019687"), int(StateColor::Normal))));
        m_btn_ok->SetTextColor(StateColor(
            std::pair(wxColour("#FFFFFF"), int(StateColor::Normal))));
        m_btn_ok->Bind(wxEVT_BUTTON, [this](wxCommandEvent&) { EndModal(wxID_OK); });
        f_row->Add(m_btn_ok, 0, wxALIGN_CENTER_VERTICAL);

        f_outer->Add(f_row, 0, wxEXPAND | wxLEFT | wxRIGHT | wxTOP | wxBOTTOM, FromDIP(12));
        footer->SetSizer(f_outer);
        root->Add(footer, 0, wxEXPAND | wxTOP, FromDIP(14));
    }

    SetSizer(root);
    SetMinSize(wxSize(FromDIP(560), FromDIP(580)));
}

}} // namespace Slic3r::GUI
