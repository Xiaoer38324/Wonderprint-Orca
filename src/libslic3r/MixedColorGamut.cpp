#include "MixedColorGamut.hpp"

#include "filament_mixer.h"
#include "prusa_fdm_mixer.hpp"

#include <algorithm>
#include <cmath>
#include <limits>
#include <numeric>
#include <unordered_map>

namespace Slic3r {

namespace {

constexpr double kPi = 3.14159265358979323846;

inline double srgb_byte_to_linear(std::uint8_t v)
{
    const double c = static_cast<double>(v) / 255.0;
    return (c <= 0.04045) ? (c / 12.92) : std::pow((c + 0.055) / 1.055, 2.4);
}

inline double linear_to_srgb_unit(double c)
{
    c = std::clamp(c, 0.0, 1.0);
    return (c <= 0.0031308) ? (12.92 * c) : (1.055 * std::pow(c, 1.0 / 2.4) - 0.055);
}

inline double cross_product(const CieXY& o, const CieXY& a, const CieXY& b)
{
    return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

inline double point_distance(const CieXY& a, const CieXY& b)
{
    return std::hypot(a.x - b.x, a.y - b.y);
}

double distance_to_segment(const CieXY& p, const CieXY& a, const CieXY& b)
{
    const double dx     = b.x - a.x;
    const double dy     = b.y - a.y;
    const double len_sq = dx * dx + dy * dy;
    if (len_sq <= 1e-15)
        return point_distance(p, a);
    const double t = std::clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / len_sq, 0.0, 1.0);
    return std::hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

double polygon_area(const std::vector<CieXY>& poly)
{
    if (poly.size() < 3)
        return 0.0;
    double area2 = 0.0;
    for (size_t i = 0; i < poly.size(); ++i) {
        const CieXY& a = poly[i];
        const CieXY& b = poly[(i + 1) % poly.size()];
        area2 += a.x * b.y - b.x * a.y;
    }
    return 0.5 * std::abs(area2);
}

GamutRgb mix_rgb_pair(const GamutRgb& a, const GamutRgb& b, double weight_b)
{
    const FilamentMixerComponent comps[2] = {
        { a.r, a.g, a.b, 1.0 - weight_b },
        { b.r, b.g, b.b, weight_b }
    };
    unsigned char r = 0, g = 0, bl = 0;
    if (!filament_mixer_mix_multi(comps, 2, &r, &g, &bl))
        return a;
    return GamutRgb{ r, g, bl };
}

GamutRgb mix_rgb_triple(const GamutRgb& a, double wa,
                        const GamutRgb& b, double wb,
                        const GamutRgb& c, double wc)
{
    const FilamentMixerComponent comps[3] = {
        { a.r, a.g, a.b, wa },
        { b.r, b.g, b.b, wb },
        { c.r, c.g, c.b, wc }
    };
    unsigned char r = 0, g = 0, bl = 0;
    if (!filament_mixer_mix_multi(comps, 3, &r, &g, &bl))
        return a;
    return GamutRgb{ r, g, bl };
}

} // namespace

CieXY srgb_to_cie_xy(GamutRgb rgb)
{
    const double r = srgb_byte_to_linear(rgb.r);
    const double g = srgb_byte_to_linear(rgb.g);
    const double b = srgb_byte_to_linear(rgb.b);

    const double X   = r * 0.4124564 + g * 0.3575761 + b * 0.1804375;
    const double Y   = r * 0.2126729 + g * 0.7151522 + b * 0.0721750;
    const double Z   = r * 0.0193339 + g * 0.1191920 + b * 0.9503041;
    const double sum = X + Y + Z;
    if (sum <= 1e-9 || !std::isfinite(sum))
        return CieXY{ kCieD65X, kCieD65Y };
    return CieXY{ X / sum, Y / sum };
}

double srgb_to_cie_L(GamutRgb rgb)
{
    const prusa_fdm_mixer::LAB lab = prusa_fdm_mixer::rgb_to_lab(prusa_fdm_mixer::RGB{ rgb.r, rgb.g, rgb.b });
    return lab.L;
}

GamutRgb cie_xy_to_display_rgb(double x, double y)
{
    if (!std::isfinite(x) || !std::isfinite(y) || y <= 1e-6)
        return GamutRgb{ 0, 0, 0 };

    const double Y = 1.0;
    const double X = x / y;
    const double Z = (1.0 - x - y) / y;

    double r =  3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z;
    double g = -0.9692660 * X + 1.8760108 * Y + 0.0415560 * Z;
    double b =  0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z;

    r = std::max(0.0, r);
    g = std::max(0.0, g);
    b = std::max(0.0, b);

    const double max_c = std::max({ r, g, b });
    if (max_c > 1e-9) {
        r /= max_c;
        g /= max_c;
        b /= max_c;
    }

    auto to_u8 = [](double linear_val) -> std::uint8_t {
        const long iv = std::lround(linear_to_srgb_unit(linear_val) * 255.0);
        return static_cast<std::uint8_t>(std::clamp<long>(iv, 0, 255));
    };
    return GamutRgb{ to_u8(r), to_u8(g), to_u8(b) };
}

const std::vector<CieXY>& cie1931_spectral_locus()
{
    // Standard CIE 1931 2-degree observer chromaticity coordinates, 380 nm to 700 nm (5 nm steps, 65 points).
    static const std::vector<CieXY> kLocus = {
        { 0.1741, 0.0050 }, { 0.1740, 0.0050 }, { 0.1738, 0.0049 }, { 0.1736, 0.0049 }, { 0.1733, 0.0048 },
        { 0.1730, 0.0048 }, { 0.1726, 0.0048 }, { 0.1721, 0.0048 }, { 0.1714, 0.0051 }, { 0.1703, 0.0058 },
        { 0.1689, 0.0069 }, { 0.1669, 0.0086 }, { 0.1644, 0.0109 }, { 0.1611, 0.0138 }, { 0.1566, 0.0177 },
        { 0.1510, 0.0227 }, { 0.1440, 0.0297 }, { 0.1355, 0.0399 }, { 0.1241, 0.0578 }, { 0.1096, 0.0868 },
        { 0.0913, 0.1327 }, { 0.0687, 0.2007 }, { 0.0454, 0.2950 }, { 0.0235, 0.4127 }, { 0.0082, 0.5384 },
        { 0.0039, 0.6548 }, { 0.0139, 0.7502 }, { 0.0389, 0.8120 }, { 0.0743, 0.8338 }, { 0.1142, 0.8262 },
        { 0.1547, 0.8059 }, { 0.1929, 0.7816 }, { 0.2296, 0.7543 }, { 0.2658, 0.7243 }, { 0.3016, 0.6923 },
        { 0.3373, 0.6589 }, { 0.3731, 0.6245 }, { 0.4087, 0.5896 }, { 0.4441, 0.5547 }, { 0.4788, 0.5202 },
        { 0.5125, 0.4866 }, { 0.5448, 0.4544 }, { 0.5752, 0.4242 }, { 0.6029, 0.3965 }, { 0.6270, 0.3725 },
        { 0.6482, 0.3514 }, { 0.6658, 0.3340 }, { 0.6801, 0.3197 }, { 0.6915, 0.3083 }, { 0.7006, 0.2993 },
        { 0.7079, 0.2920 }, { 0.7140, 0.2859 }, { 0.7190, 0.2809 }, { 0.7230, 0.2770 }, { 0.7260, 0.2740 },
        { 0.7283, 0.2717 }, { 0.7300, 0.2700 }, { 0.7311, 0.2689 }, { 0.7320, 0.2680 }, { 0.7327, 0.2673 },
        { 0.7334, 0.2666 }, { 0.7340, 0.2660 }, { 0.7344, 0.2656 }, { 0.7346, 0.2654 }, { 0.7347, 0.2653 }
    };
    return kLocus;
}

std::array<CieXY, 3> srgb_gamut_triangle()
{
    return { CieXY{ 0.6400, 0.3300 }, CieXY{ 0.3000, 0.6000 }, CieXY{ 0.1500, 0.0600 } };
}

bool point_in_polygon(const CieXY& pt, const std::vector<CieXY>& poly)
{
    const size_t n = poly.size();
    if (n < 3)
        return false;

    bool inside = false;
    for (size_t i = 0, j = n - 1; i < n; j = i++) {
        const CieXY& pi = poly[i];
        const CieXY& pj = poly[j];
        const bool   intersects = ((pi.y > pt.y) != (pj.y > pt.y)) &&
                                  (pt.x < (pj.x - pi.x) * (pt.y - pi.y) / (pj.y - pi.y) + pi.x);
        if (intersects)
            inside = !inside;
    }
    return inside;
}

double distance_to_gamut_region(const CieXY& pt, const GamutRegion& region)
{
    if (region.is_polygon && region.boundary_xy.size() >= 3) {
        if (point_in_polygon(pt, region.boundary_xy))
            return 0.0;
        double       best = std::numeric_limits<double>::infinity();
        const size_t n    = region.boundary_xy.size();
        for (size_t i = 0; i < n; ++i)
            best = std::min(best, distance_to_segment(pt, region.boundary_xy[i], region.boundary_xy[(i + 1) % n]));
        return best;
    }

    if (region.curve_xy.size() >= 2) {
        double best = std::numeric_limits<double>::infinity();
        for (size_t i = 0; i + 1 < region.curve_xy.size(); ++i)
            best = std::min(best, distance_to_segment(pt, region.curve_xy[i], region.curve_xy[i + 1]));
        return best;
    }

    if (!region.boundary_xy.empty())
        return point_distance(pt, region.boundary_xy.front());
    if (!region.curve_xy.empty())
        return point_distance(pt, region.curve_xy.front());
    return std::numeric_limits<double>::infinity();
}

std::vector<CieXY> compute_convex_hull(std::vector<CieXY> pts)
{
    static constexpr double kDedupEps = 1e-5;

    // Remove non-finite entries before sorting.
    pts.erase(std::remove_if(pts.begin(), pts.end(), [](const CieXY& p) {
        return !std::isfinite(p.x) || !std::isfinite(p.y);
    }), pts.end());

    if (pts.empty())
        return {};

    std::sort(pts.begin(), pts.end(), [](const CieXY& a, const CieXY& b) {
        if (std::abs(a.x - b.x) > kDedupEps)
            return a.x < b.x;
        return a.y < b.y;
    });

    std::vector<CieXY> unique_pts;
    unique_pts.reserve(pts.size());
    for (const CieXY& p : pts) {
        if (unique_pts.empty() || point_distance(unique_pts.back(), p) > kDedupEps)
            unique_pts.push_back(p);
    }

    if (unique_pts.size() <= 2)
        return unique_pts;

    std::vector<CieXY> hull;
    hull.reserve(unique_pts.size() * 2);

    // Lower hull (CCW)
    for (const CieXY& p : unique_pts) {
        while (hull.size() >= 2 && cross_product(hull[hull.size() - 2], hull.back(), p) <= 1e-12)
            hull.pop_back();
        hull.push_back(p);
    }

    // Upper hull (CCW)
    const size_t lower_size = hull.size();
    for (size_t i = unique_pts.size(); i-- > 0;) {
        const CieXY& p = unique_pts[i];
        while (hull.size() > lower_size && cross_product(hull[hull.size() - 2], hull.back(), p) <= 1e-12)
            hull.pop_back();
        hull.push_back(p);
    }

    if (!hull.empty())
        hull.pop_back();

    // Handle the fully collinear case where Andrew's chain collapses to the two endpoints.
    if (hull.size() < 2 && !unique_pts.empty())
        return { unique_pts.front() };
    return hull;
}

MixedColorGamutReport analyze_mixed_color_gamut(const std::vector<GamutBaseFilament>&     bases,
                                                const std::vector<GamutModelColorSample>& samples,
                                                double                                    delta_e_threshold)
{
    MixedColorGamutReport report;
    report.bases             = bases;
    report.delta_e_threshold = delta_e_threshold;
    report.base_xy.reserve(bases.size());
    report.base_L.reserve(bases.size());

    for (const GamutBaseFilament& base : bases) {
        const CieXY  xy = srgb_to_cie_xy(base.rgb);
        const double L  = srgb_to_cie_L(base.rgb);
        report.base_xy.push_back(xy);
        report.base_L.push_back(L);
        report.min_L = std::min(report.min_L, L);
        report.max_L = std::max(report.max_L, L);
    }

    // Group bases by compatibility key while preserving insertion order.
    struct GroupBucket
    {
        std::string         compat_key;
        std::vector<size_t> indices;
    };
    std::vector<GroupBucket>                groups;
    std::unordered_map<std::string, size_t> group_lookup;
    for (size_t i = 0; i < bases.size(); ++i) {
        auto it = group_lookup.find(bases[i].compat_key);
        if (it == group_lookup.end()) {
            const size_t idx = groups.size();
            group_lookup.emplace(bases[i].compat_key, idx);
            groups.push_back(GroupBucket{ bases[i].compat_key, { i } });
        } else {
            groups[it->second].indices.push_back(i);
        }
    }

    // Sample each compatible group through the exact same filament_mixer_mix_multi model.
    for (const GroupBucket& bucket : groups) {
        GamutRegion region;
        region.compat_key = bucket.compat_key;
        for (size_t idx : bucket.indices) {
            region.filament_ids.push_back(bases[idx].filament_id);
            region.min_L = std::min(region.min_L, report.base_L[idx]);
            region.max_L = std::max(region.max_L, report.base_L[idx]);
        }

        auto record_L = [&](double L) {
            region.min_L = std::min(region.min_L, L);
            region.max_L = std::max(region.max_L, L);
            report.min_L = std::min(report.min_L, L);
            report.max_L = std::max(report.max_L, L);
        };

        const size_t m = bucket.indices.size();
        if (m == 1) {
            region.boundary_xy.push_back(report.base_xy[bucket.indices[0]]);
            region.is_polygon = false;
        } else if (m == 2) {
            const GamutRgb& a = bases[bucket.indices[0]].rgb;
            const GamutRgb& b = bases[bucket.indices[1]].rgb;
            std::vector<CieXY> curve;
            curve.reserve(51);
            double min_x = std::numeric_limits<double>::infinity();
            double max_x = -std::numeric_limits<double>::infinity();
            double min_y = std::numeric_limits<double>::infinity();
            double max_y = -std::numeric_limits<double>::infinity();
            for (int pct = 0; pct <= 100; pct += 2) {
                const GamutRgb mixed = mix_rgb_pair(a, b, static_cast<double>(pct) / 100.0);
                const CieXY    xy    = srgb_to_cie_xy(mixed);
                record_L(srgb_to_cie_L(mixed));
                min_x = std::min(min_x, xy.x);
                max_x = std::max(max_x, xy.x);
                min_y = std::min(min_y, xy.y);
                max_y = std::max(max_y, xy.y);
                curve.push_back(xy);
            }
            const double span = std::hypot(max_x - min_x, max_y - min_y);
            if (span < 0.005) {
                // Degenerate achromatic pair (e.g., Black + White): show a single marker dot.
                region.boundary_xy.push_back(CieXY{ 0.5 * (min_x + max_x), 0.5 * (min_y + max_y) });
                region.is_polygon = false;
            } else {
                region.curve_xy   = std::move(curve);
                region.is_polygon = false;
            }
        } else {
            std::vector<CieXY> sampled_pts;
            // Singles
            for (size_t idx : bucket.indices)
                sampled_pts.push_back(report.base_xy[idx]);

            // All pairs at 2% steps
            for (size_t i = 0; i < m; ++i) {
                const GamutRgb& a = bases[bucket.indices[i]].rgb;
                for (size_t j = i + 1; j < m; ++j) {
                    const GamutRgb& b = bases[bucket.indices[j]].rgb;
                    for (int pct = 2; pct <= 98; pct += 2) {
                        const GamutRgb mixed = mix_rgb_pair(a, b, static_cast<double>(pct) / 100.0);
                        sampled_pts.push_back(srgb_to_cie_xy(mixed));
                        record_L(srgb_to_cie_L(mixed));
                    }
                }
            }

            // Triples at 5% steps (cap to 6 bases for safety if a very large group is ever passed).
            const size_t triple_limit = std::min<size_t>(m, 6);
            for (size_t i = 0; i + 2 < triple_limit; ++i) {
                const GamutRgb& a = bases[bucket.indices[i]].rgb;
                for (size_t j = i + 1; j + 1 < triple_limit; ++j) {
                    const GamutRgb& b = bases[bucket.indices[j]].rgb;
                    for (size_t k = j + 1; k < triple_limit; ++k) {
                        const GamutRgb& c = bases[bucket.indices[k]].rgb;
                        for (int wa = 5; wa <= 90; wa += 5) {
                            for (int wb = 5; wb <= 95 - wa; wb += 5) {
                                const int wc = 100 - wa - wb;
                                if (wc < 5)
                                    continue;
                                const GamutRgb mixed = mix_rgb_triple(
                                    a, static_cast<double>(wa),
                                    b, static_cast<double>(wb),
                                    c, static_cast<double>(wc));
                                sampled_pts.push_back(srgb_to_cie_xy(mixed));
                                record_L(srgb_to_cie_L(mixed));
                            }
                        }
                    }
                }
            }

            std::vector<CieXY> hull = compute_convex_hull(std::move(sampled_pts));
            if (hull.size() >= 3 && polygon_area(hull) > 1e-6) {
                region.boundary_xy = std::move(hull);
                region.is_polygon  = true;
            } else if (hull.size() >= 2) {
                region.curve_xy   = std::move(hull);
                region.is_polygon = false;
            } else if (!hull.empty()) {
                region.boundary_xy = std::move(hull);
                region.is_polygon  = false;
            }
        }

        report.regions.push_back(std::move(region));
    }

    // Keep global L* bounds sane even when bases is empty.
    if (bases.empty()) {
        report.min_L = 0.0;
        report.max_L = 100.0;
    }

    // Suppress unused-constant warning on kPi while keeping it local if future polar ops need it.
    (void)kPi;

    // Evaluate each model color sample.
    report.colors.reserve(samples.size());
    for (const GamutModelColorSample& sample : samples) {
        GamutColorEvaluation eval;
        eval.sample     = sample;
        eval.source_xy  = srgb_to_cie_xy(sample.source_rgb);
        eval.source_L   = srgb_to_cie_L(sample.source_rgb);
        eval.matched_xy = srgb_to_cie_xy(sample.matched_rgb);
        eval.matched_L  = srgb_to_cie_L(sample.matched_rgb);

        eval.out_of_gamut = (sample.delta_e >= delta_e_threshold);

        double min_dist = std::numeric_limits<double>::infinity();
        for (const GamutRegion& region : report.regions)
            min_dist = std::min(min_dist, distance_to_gamut_region(eval.source_xy, region));
        eval.outside_chromaticity = (min_dist > 0.006);

        eval.too_dark   = (eval.source_L < report.min_L - 2.0);
        eval.too_bright = (eval.source_L > report.max_L + 2.0);

        report.total_area += std::max(0.0, sample.area);
        if (eval.out_of_gamut)
            ++report.out_of_gamut_count;
        report.colors.push_back(std::move(eval));
    }

    // Rank out-of-gamut colors by severity (delta_e desc, area desc, color_index asc).
    std::vector<size_t> rank_order;
    rank_order.reserve(report.out_of_gamut_count);
    for (size_t i = 0; i < report.colors.size(); ++i) {
        if (report.colors[i].out_of_gamut)
            rank_order.push_back(i);
    }
    std::sort(rank_order.begin(), rank_order.end(), [&](size_t lhs, size_t rhs) {
        const GamutColorEvaluation& a = report.colors[lhs];
        const GamutColorEvaluation& b = report.colors[rhs];
        if (std::abs(a.sample.delta_e - b.sample.delta_e) > 1e-6)
            return a.sample.delta_e > b.sample.delta_e;
        if (std::abs(a.sample.area - b.sample.area) > 1e-6)
            return a.sample.area > b.sample.area;
        return a.sample.color_index < b.sample.color_index;
    });
    for (size_t r = 0; r < rank_order.size(); ++r)
        report.colors[rank_order[r]].warning_rank = static_cast<unsigned int>(r + 1);

    return report;
}

} // namespace Slic3r
