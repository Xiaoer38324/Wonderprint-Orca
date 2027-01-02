#pragma once
#ifndef slic3r_MixedColorGamut_hpp_
#define slic3r_MixedColorGamut_hpp_

#include <array>
#include <cstdint>
#include <string>
#include <vector>

namespace Slic3r {

constexpr double kDefaultOutOfGamutDeltaE = 5.0;
constexpr double kCieD65X                 = 0.31271;
constexpr double kCieD65Y                 = 0.32902;

struct CieXY
{
    double x = 0.0;
    double y = 0.0;
};

struct GamutRgb
{
    std::uint8_t r = 0;
    std::uint8_t g = 0;
    std::uint8_t b = 0;
};

struct GamutBaseFilament
{
    unsigned int filament_id = 0; // 1-based project filament id
    GamutRgb     rgb;
    std::string  hex;
    std::string  compat_key;      // empty = all bases share one compatible group
};

struct GamutRegion
{
    std::string               compat_key;
    std::vector<unsigned int> filament_ids;
    std::vector<CieXY>        boundary_xy; // CCW convex hull when is_polygon, or 1 point if degenerate
    std::vector<CieXY>        curve_xy;    // ordered mix path when 2 filaments (or collinear hull)
    bool                      is_polygon = false;
    double                    min_L      = 100.0;
    double                    max_L      = 0.0;
};

struct GamutModelColorSample
{
    unsigned int color_index = 0; // 1-based
    GamutRgb     source_rgb;
    std::string  source_hex;
    GamutRgb     matched_rgb;
    std::string  matched_hex;
    double       delta_e = 0.0;
    double       area    = 0.0;
    std::string              recipe_summary;
    bool                     is_pure              = false;
    unsigned int             assigned_filament_id = 0; // 1-based live project filament slot after matching (0 = unknown)
    std::vector<std::string> object_names;             // deduplicated object/part names using this color
};

struct GamutColorEvaluation
{
    GamutModelColorSample sample;
    CieXY                 source_xy;
    double                source_L = 0.0;
    CieXY                 matched_xy;
    double                matched_L            = 0.0;
    bool                  out_of_gamut         = false;
    bool                  outside_chromaticity = false;
    bool                  too_dark             = false;
    bool                  too_bright           = false;
    unsigned int          warning_rank         = 0; // 1-based rank for out-of-gamut colors, 0 otherwise
};

struct MixedColorGamutReport
{
    std::vector<GamutBaseFilament>    bases;
    std::vector<CieXY>                base_xy;
    std::vector<double>               base_L;
    std::vector<GamutRegion>          regions;
    double                            min_L             = 100.0;
    double                            max_L             = 0.0;
    double                            total_area        = 0.0;
    double                            delta_e_threshold = kDefaultOutOfGamutDeltaE;
    std::vector<GamutColorEvaluation> colors;
    size_t                            out_of_gamut_count = 0;

    bool has_out_of_gamut() const { return out_of_gamut_count > 0; }
};

CieXY                      srgb_to_cie_xy(GamutRgb rgb);
double                     srgb_to_cie_L(GamutRgb rgb);
GamutRgb                   cie_xy_to_display_rgb(double x, double y);
const std::vector<CieXY>&  cie1931_spectral_locus();
std::array<CieXY, 3>       srgb_gamut_triangle();
bool                       point_in_polygon(const CieXY& pt, const std::vector<CieXY>& poly);
double                     distance_to_gamut_region(const CieXY& pt, const GamutRegion& region);
std::vector<CieXY>         compute_convex_hull(std::vector<CieXY> pts);

MixedColorGamutReport analyze_mixed_color_gamut(const std::vector<GamutBaseFilament>&     bases,
                                                const std::vector<GamutModelColorSample>& samples,
                                                double                                    delta_e_threshold = kDefaultOutOfGamutDeltaE);

} // namespace Slic3r

#endif /* slic3r_MixedColorGamut_hpp_ */
