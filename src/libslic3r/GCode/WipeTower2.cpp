// Orca: WipeTower2 for all non bbl printers, support all MMU device and toolchanger.
#include "WipeTower2.hpp"

#include <cassert>
#include <algorithm>
#include <iostream>
#include <vector>
#include <numeric>
#include <memory>
#include <sstream>
#include <iomanip>
#include <set>

#include "../AdaptiveLayerMerge.hpp"
#include "ClipperUtils.hpp"
#include "GCodeProcessor.hpp"
#include "BoundingBox.hpp"
#include "LocalesUtils.hpp"
#include "Geometry.hpp"
#include "GCodeWriter.hpp"
#include "PrintConfig.hpp"
#include "Surface.hpp"
#include "Fill/FillRectilinear.hpp"

#include <boost/algorithm/string/predicate.hpp>


namespace Slic3r
{

static constexpr float      flat_iron_area                 = 4.f;
constexpr float         flat_iron_speed                = 10.f * 60.f;
static const double     wipe_tower_wall_infill_overlap = 0.0;
static constexpr double WIPE_TOWER_RESOLUTION          = 0.1;
static constexpr double     WT_SIMPLIFY_TOLERANCE_SCALED   = 0.001f / SCALING_FACTOR_INTERNAL;
static constexpr int    arc_fit_size                   = 20;
#define SCALED_WIPE_TOWER_RESOLUTION (WIPE_TOWER_RESOLUTION / SCALING_FACTOR_INTERNAL)
enum class LimitFlow { None, LimitPrintFlow, LimitRammingFlow };
static const std::map<float, float> nozzle_diameter_to_nozzle_change_width{{0.2f, 0.5f}, {0.4f, 1.0f}, {0.6f, 1.2f}, {0.8f, 1.4f}};

inline float align_round(float value, float base) { return std::round(value / base) * base; }

inline float align_ceil(float value, float base) { return std::ceil(value / base) * base; }

inline float align_floor(float value, float base) { return std::floor((value) / base) * base; }

static bool is_valid_gcode(const std::string& gcode)
{
    int  str_size    = gcode.size();
    int  start_index = 0;
    int  end_index   = 0;
    bool is_valid    = false;
    while (end_index < str_size) {
        if (gcode[end_index] != '\n') {
            end_index++;
            continue;
        }

        if (end_index > start_index) {
            std::string line_str = gcode.substr(start_index, end_index - start_index);
            line_str.erase(0, line_str.find_first_not_of(" "));
            line_str.erase(line_str.find_last_not_of(" ") + 1);
            if (!line_str.empty() && line_str[0] != ';') {
                is_valid = true;
                break;
            }
        }

        start_index = end_index + 1;
        end_index   = start_index;
    }

    return is_valid;
}

static Polygon chamfer_polygon(Polygon& polygon, double chamfer_dis = 2., double angle_tol = 30. / 180. * PI)
{
    if (polygon.points.size() < 3)
        return polygon;
    Polygon res;
    res.points.reserve(polygon.points.size() * 2);
    int    mod           = polygon.points.size();
    double cos_angle_tol = abs(std::cos(angle_tol));

    for (int i = 0; i < polygon.points.size(); i++) {
        Vec2d  a      = unscaled(polygon.points[(i - 1 + mod) % mod]);
        Vec2d  b      = unscaled(polygon.points[i]);
        Vec2d  c      = unscaled(polygon.points[(i + 1) % mod]);
        double ab_len = (a - b).norm();
        double bc_len = (b - c).norm();
        Vec2d  ab     = (b - a) / ab_len;
        Vec2d  bc     = (c - b) / bc_len;
        assert(ab_len != 0);
        assert(bc_len != 0);
        float cosangle = ab.dot(bc);
        // std::cout << " angle " << acos(cosangle) << " cosangle " << cosangle << std::endl;
        // std::cout << " ab_len " << ab_len << " bc_len " << bc_len << std::endl;
        if (abs(cosangle) < cos_angle_tol) {
            float real_chamfer_dis = std::min({chamfer_dis, ab_len / 2.1, bc_len / 2.1}); // 2.1 to ensure the points do not coincide
            Vec2d left             = b - ab * real_chamfer_dis;
            Vec2d right            = b + bc * real_chamfer_dis;
            res.points.push_back(scaled(left));
            res.points.push_back(scaled(right));
        } else
            res.points.push_back(polygon.points[i]);
    }
    res.points.shrink_to_fit();
    return res;
}

static Polygon rounding_polygon(Polygon& polygon, double rounding = 2., double angle_tol  = 30. / 180. * PI)
{
    if (polygon.points.size() < 3)
        return polygon;
    Polygon res;
    res.points.reserve(polygon.points.size() * 2);
    int    mod           = polygon.points.size();
    double cos_angle_tol = abs(std::cos(angle_tol));

    for (int i = 0; i < polygon.points.size(); i++) {
        Vec2d  a      = unscaled(polygon.points[(i - 1 + mod) % mod]);
        Vec2d  b      = unscaled(polygon.points[i]);
        Vec2d  c      = unscaled(polygon.points[(i + 1) % mod]);
        double ab_len = (a - b).norm();
        double bc_len = (b - c).norm();
        Vec2d  ab     = (b - a) / ab_len;
        Vec2d  bc     = (c - b) / bc_len;
        assert(ab_len != 0);
        assert(bc_len != 0);
        float cosangle = ab.dot(bc);
        cosangle       = std::clamp(cosangle, -1.f, 1.f);
        bool is_ccw    = cross2(ab, bc) > 0;
        if (abs(cosangle) < cos_angle_tol) {
            float real_rounding_dis = std::min({rounding, ab_len / 2.1, bc_len / 2.1}); // 2.1 to ensure the points do not coincide
            Vec2d left              = b - ab * real_rounding_dis;
            Vec2d right             = b + bc * real_rounding_dis;
            // Point r_left            = scaled(left);
            // Point r_right            = scaled(right);
            // std::cout << " r_left  " << r_left[0] << " " << r_left[1] << std::endl;
            // std::cout << " r_right  " << r_right[0] << " " << r_right[1] << std::endl;
            {
                float half_angle = std::acos(cosangle) / 2.f;
                // std::cout << " half_angle  " << cos(half_angle) << std::endl;

                Vec2d dir  = (right - left).normalized();
                dir        = Vec2d{-dir[1], dir[0]};
                dir        = is_ccw ? dir : -dir;
                double dis = real_rounding_dis / sin(half_angle);
                // std::cout << " dis  " << dis << std::endl;

                Vec2d      center = b + dir * dis;
                double     radius = (left - center).norm();
                ArcSegment arc(scaled(center), scaled(radius), scaled(left), scaled(right),
                               is_ccw ? ArcDirection::Arc_Dir_CCW : ArcDirection::Arc_Dir_CW);
                int        n = arc_fit_size;
                // std::cout << "start  " << arc.start_point[0] << " " << arc.start_point[1] << std::endl;
                // std::cout << "end  " << arc.end_point[0] << " " << arc.end_point[1] << std::endl;
                // std::cout << "start angle   " << arc.polar_start_theta << " end angle " << arc.polar_end_theta << std::endl;
                for (int j = 0; j < n; j++) {
                    float cur_angle = arc.polar_start_theta + (float) j / n * arc.angle_radians;
                    // std::cout << " cur_angle " << cur_angle << std::endl;
                    if (cur_angle > 2 * PI)
                        cur_angle -= 2 * PI;
                    else if (cur_angle < 0)
                        cur_angle += 2 * PI;
                    Point tmp = arc.center + Point{arc.radius * std::cos(cur_angle), arc.radius * std::sin(cur_angle)};
                    // std::cout << "j = " << j << std::endl;
                    // std::cout << "tmp  = " << tmp[0]<<" "<<tmp[1] << std::endl;
                    res.points.push_back(tmp);
                }
            }
            res.points.push_back(scaled(right));
        } else
            res.points.push_back(polygon.points[i]);
    }
    res.remove_duplicate_points();
    res.points.shrink_to_fit();
    return res;
}

static Polygon rounding_rectangle(Polygon& polygon, double rounding = 2., double angle_tol = 30. / 180. * PI)
{
    if (polygon.points.size() < 3)
        return polygon;
    Polygon res;
    res.points.reserve(polygon.points.size() * 2);
    int    mod           = polygon.points.size();
    double cos_angle_tol = abs(std::cos(angle_tol));

    for (int i = 0; i < polygon.points.size(); i++) {
        Vec2d  a      = unscaled(polygon.points[(i - 1 + mod) % mod]);
        Vec2d  b      = unscaled(polygon.points[i]);
        Vec2d  c      = unscaled(polygon.points[(i + 1) % mod]);
        double ab_len = (a - b).norm();
        double bc_len = (b - c).norm();
        Vec2d  ab     = (b - a) / ab_len;
        Vec2d  bc     = (c - b) / bc_len;
        assert(ab_len != 0);
        assert(bc_len != 0);
        float cosangle = ab.dot(bc);
        cosangle       = std::clamp(cosangle, -1.f, 1.f);
        bool is_ccw    = cross2(ab, bc) > 0;
        if (abs(cosangle) < cos_angle_tol) {
            float real_rounding_dis = std::min({rounding, ab_len / 2.1, bc_len / 2.1}); // 2.1 to ensure the points do not coincide
            Vec2d left              = b - ab * real_rounding_dis;
            Vec2d right             = b + bc * real_rounding_dis;
            // Point r_left            = scaled(left);
            // Point r_right           = scaled(right);
            //  std::cout << " r_left  " << r_left[0] << " " << r_left[1] << std::endl;
            //  std::cout << " r_right  " << r_right[0] << " " << r_right[1] << std::endl;
            {
                Vec2d      center = b;
                double     radius = real_rounding_dis;
                ArcSegment arc(scaled(center), scaled(radius), scaled(left), scaled(right),
                               is_ccw ? ArcDirection::Arc_Dir_CCW : ArcDirection::Arc_Dir_CW);
                int        n = arc_fit_size;
                // std::cout << "start  " << arc.start_point[0] << " " << arc.start_point[1] << std::endl;
                // std::cout << "end  " << arc.end_point[0] << " " << arc.end_point[1] << std::endl;
                // std::cout << "start angle   " << arc.polar_start_theta << " end angle " << arc.polar_end_theta << std::endl;
                for (int j = 0; j < n; j++) {
                    float cur_angle = arc.polar_start_theta + (float) j / n * arc.angle_radians;
                    // std::cout << " cur_angle " << cur_angle << std::endl;
                    if (cur_angle > 2 * PI)
                        cur_angle -= 2 * PI;
                    else if (cur_angle < 0)
                        cur_angle += 2 * PI;
                    Point tmp = arc.center + Point{arc.radius * std::cos(cur_angle), arc.radius * std::sin(cur_angle)};
                    // std::cout << "j = " << j << std::endl;
                    // std::cout << "tmp  = " << tmp[0]<<" "<<tmp[1] << std::endl;
                    res.points.push_back(tmp);
                }
            }
            res.points.push_back(scaled(right));
        } else
            res.points.push_back(polygon.points[i]);
    }
    res.points.shrink_to_fit();
    return res;
}

static std::pair<bool, Vec2f> ray_intersetion_line(const Vec2f& a, const Vec2f& v1, const Vec2f& b, const Vec2f& c)
{
    const Vec2f v2    = c - b;
    double      denom = cross2(v1, v2);
    if (fabs(denom) < EPSILON)
        return {false, Vec2f(0, 0)};
    const Vec2f v12    = (a - b);
    double      nume_a = cross2(v2, v12);
    double      nume_b = cross2(v1, v12);
    double      t1     = nume_a / denom;
    double      t2     = nume_b / denom;
    if (t1 >= -1e-4 && t2 >= -1e-4 && t2 <= 1. + 1e-4) {
        // Get the intersection point.
        Vec2f res = a + std::max(0.0, t1) * v1;
        return std::pair<bool, Vec2f>(true, res);
    }
    return std::pair<bool, Vec2f>(false, Vec2f{0, 0});
}
static Polygon scale_polygon(const std::vector<Vec2f>& points)
{
    Polygon res;
    for (const auto& p : points)
        res.points.push_back(scaled(p));
    return res;
}
static std::vector<Vec2f> unscale_polygon(const Polygon& polygon)
{
    std::vector<Vec2f> res;
    for (const auto& p : polygon.points)
        res.push_back(unscaled<float>(p));
    return res;
}

static Polygon generate_rectange(const Line& line, coord_t offset)
{
    Point p1 = line.a;
    Point p2 = line.b;

    double dx = p2.x() - p1.x();
    double dy = p2.y() - p1.y();

    double length = std::sqrt(dx * dx + dy * dy);

    double ux = dx / length;
    double uy = dy / length;

    double vx = -uy;
    double vy = ux;

    double ox = vx * offset;
    double oy = vy * offset;

    Points rect;
    rect.resize(4);
    rect[0] = {p1.x() + ox, p1.y() + oy};
    rect[1] = {p1.x() - ox, p1.y() - oy};
    rect[2] = {p2.x() - ox, p2.y() - oy};
    rect[3] = {p2.x() + ox, p2.y() + oy};
    Polygon poly(rect);
    return poly;
};

struct Segment
{
    Vec2f      start;
    Vec2f      end;
    bool       is_arc = false;
    ArcSegment arcsegment;
    Segment(const Vec2f& s, const Vec2f& e) : start(s), end(e) {}
    bool is_valid() const { return start.y() < end.y(); }
};

static std::vector<Segment> remove_points_from_segment(const Segment& segment, const std::vector<Vec2f>& skip_points, double range)
{
    std::vector<Segment> result;
    result.push_back(segment);
    float x = segment.start.x();

    for (const Vec2f& point : skip_points) {
        std::vector<Segment> newResult;
        for (const auto& seg : result) {
            if (point.y() + range <= seg.start.y() || point.y() - range >= seg.end.y()) {
                newResult.push_back(seg);
            } else {
                if (point.y() - range > seg.start.y()) {
                    newResult.push_back(Segment(Vec2f(x, seg.start.y()), Vec2f(x, point.y() - range)));
                }
                if (point.y() + range < seg.end.y()) {
                    newResult.push_back(Segment(Vec2f(x, point.y() + range), Vec2f(x, seg.end.y())));
                }
            }
        }

        result = newResult;
    }

    result.erase(std::remove_if(result.begin(), result.end(), [](const Segment& seg) { return !seg.is_valid(); }), result.end());
    return result;
}

static Polygon add_extra_point(const Polygon& polygon, int scale_range)
{
    if (polygon.points.size() < 3)
        return polygon;

    const BoundingBox bbox = get_extents(polygon);
    const Point       bottom_mid{bbox.center().x(), bbox.min.y()};
    const Vec2d       target(double(bottom_mid.x()), double(bottom_mid.y()));
    const int         n       = int(polygon.points.size());
    int               best_i  = -1;
    double            best_d2 = std::numeric_limits<double>::max();
    Vec2d             best_proj(0.0, 0.0);
    Vec2d             best_p1(0.0, 0.0);
    Vec2d             best_p2(0.0, 0.0);

    for (int i = 0; i < n; ++i) {
        const int   next = (i + 1) % n;
        const Vec2d p1(double(polygon.points[i].x()), double(polygon.points[i].y()));
        const Vec2d p2(double(polygon.points[next].x()), double(polygon.points[next].y()));
        const Vec2d ab   = p2 - p1;
        const double len2 = ab.squaredNorm();
        if (len2 <= 1e-6)
            continue;
        const double t    = std::clamp((target - p1).dot(ab) / len2, 0.0, 1.0);
        const Vec2d  proj = p1 + t * ab;
        const double d2   = (target - proj).squaredNorm();
        if (d2 < best_d2) {
            best_d2   = d2;
            best_i    = i;
            best_proj = proj;
            best_p1   = p1;
            best_p2   = p2;
        }
    }
    if (best_i < 0)
        return polygon;

    const double seg_len = (best_p2 - best_p1).norm();
    const Vec2d  dir     = (best_p2 - best_p1) / seg_len;
    const double d1      = (best_proj - best_p1).norm();
    const double d2      = (best_p2 - best_proj).norm();

    Polygon res;
    res.points.reserve(polygon.points.size() + 3);
    for (int i = 0; i < n; ++i) {
        res.points.push_back(polygon.points[i]);
        if (i == best_i) {
            if (d1 > double(scale_range))
                res.points.emplace_back(coord_t(std::llround(best_proj.x() - dir.x() * double(scale_range))),
                                        coord_t(std::llround(best_proj.y() - dir.y() * double(scale_range))));
            if (d1 > double(SCALED_EPSILON) && d2 > double(SCALED_EPSILON))
                res.points.emplace_back(coord_t(std::llround(best_proj.x())),
                                        coord_t(std::llround(best_proj.y())));
            if (d2 > double(scale_range))
                res.points.emplace_back(coord_t(std::llround(best_proj.x() + dir.x() * double(scale_range))),
                                        coord_t(std::llround(best_proj.y() + dir.y() * double(scale_range))));
        }
    }
    res.remove_duplicate_points();
    return res;
}

static Polylines remove_points_from_polygon(
    const Polygon& polygon_ori, const std::vector<WipeTower2::WallSkipPoint>& skip_points, float wt_width, Polygon& insert_skip_pg)
{
    assert(polygon_ori.size() > 2);
    insert_skip_pg.points.clear();
    float max_half_gap = 0.f;
    for (const WipeTower2::WallSkipPoint& point : skip_points)
        max_half_gap = std::max(max_half_gap, point.half_gap);
    Polygon polygon = add_extra_point(polygon_ori, int(scale_(std::max(max_half_gap, 0.5f))));
    if (polygon.points.size() < 3) {
        insert_skip_pg = polygon_ori;
        return Polylines{to_polyline(polygon_ori)};
    }

    const auto         polygon_box  = get_extents(polygon);
    const Point        anchor_point = Point{polygon_box.center()[0], polygon_box.min[1]};
    std::vector<Vec2f> points;
    {
        points.reserve(polygon.points.size());
        const int idx      = polygon.closest_point_index(anchor_point);
        Polyline  tmp_poly = polygon.split_at_index(idx);
        for (const auto& p : tmp_poly)
            points.push_back(unscale(p).cast<float>());
        if (!points.empty())
            points.pop_back();
    }

    const int M = int(points.size());
    if (M < 3) {
        insert_skip_pg = polygon;
        return Polylines{to_polyline(polygon)};
    }

    std::vector<float> cum_len(M + 1, 0.f);
    for (int j = 0; j < M; ++j)
        cum_len[j + 1] = cum_len[j] + (points[(j + 1) % M] - points[j]).norm();
    const float total_len = cum_len[M];
    if (total_len <= float(EPSILON)) {
        insert_skip_pg = polygon;
        return Polylines{to_polyline(polygon)};
    }

    std::vector<std::pair<float, float>> raw_gaps;
    for (int i = 0; i < int(skip_points.size()); ++i) {
        const Vec2f& skip_pos = skip_points[i].pos;
        const float  range    = skip_points[i].half_gap;
        if (range <= float(EPSILON))
            continue;
        const bool  is_left = std::abs(skip_pos.x()) < wt_width / 2.f;
        const Vec2f ray     = is_left ? Vec2f(-1.f, 0.f) : Vec2f(1.f, 0.f);
        int         best_j  = -1;
        float       best_d2 = std::numeric_limits<float>::max();
        Vec2f       best_pos(0.f, 0.f);
        for (int j = 0; j < M; ++j) {
            const Vec2f& p1            = points[j];
            const Vec2f& p2            = points[(j + 1) % M];
            auto [is_inter, inter_pos] = ray_intersetion_line(skip_pos, ray, p1, p2);
            if (is_inter) {
                const float d2 = (inter_pos - skip_pos).squaredNorm();
                if (d2 < best_d2) {
                    best_d2  = d2;
                    best_j   = j;
                    best_pos = inter_pos;
                }
            }
        }
        if (best_j >= 0) {
            // `range` is a wall *arc length*, but what has to clear the nozzle is the vertical (Y) opening.
            // On the sloped wtwRib wall a fixed arc shrinks in Y by |dy| / segment length, so a 3.2 mm cut
            // on a 45 deg rib only leaves ~2.17 mm of room. Compensate by dividing the arc by the vertical
            // fraction of the hit segment; capped at 1.82x so short, almost horizontal rounding segments
            // cannot blow the cut up.
            const Vec2f seg_vec   = points[(best_j + 1) % M] - points[best_j];
            const float seg_len   = seg_vec.norm();
            const float abs_dy    = (seg_len > 1e-4f) ? (std::abs(seg_vec.y()) / seg_len) : 1.f;
            const float eff_range = float(range) / std::clamp(abs_dy, 0.55f, 1.0f);
            const float s_hit     = cum_len[best_j] + (best_pos - points[best_j]).norm();
            const float a         = s_hit - eff_range;
            const float b         = s_hit + eff_range;
            if (a < 0.f) {
                if (b > 1e-4f)
                    raw_gaps.emplace_back(0.f, std::min(total_len, b));
                if (total_len + a < total_len - 1e-4f)
                    raw_gaps.emplace_back(std::max(0.f, total_len + a), total_len);
            } else if (b > total_len) {
                if (a < total_len - 1e-4f)
                    raw_gaps.emplace_back(std::max(0.f, a), total_len);
                if (b - total_len > 1e-4f)
                    raw_gaps.emplace_back(0.f, std::min(total_len, b - total_len));
            } else if (b > a + 1e-4f) {
                raw_gaps.emplace_back(a, b);
            }
        }
    }

    if (raw_gaps.empty()) {
        insert_skip_pg = polygon;
        return Polylines{to_polyline(polygon)};
    }

    std::sort(raw_gaps.begin(), raw_gaps.end());
    std::vector<std::pair<float, float>> gaps;
    for (const auto& g : raw_gaps) {
        if (gaps.empty() || g.first > gaps.back().second + 1e-4f)
            gaps.push_back(g);
        else
            gaps.back().second = std::max(gaps.back().second, g.second);
    }

    auto sample_point = [&](float s) -> Vec2f {
        s = std::clamp(s, 0.f, total_len);
        if (s <= 0.f || s >= total_len)
            return points.front();
        const auto it    = std::upper_bound(cum_len.begin(), cum_len.end(), s);
        const int  j     = std::clamp(int(it - cum_len.begin()) - 1, 0, M - 1);
        const float seg_l = cum_len[j + 1] - cum_len[j];
        if (seg_l <= 1e-6f)
            return points[j];
        const float t = std::clamp((s - cum_len[j]) / seg_l, 0.f, 1.f);
        return points[j] + t * (points[(j + 1) % M] - points[j]);
    };

    {
        std::vector<float> all_s;
        all_s.reserve(M + 2 * gaps.size());
        for (int j = 0; j < M; ++j)
            all_s.push_back(cum_len[j]);
        for (const auto& g : gaps) {
            all_s.push_back(g.first);
            all_s.push_back(g.second);
        }
        std::sort(all_s.begin(), all_s.end());
        float prev_s = -1.f;
        for (float s : all_s) {
            if (s >= total_len - 1e-4f)
                continue;
            if (prev_s >= 0.f && s - prev_s <= 1e-4f)
                continue;
            insert_skip_pg.points.push_back(scaled(sample_point(s)));
            prev_s = s;
        }
    }

    auto append_arc = [&](Polyline& pl, float s0, float s1) {
        if (s1 <= s0 + 1e-4f)
            return;
        auto push_pt = [&](const Vec2f& pt) {
            const Point sp = scaled(pt);
            if (pl.points.empty() || pl.points.back() != sp)
                pl.points.push_back(sp);
        };
        push_pt(sample_point(s0));
        for (int j = 0; j < M; ++j) {
            if (cum_len[j] > s0 + 1e-4f && cum_len[j] < s1 - 1e-4f)
                push_pt(points[j]);
        }
        push_pt(sample_point(s1));
    };

    Polylines result;
    for (size_t m = 0; m + 1 < gaps.size(); ++m) {
        Polyline pl;
        append_arc(pl, gaps[m].second, gaps[m + 1].first);
        if (pl.points.size() >= 2)
            result.push_back(std::move(pl));
    }
    {
        Polyline wrap_pl;
        append_arc(wrap_pl, gaps.back().second, total_len);
        append_arc(wrap_pl, 0.f, gaps.front().first);
        if (wrap_pl.points.size() >= 2)
            result.push_back(std::move(wrap_pl));
    }
    return result;
}

static Polylines contrust_gap_for_skip_points(
    const Polygon& polygon, const std::vector<WipeTower2::WallSkipPoint>& skip_points, float wt_width, Polygon& insert_skip_polygon)
{
    if (skip_points.empty()) {
        insert_skip_polygon = polygon;
        return Polylines{to_polyline(polygon)};
    }
    return remove_points_from_polygon(polygon, skip_points, wt_width, insert_skip_polygon);
};

static Polygon generate_rectange_polygon(const Vec2f& wt_box_min, const Vec2f& wt_box_max)
{
    Polygon res;
    res.points.push_back(scaled(wt_box_min));
    res.points.push_back(scaled(Vec2f{wt_box_max[0], wt_box_min[1]}));
    res.points.push_back(scaled(wt_box_max));
    res.points.push_back(scaled(Vec2f{wt_box_min[0], wt_box_max[1]}));
    return res;
}

// Calculates length of extrusion line to extrude given volume
static float volume_to_length(float volume, float line_width, float layer_height)
{
	return std::max(0.f, volume / (layer_height * (line_width - layer_height * (1.f - float(M_PI) / 4.f))));
}

static float length_to_volume(float length, float line_width, float layer_height)
{
	return std::max(0.f, length * layer_height * (line_width - layer_height * (1.f - float(M_PI) / 4.f)));
}




class WipeTowerWriter2
{
public:
    WipeTowerWriter2(float layer_height,
                     float line_width,
                     GCodeFlavor flavor,
                     const std::vector<WipeTower2::FilamentParameters>& filament_parameters,
                     bool  enable_arc_fitting)
        :
		m_current_pos(std::numeric_limits<float>::max(), std::numeric_limits<float>::max()),
		m_current_z(0.f),
		m_current_feedrate(0.f),
		m_layer_height(layer_height),
		m_line_width(line_width),
		m_extrusion_flow(0.f),
		m_preview_suppressed(false),
		m_elapsed_time(0.f),
        m_gcode_flavor(flavor), m_filpar(filament_parameters),
        m_enable_arc_fitting(enable_arc_fitting)
    {
            // ORCA: This class is only used by non BBL printers, so set the parameter appropriately.
            // This fixes an issue where the wipe tower was using BBL tags resulting in statistics for purging in the purge tower not being displayed.
            GCodeProcessor::s_IsBBLPrinter = false;
            // adds tag for analyzer:
            std::ostringstream str;
            str << ";" << GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Height) << m_layer_height << "\n"; // don't rely on GCodeAnalyzer knowing the layer height - it knows nothing at priming
            str << ";" << GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Role) << ExtrusionEntity::role_to_string(erWipeTower) << "\n";
            m_gcode += str.str();
            change_analyzer_line_width(line_width);
    }

    WipeTowerWriter2& set_line_width(float line_width) {
        m_line_width = line_width;
        return *this;
    }

    WipeTowerWriter2& change_analyzer_line_width(float line_width) {
        m_line_width = line_width;
        // adds tag for analyzer:
        std::stringstream str;
        str << ";" << GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Width) << line_width << "\n";
        m_gcode += str.str();
        return *this;
    }

	WipeTowerWriter2& 			 set_initial_position(const Vec2f &pos, float width = 0.f, float depth = 0.f, float internal_angle = 0.f) {
        m_wipe_tower_width = width;
        m_wipe_tower_depth = depth;
        m_internal_angle = internal_angle;
		m_start_pos = this->rotate(pos);
		m_current_pos = pos;
		return *this;
	}

    WipeTowerWriter2& 			 set_position(const Vec2f &pos) { m_current_pos = pos; return *this; }

    // Emit an absolute XY move even when the writer already considers itself at that position. The
    // sub-pass stacking resets the logical start position per pass, so the physical move has to be forced.
    WipeTowerWriter2&             travel_absolute(const Vec2f &dest, float f = 0.f) {
        const Vec2f rot(this->rotate(dest));
        m_gcode += "G1 X" + Slic3r::float_to_string_decimal_point(rot.x(), 3) +
                   " Y" + Slic3r::float_to_string_decimal_point(rot.y(), 3);
        if (f > 0.f) {
            char buf[64];
            snprintf(buf, sizeof(buf), " F%d", int(floor(f + 0.5f)));
            m_gcode += buf;
            m_current_feedrate = f;
        }
        m_gcode += WipeTower::never_skip_tag() + "\n";
        m_current_pos = dest;
        return *this;
    }

    WipeTowerWriter2&				 set_initial_tool(size_t tool) { m_current_tool = tool; return *this; }

	WipeTowerWriter2&				 set_z(float z) 
		{ m_current_z = z; return *this; }

    // Height of the bead the following extrusions lay down; the sub-passes update it per pass.
    WipeTowerWriter2&             set_layer_height(float layer_height)
        { m_layer_height = layer_height; return *this; }

    // Emit a fresh ;HEIGHT tag so GCodeProcessor attributes the following sub-pass correctly.
    WipeTowerWriter2&             change_analyzer_layer_height(float layer_height) {
        m_layer_height = layer_height;
        std::ostringstream str;
        str << ";" << GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Height) << std::to_string(layer_height) << "\n";
        m_gcode += str.str();
        return *this;
    }

    // Absolute Z move inside the wipe tower, used by the sub-pass stacking.
    WipeTowerWriter2&             travel_z(float z, float f = 0.f) {
        if (std::abs(z - m_current_z) <= 1e-4f) {
            m_current_z = z;
            return *this;
        }
        m_gcode += "G1 Z" + Slic3r::float_to_string_decimal_point(z, 3);
        if (f > 0.f) {
            char buf[64];
            snprintf(buf, sizeof(buf), " F%d", int(floor(f + 0.5f)));
            m_gcode += buf;
            m_current_feedrate = f;
        }
        m_gcode += WipeTower::never_skip_tag() + "\n";
        m_current_z = z;
        return *this;
    }

	WipeTowerWriter2& 			 set_extrusion_flow(float flow)
		{ m_extrusion_flow = flow; return *this; }

	WipeTowerWriter2&				 set_y_shift(float shift) {
        m_current_pos.y() -= shift-m_y_shift;
        m_y_shift = shift;
        return (*this);
    }

    WipeTowerWriter2&            set_pressure_advance(double pa, int tool) {
        m_gcode += GCodeWriter::set_pressure_advance(m_gcode_flavor, pa, false, tool);
        return *this;
    }

    WipeTowerWriter2&            disable_linear_advance() {
        if (m_gcode_flavor == gcfRepRapSprinter || m_gcode_flavor == gcfRepRapFirmware)
            m_gcode += std::string("M572 D") + std::to_string(m_current_tool) + " S0\n";
        else if (m_gcode_flavor == gcfKlipper)
            m_gcode += "SET_PRESSURE_ADVANCE ADVANCE=0\n";
        else
            m_gcode += "M900 K0\n";
        return *this;
    }

    WipeTowerWriter2& switch_filament_monitoring(bool enable) {
        m_gcode += std::string("G4 S0\n") + "M591 " + (enable ? "R" : "S0") + "\n";
        return *this;
    }

	// Suppress / resume G-code preview in Slic3r. Slic3r will have difficulty to differentiate the various
	// filament loading and cooling moves from normal extrusion moves. Therefore the writer
	// is asked to suppres output of some lines, which look like extrusions.
    WipeTowerWriter2& 			 suppress_preview() { m_preview_suppressed = true; return *this; }
  	WipeTowerWriter2& 			 resume_preview()   { m_preview_suppressed = false; return *this; }

	WipeTowerWriter2& 			 feedrate(float f)
	{
        if (f != m_current_feedrate) {
			m_gcode += "G1" + set_format_F(f) + "\n";
            m_current_feedrate = f;
        }
		return *this;
	}

	const std::string&   gcode() const { return m_gcode; }
	const std::vector<WipeTower::Extrusion>& extrusions() const { return m_extrusions; }
	float                x()     const { return m_current_pos.x(); }
	float                y()     const { return m_current_pos.y(); }
	const Vec2f& 		 pos()   const { return m_current_pos; }
	const Vec2f	 		 start_pos_rotated() const { return m_start_pos; }
	const Vec2f  		 pos_rotated() const { return this->rotate(m_current_pos); }
	// Rotate the point around center of the wipe tower about given angle (in degrees)
	Vec2f rotate(Vec2f pt) const
	{
		pt.x() -= m_wipe_tower_width / 2.f;
		pt.y() += m_y_shift - m_wipe_tower_depth / 2.f;
	    double angle = m_internal_angle * float(M_PI/180.);
	    double c = cos(angle);
	    double s = sin(angle);
	    return Vec2f(float(pt.x() * c - pt.y() * s) + m_wipe_tower_width / 2.f, float(pt.x() * s + pt.y() * c) + m_wipe_tower_depth / 2.f);
	}
	float 				 elapsed_time() const { return m_elapsed_time; }
    float                get_and_reset_used_filament_length() { float temp = m_used_filament_length; m_used_filament_length = 0.f; return temp; }

	// Extrude with an explicitely provided amount of extrusion.
	WipeTowerWriter2& extrude_explicit(float x, float y, float e, float f = 0.f, bool record_length = false, bool limit_volumetric_flow = true)
	{
		if (x == m_current_pos.x() && y == m_current_pos.y() && e == 0.f && (f == 0.f || f == m_current_feedrate))
			// Neither extrusion nor a travel move.
			return *this;

		float dx = x - m_current_pos.x();
		float dy = y - m_current_pos.y();
        float len = std::sqrt(dx*dx+dy*dy);
        if (record_length)
            m_used_filament_length += e;

		// Now do the "internal rotation" with respect to the wipe tower center
		Vec2f rotated_current_pos(this->pos_rotated());
		Vec2f rot(this->rotate(Vec2f(x,y)));                               // this is where we want to go

        if (! m_preview_suppressed && e > 0.f && len > 0.f) {
      // Width of a squished extrusion, corrected for the roundings of the squished extrusions.
			// This is left zero if it is a travel move.
      const float area = (m_current_tool < m_filpar.size()) ? m_filpar[m_current_tool].filament_area : m_filpar[0].filament_area;
      float width = e * area / (len * m_layer_height);
			// Correct for the roundings of a squished extrusion.
			width += m_layer_height * float(1. - M_PI / 4.);
			if (m_extrusions.empty() || m_extrusions.back().pos != rotated_current_pos)
				m_extrusions.emplace_back(WipeTower::Extrusion(rotated_current_pos, 0, m_current_tool));
			m_extrusions.emplace_back(WipeTower::Extrusion(rot, width, m_current_tool));
		}

		m_gcode += "G1";
        if (std::abs(rot.x() - rotated_current_pos.x()) > (float)EPSILON)
			m_gcode += set_format_X(rot.x());

        if (std::abs(rot.y() - rotated_current_pos.y()) > (float)EPSILON)
			m_gcode += set_format_Y(rot.y());


		if (e != 0.f)
			m_gcode += set_format_E(e);

		float target_f = (f != 0.f) ? f : m_current_feedrate;
		if (limit_volumetric_flow && e > 0.f && target_f > 0.f && m_current_tool < m_filpar.size()) {
			float e_speed = e / (((len == 0.f) ? std::abs(e) : len) / target_f * 60.f);
			float scale   = std::max(1.f, e_speed / m_filpar[m_current_tool].max_e_speed);
			if (scale > 1.f + 1e-4f)
				f = target_f / scale;
		}
		if (f != 0.f && f != m_current_feedrate)
			m_gcode += set_format_F(f);

        // Append newline if at least one of X,Y,E,F was changed.
        // Otherwise, remove the "G1".
        if (! boost::ends_with(m_gcode, "G1"))
            m_gcode += "\n";
        else
            m_gcode.erase(m_gcode.end()-2, m_gcode.end());

        m_current_pos.x() = x;
        m_current_pos.y() = y;

		// Update the elapsed time with a rough estimate.
        m_elapsed_time += ((len == 0.f) ? std::abs(e) : len) / m_current_feedrate * 60.f;
		return *this;
	}

	WipeTowerWriter2& extrude_explicit(const Vec2f &dest, float e, float f = 0.f, bool record_length = false, bool limit_volumetric_flow = true)
		{ return extrude_explicit(dest.x(), dest.y(), e, f, record_length, limit_volumetric_flow); }

	// Travel to a new XY position. f=0 means use the current value.
	WipeTowerWriter2& travel(float x, float y, float f = 0.f)
		{ return extrude_explicit(x, y, 0.f, f); }

	WipeTowerWriter2& travel(const Vec2f &dest, float f = 0.f) 
		{ return extrude_explicit(dest.x(), dest.y(), 0.f, f); }

    // Fast travel between tower blocks: a short retract, travel speed and a deretract. Without this the
    // oozing filament after CP TOOLCHANGE END catches the tower on the next move.
    WipeTowerWriter2& fast_travel(const Vec2f &dest, float retract_len = 0.4f, float retract_speed = 1800.f, float travel_speed = 30000.f)
    {
        if (retract_len > 0.f)
            load(-retract_len, retract_speed);
        travel(dest, travel_speed);
        if (retract_len > 0.f)
            load(retract_len, retract_speed);
        return *this;
    }

	// Extrude a line from current position to x, y with the extrusion amount given by m_extrusion_flow.
	WipeTowerWriter2& extrude(float x, float y, float f = 0.f)
	{
		float dx = x - m_current_pos.x();
		float dy = y - m_current_pos.y();
        return extrude_explicit(x, y, std::sqrt(dx*dx+dy*dy) * m_extrusion_flow, f, true);
	}

	WipeTowerWriter2& extrude(const Vec2f &dest, const float f = 0.f) 
		{ return extrude(dest.x(), dest.y(), f); }

    WipeTowerWriter2& rectangle(const Vec2f& ld,float width,float height,const float f = 0.f)
    {
        Vec2f corners[4];
        corners[0] = ld;
        corners[1] = ld + Vec2f(width,0.f);
        corners[2] = ld + Vec2f(width,height);
        corners[3] = ld + Vec2f(0.f,height);
        int index_of_closest = 0;
        if (x()-ld.x() > ld.x()+width-x())    // closer to the right
            index_of_closest = 1;
        if (y()-ld.y() > ld.y()+height-y())   // closer to the top
            index_of_closest = (index_of_closest==0 ? 3 : 2);

        travel(corners[index_of_closest].x(), y());      // travel to the closest corner
        travel(x(),corners[index_of_closest].y());

        int i = index_of_closest;
        do {
            ++i;
            if (i==4) i=0;
            extrude(corners[i], f);
        } while (i != index_of_closest);
        return (*this);
    }

    WipeTowerWriter2& rectangle(const WipeTower::box_coordinates& box, const float f = 0.f)
    {
        rectangle(Vec2f(box.ld.x(), box.ld.y()),
                  box.ru.x() - box.lu.x(),
                  box.ru.y() - box.rd.y(), f);
        return (*this);
    }

    WipeTowerWriter2& rectangle_fill_box(const WipeTower::box_coordinates& fill_box,
                                         std::vector<Vec2f>& finish_rect_wipe_path,
                                         const float f = 0.f)
    {
        const float width  = fill_box.rd.x() - fill_box.ld.x();
        const float height = fill_box.ru.y() - fill_box.rd.y();
        if (height > m_line_width - 1e-3f) {
            rectangle(fill_box.ld, width, height, f);
            const Vec2f target = (pos() == fill_box.ld ? fill_box.rd :
                                 (pos() == fill_box.rd ? fill_box.ru :
                                 (pos() == fill_box.ru ? fill_box.lu : fill_box.ld)));
            finish_rect_wipe_path.emplace_back(pos());
            finish_rect_wipe_path.emplace_back(target);
        } else {
            const float y_mid = 0.5f * (fill_box.ld.y() + fill_box.lu.y());
            Vec2f p0(fill_box.ld.x(), y_mid);
            Vec2f p1(fill_box.rd.x(), y_mid);
            if (std::abs(x() - p0.x()) > std::abs(x() - p1.x()))
                std::swap(p0, p1);
            travel(p0.x(), y());
            travel(x(), p0.y());
            extrude(p1, f);
            const Vec2f target = (pos() == p0 ? p1 : p0);
            finish_rect_wipe_path.emplace_back(pos());
            finish_rect_wipe_path.emplace_back(target);
        }
        return *this;
    }

    WipeTowerWriter2& polygon(const Polygon& wall_polygon, const float f = 0.f, float min_straight_len = 5.f)
    {
        if (wall_polygon.points.size() < 3)
            return *this;
        Polylines pls{to_polyline(wall_polygon)};
        generate_path(pls, f, 0.f, 0.f, false, false, min_straight_len);
        return *this;
    }

	WipeTowerWriter2& load(float e, float f = 0.f)
	{
		if (e == 0.f && (f == 0.f || f == m_current_feedrate))
			return *this;
		m_gcode += "G1";
		if (e != 0.f)
			m_gcode += set_format_E(e);
		// Always emit the feedrate together with an extruder-only move. Relying on the modal
		// feedrate is unsafe here: appended raw G-code (toolchange G-code, merged TCRs, a
		// preceding travel) may have changed it without updating m_current_feedrate, which
		// used to turn a retract into a full-speed F30000 move.
		if (f > 0.f)
			m_gcode += set_format_F(f);
		m_gcode += "\n";
		return *this;
	}

	WipeTowerWriter2& retract(float e, float f = 0.f)
		{ return load(-e, f); }

// Loads filament while also moving towards given points in x-axis (x feedrate is limited by cutting the distance short if necessary)
    WipeTowerWriter2& load_move_x_advanced(float farthest_x, float loading_dist, float loading_speed, float max_x_speed = 50.f)
    {
        float time = std::abs(loading_dist / loading_speed); // time that the move must take
        float x_distance = std::abs(farthest_x - x());       // max x-distance that we can travel
        float x_speed = x_distance / time;                   // x-speed to do it in that time

        if (x_speed > max_x_speed) {
            // Necessary x_speed is too high - we must shorten the distance to achieve max_x_speed and still respect the time.
            x_distance = max_x_speed * time;
            x_speed = max_x_speed;
        }

        float end_point = x() + (farthest_x > x() ? 1.f : -1.f) * x_distance;
        return extrude_explicit(end_point, y(), loading_dist, x_speed * 60.f, false, false);
    }

    // Loads filament while also moving towards given point in x-axis. Unlike the previous function, this one respects
    // both the loading_speed and x_speed. Can shorten the move.
    WipeTowerWriter2& load_move_x_advanced_there_and_back(float farthest_x, float e_dist, float e_speed, float x_speed)
    {
        float old_x = x();
        float time = std::abs(e_dist / e_speed); // time that the whole move must take
        float x_max_dist = std::abs(farthest_x - x());       // max x-distance that we can travel
        float x_dist = x_speed * time;                       // totel x-distance to travel during the move
        int n = int(x_dist / (2*x_max_dist) + 1.f);          // how many there and back moves should we do
        float r = 2*n*x_max_dist / x_dist;                   // actual/required dist if the move is not shortened

        float end_point = x() + (farthest_x > x() ? 1.f : -1.f) * x_max_dist / r;
        for (int i=0; i<n; ++i) {
            extrude_explicit(end_point, y(), e_dist/(2.f*n), x_speed * 60.f, false, false);
            extrude_explicit(old_x, y(), e_dist/(2.f*n), x_speed * 60.f, false, false);
        }
        return *this;
    }

	// Elevate the extruder head above the current print_z position.
	WipeTowerWriter2& z_hop(float hop, float f = 0.f)
	{ 
		m_gcode += std::string("G1") + set_format_Z(m_current_z + hop);
		if (f != 0 && f != m_current_feedrate)
			m_gcode += set_format_F(f);
		m_gcode += "\n";
		return *this;
	}

	// Lower the extruder head back to the current print_z position.
	WipeTowerWriter2& z_hop_reset(float f = 0.f) 
		{ return z_hop(0, f); }

	// Move to x1, +y_increment,
	// extrude quickly amount e to x2 with feed f.
	WipeTowerWriter2& ram(float x1, float x2, float dy, float e0, float e, float f)
	{
		extrude_explicit(x1, m_current_pos.y() + dy, e0, f, true, false);
		extrude_explicit(x2, m_current_pos.y(), e, 0.f, true, false);
		return *this;
	}

	// Let the end of the pulled out filament cool down in the cooling tube
	// by moving up and down and moving the print head left / right
	// at the current Y position to spread the leaking material.
	WipeTowerWriter2& cool(float x1, float x2, float e1, float e2, float f)
	{
		extrude_explicit(x1, m_current_pos.y(), e1, f, false, false);
		extrude_explicit(x2, m_current_pos.y(), e2, false, false);
		return *this;
	}

    WipeTowerWriter2& set_tool(size_t tool)
	{
		m_current_tool = tool;
		return *this;
	}

	// Set extruder temperature, don't wait by default.
	WipeTowerWriter2& set_extruder_temp(int temperature, bool wait = false)
	{
        m_gcode += "G4 S0\n"; // to flush planner queue
        m_gcode += "M" + std::to_string(wait ? 109 : 104) + " S" + std::to_string(temperature) + "\n";
        return *this;
    }

    // Wait for a period of time (seconds).
	WipeTowerWriter2& wait(float time)
	{
        if (time==0.f)
            return *this;
        m_gcode += "G4 S" + Slic3r::float_to_string_decimal_point(time, 3) + "\n";
		return *this;
    }

	// Set speed factor override percentage.
	WipeTowerWriter2& speed_override(int speed)
	{
        m_gcode += "M220 S" + std::to_string(speed) + "\n";
		return *this;
    }

	// Let the firmware back up the active speed override value.
	WipeTowerWriter2& speed_override_backup()
    {
        // This is only supported by Prusa at this point (https://github.com/prusa3d/PrusaSlicer/issues/3114)
        if (m_gcode_flavor == gcfMarlinLegacy || m_gcode_flavor == gcfMarlinFirmware)
            m_gcode += "M220 B\n";
		return *this;
    }

	// Let the firmware restore the active speed override value.
	WipeTowerWriter2& speed_override_restore()
	{
        if (m_gcode_flavor == gcfMarlinLegacy || m_gcode_flavor == gcfMarlinFirmware)
            m_gcode += "M220 R\n";
		return *this;
    }

	// Set digital trimpot motor
	WipeTowerWriter2& set_extruder_trimpot(int current)
	{
        if (m_gcode_flavor == gcfKlipper)
            return *this;
        if (m_gcode_flavor == gcfRepRapSprinter || m_gcode_flavor == gcfRepRapFirmware)
            m_gcode += "M906 E";
        else
            m_gcode += "M907 E";
        m_gcode += std::to_string(current) + "\n";
		return *this;
    }

	WipeTowerWriter2& flush_planner_queue()
	{ 
		m_gcode += "G4 S0\n"; 
		return *this;
	}

	// Reset internal extruder counter.
	WipeTowerWriter2& reset_extruder()
	{ 
		m_gcode += "G92 E0\n";
		return *this;
	}

	WipeTowerWriter2& comment_with_value(const char *comment, int value)
    {
        m_gcode += std::string(";") + comment + std::to_string(value) + "\n";
		return *this;
    }


    WipeTowerWriter2& set_fan(unsigned speed)
	{
		if (speed == m_last_fan_speed)
			return *this;
		if (speed == 0)
			m_gcode += "M107\n";
        else
            m_gcode += "M106 S" + std::to_string(unsigned(255.0 * speed / 100.0)) + "\n";
		m_last_fan_speed = speed;
		return *this;
	}

	WipeTowerWriter2& append(const std::string& text) { m_gcode += text; return *this; }

    const std::vector<Vec2f>& wipe_path() const
    {
        return m_wipe_path;
    }

    WipeTowerWriter2& add_wipe_point(const Vec2f& pt)
    {
        m_wipe_path.push_back(rotate(pt));
        return *this;
    }

    WipeTowerWriter2& add_wipe_point(float x, float y)
    {
        return add_wipe_point(Vec2f(x, y));
    }

    WipeTowerWriter2& add_wipe_path(const Polygon& polygon, double wipe_dist)
    {
        if (polygon.points.size() < 2)
            return *this;
        int      closest_idx = polygon.closest_point_index(scaled(m_current_pos));
        Polyline wipe_path   = polygon.split_at_index(closest_idx);
        wipe_path.reverse();
        double remaining = std::max(wipe_dist, 2.0);
        Vec2f  prev_pt   = m_current_pos;
        add_wipe_point(prev_pt);
        for (int i = 0; i < int(wipe_path.size()); ++i) {
            const Vec2f pt  = unscaled<float>(wipe_path[i]);
            const float seg = (pt - prev_pt).norm();
            if (seg <= float(EPSILON))
                continue;
            add_wipe_point(pt);
            remaining -= seg;
            prev_pt = pt;
            if (remaining <= EPSILON)
                break;
        }
        return *this;
    }

    void spiral_flat_ironing(const Vec2f &center, float area, float step_length, float feedrate)
    {
        float edge_length = std::sqrt(area);
        Vec2f box_max     = center + Vec2f{step_length, step_length};
        Vec2f box_min     = center - Vec2f{step_length, step_length};
        int   n           = std::ceil(edge_length / step_length / 2.f);
        if (n <= 0)
            return;
        while (n--) {
            travel(box_max.x(), m_current_pos.y(), feedrate);
            travel(m_current_pos.x(), box_max.y(), feedrate);
            travel(box_min.x(), m_current_pos.y(), feedrate);
            travel(m_current_pos.x(), box_min.y(), feedrate);

            box_max += Vec2f{step_length, step_length};
            box_min -= Vec2f{step_length, step_length};
        }
    }

        	// Extrude with an explicitely provided amount of extrusion.
    WipeTowerWriter2& extrude_arc_explicit(ArcSegment& arc,
                                          float       f             = 0.f,
                                          bool        record_length = false,
                                          LimitFlow   limit_flow    = LimitFlow::LimitPrintFlow)
    {
        float x   = (float) unscale(arc.end_point).x();
        float y   = (float) unscale(arc.end_point).y();
        float len = unscaled<float>(arc.length);
        float e   = len * m_extrusion_flow;
        if (len < (float) EPSILON && e == 0.f && (f == 0.f || f == m_current_feedrate))
            // Neither extrusion nor a travel move.
            return *this;
        if (record_length)
            m_used_filament_length += e;

        // Now do the "internal rotation" with respect to the wipe tower center
        Vec2f rotated_current_pos(this->pos_rotated());
        Vec2f rot(this->rotate(Vec2f(x, y))); // this is where we want to go

        if (!m_preview_suppressed && e > 0.f && len > 0.f) {
#if ENABLE_GCODE_VIEWER_DATA_CHECKING
            change_analyzer_mm3_per_mm(len, e);
#endif // ENABLE_GCODE_VIEWER_DATA_CHECKING
       // Width of a squished extrusion, corrected for the roundings of the squished extrusions.
       // This is left zero if it is a travel move.
            const float area = (m_current_tool < m_filpar.size()) ? m_filpar[m_current_tool].filament_area : m_filpar[0].filament_area;
            float width = e * area / (len * m_layer_height);
            // Correct for the roundings of a squished extrusion.
            width += m_layer_height * float(1. - M_PI / 4.);
            if (m_extrusions.empty() || m_extrusions.back().pos != rotated_current_pos)
                m_extrusions.emplace_back(WipeTower::Extrusion(rotated_current_pos, 0, m_current_tool));
            {
                int n = arc_fit_size;
                for (int j = 0; j < n; j++) {
                    float cur_angle = arc.polar_start_theta + (float) j / n * arc.angle_radians;
                    if (cur_angle > 2 * PI)
                        cur_angle -= 2 * PI;
                    else if (cur_angle < 0)
                        cur_angle += 2 * PI;
                    Point tmp = arc.center + Point{arc.radius * std::cos(cur_angle), arc.radius * std::sin(cur_angle)};
                    m_extrusions.emplace_back(WipeTower::Extrusion(this->rotate(unscaled<float>(tmp)), width, m_current_tool));
                }
                m_extrusions.emplace_back(WipeTower::Extrusion(rot, width, m_current_tool));
            }
        }

        //if (e == 0.f) {
        //    m_gcode += set_travel_acceleration();
        //} else {
        //    m_gcode += set_normal_acceleration();
        //}

        m_gcode += arc.direction == ArcDirection::Arc_Dir_CCW ? "G3" : "G2";
        const Vec2f center_offset = this->rotate(unscaled<float>(arc.center)) - rotated_current_pos;
        m_gcode += set_format_X(rot.x());
        m_gcode += set_format_Y(rot.y());
        m_gcode += set_format_I(center_offset.x());
        m_gcode += set_format_J(center_offset.y());

        if (e != 0.f)
            m_gcode += set_format_E(e);

        if (f != 0.f && f != m_current_feedrate) {
            if (limit_flow != LimitFlow::None) {
                float e_speed = e / (((len == 0.f) ? std::abs(e) : len) / f * 60.f);
                float tmp     = m_filpar[m_current_tool].max_e_speed;
                //if (limit_flow == LimitFlow::LimitRammingFlow)
                //    tmp = m_filpar[m_current_tool].max_e_ramming_speed;
                f /= std::max(1.f, e_speed / tmp);
            }
            m_gcode += set_format_F(f);
        }

        m_current_pos.x() = x;
        m_current_pos.y() = y;

        // Update the elapsed time with a rough estimate.
        m_elapsed_time += ((len == 0.f) ? std::abs(e) : len) / m_current_feedrate * 60.f;
        m_gcode += "\n";
        return *this;
    }

    WipeTowerWriter2& extrude_arc(ArcSegment& arc, float f = 0.f, LimitFlow limit_flow = LimitFlow::LimitPrintFlow)
    {
        return extrude_arc_explicit(arc, f, false, limit_flow);
    }

    void              generate_path(Polylines& pls, float feedrate, float retract_length, float retract_speed, bool used_fillet, bool snap_initial_pos = false, float min_straight_len = 5.f)
    {
        std::vector<Segment> segments;
        std::vector<int>     polyline_start_indices;
        if (m_enable_arc_fitting) {
            for (auto& pl : pls)
                pl.simplify_by_fitting_arc(SCALED_WIPE_TOWER_RESOLUTION);

            for (const auto& pl : pls) {
                if (pl.points.size() < 2)
                    continue;
                const int pl_seg_start = int(segments.size());
                for (int i = 0; i < pl.fitting_result.size(); i++) {
                    if (pl.fitting_result[i].path_type == EMovePathType::Linear_move) {
                        for (int j = pl.fitting_result[i].start_point_index; j < pl.fitting_result[i].end_point_index; j++)
                            segments.push_back({unscaled<float>(pl.points[j]), unscaled<float>(pl.points[j + 1])});
                    } else {
                        int beg = pl.fitting_result[i].start_point_index;
                        int end = pl.fitting_result[i].end_point_index;
                        segments.push_back({unscaled<float>(pl.points[beg]), unscaled<float>(pl.points[end])});
                        segments.back().is_arc     = true;
                        segments.back().arcsegment = pl.fitting_result[i].arc_data;
                    }
                }
                if (int(segments.size()) > pl_seg_start)
                    polyline_start_indices.push_back(pl_seg_start);
            }
            for (auto& pl : pls)
                pl.simplify(SCALED_WIPE_TOWER_RESOLUTION);

        } else {
            // Without arc fitting the fillet arcs are emitted as G1 segments. Collapse the over-dense
            // vertices of the rounded corners first, otherwise every corner contributes ~20 sub-0.2 mm
            // segments that only slow down acceleration and bloat the G-code.
            for (auto& pl : pls)
                pl.simplify(SCALED_WIPE_TOWER_RESOLUTION);

            for (const auto& pl : pls) {
                if (pl.points.size() < 2)
                    continue;
                const int pl_seg_start = int(segments.size());
                for (int i = 0; i < pl.size() - 1; i++) {
                    segments.push_back({unscaled<float>(pl.points[i]), unscaled<float>(pl.points[i + 1])});
                }
                if (int(segments.size()) > pl_seg_start)
                    polyline_start_indices.push_back(pl_seg_start);
            }
        }

        if (segments.empty())
            return;

        const bool is_closed_loop = (polyline_start_indices.size() == 1) && (segments.size() >= 2) &&
                                    ((segments.front().start - segments.back().end).norm() < 0.05f);
        int index_of_closest = 0;
        if (is_closed_loop) {
            index_of_closest = WipeTower::select_closed_loop_start_idx(segments, m_current_pos, min_straight_len);
        } else {
            const bool valid_cur = std::isfinite(m_current_pos.x()) && std::isfinite(m_current_pos.y()) &&
                                   std::abs(m_current_pos.x()) < 1e6f && std::abs(m_current_pos.y()) < 1e6f;
            if (valid_cur && !polyline_start_indices.empty()) {
                float best_dist = std::numeric_limits<float>::max();
                for (int start_idx : polyline_start_indices) {
                    const float d = (segments[start_idx].start - m_current_pos).squaredNorm();
                    if (d < best_dist) {
                        best_dist        = d;
                        index_of_closest = start_idx;
                    }
                }
            } else if (!polyline_start_indices.empty()) {
                index_of_closest = polyline_start_indices.front();
            }
        }
        int i = index_of_closest;
        if (snap_initial_pos && m_extrusions.empty()) {
            // Snap the TCR entry position directly to the first actual perimeter vertex so we never
            // lower Z and deretract at the hollow tower origin (0, 0) before dragging to the wall.
            set_initial_position(segments[i].start, m_wipe_tower_width, m_wipe_tower_depth, m_internal_angle);
        } else {
            // Do not drag the nozzle to the wall start with the melt chamber still pressurized: that
            // wipes the bead off at the seam and leaves a notch for the first extrusion to fill up
            // again. Retract before the positioning move and restore it on arrival.
            const bool retract_before_travel = !m_extrusions.empty() && retract_length > 0.f;
            if (retract_before_travel)
                retract(retract_length, retract_speed);
            travel(segments[i].start); // travel to the closest points
            if (retract_before_travel)
                retract(-retract_length, retract_speed);
        }
        segments[i].is_arc ? extrude_arc(segments[i].arcsegment, feedrate) : extrude(segments[i].end, feedrate);
        do {
            i = (i + 1) % segments.size();
            if (i == index_of_closest)
                break;
            float dx  = segments[i].start.x() - m_current_pos.x();
            float dy  = segments[i].start.y() - m_current_pos.y();
            float len = std::sqrt(dx * dx + dy * dy);
            if (len > EPSILON) {
                if (retract_length > EPSILON)
                    retract(retract_length, retract_speed);
                travel(segments[i].start, 600.);
                if (retract_length > EPSILON)
                    retract(-retract_length, retract_speed);
            }
            segments[i].is_arc ? extrude_arc(segments[i].arcsegment, feedrate) : extrude(segments[i].end, feedrate);
        } while (1);
    }

private:
	Vec2f         m_start_pos;
	Vec2f         m_current_pos;
    std::vector<Vec2f>  m_wipe_path;
	float    	  m_current_z;
	float 	  	  m_current_feedrate;
    size_t        m_current_tool;
	float 		  m_layer_height;
	float         m_line_width = 0.f;
	float 	  	  m_extrusion_flow;
	bool		  m_preview_suppressed;
	std::string   m_gcode;
	std::vector<WipeTower::Extrusion> m_extrusions;
	float         m_elapsed_time;
	float   	  m_internal_angle = 0.f;
	float		  m_y_shift = 0.f;
	float 		  m_wipe_tower_width = 0.f;
	float		  m_wipe_tower_depth = 0.f;
    unsigned      m_last_fan_speed = 0;
    int           current_temp = -1;
    float         m_used_filament_length = 0.f;
    GCodeFlavor   m_gcode_flavor;
    bool          m_enable_arc_fitting = false;
    const std::vector<WipeTower2::FilamentParameters>& m_filpar;

	std::string   set_format_X(float x)
    {
        m_current_pos.x() = x;
        return " X" + Slic3r::float_to_string_decimal_point(x, 3);
	}

	std::string   set_format_Y(float y) {
        m_current_pos.y() = y;
        return " Y" + Slic3r::float_to_string_decimal_point(y, 3);
	}

	std::string   set_format_Z(float z) {
        return " Z" + Slic3r::float_to_string_decimal_point(z, 3);
	}

	std::string   set_format_E(float e) {
        return " E" + Slic3r::float_to_string_decimal_point(e, 4);
	}

	std::string   set_format_F(float f) {
        char buf[64];
        sprintf(buf, " F%d", int(floor(f + 0.5f)));
        m_current_feedrate = f;
        return buf;
	}
    std::string       set_format_I(float i) { return " I" + Slic3r::float_to_string_decimal_point(i, 3); }
    std::string       set_format_J(float j) { return " J" + Slic3r::float_to_string_decimal_point(j, 3); }

	WipeTowerWriter2& operator=(const WipeTowerWriter2 &rhs);

}; // class WipeTowerWriter2



WipeTower::ToolChangeResult WipeTower2::construct_tcr(WipeTowerWriter2& writer,
                                                     bool priming,
                                                     size_t old_tool,
                                                     bool is_finish,
                                                     bool is_contact) const
{
    WipeTower::ToolChangeResult result;
    result.priming      = priming;
    result.initial_tool = int(old_tool);
    result.new_tool     = int(m_current_tool);
    result.print_z      = m_z_pos;
    result.layer_height = m_layer_height;
    result.elapsed_time = writer.elapsed_time();
    result.start_pos    = writer.start_pos_rotated();
    result.end_pos      = priming ? writer.pos() : writer.pos_rotated();
    result.gcode        = std::move(writer.gcode());
    result.extrusions   = std::move(writer.extrusions());
    result.wipe_path    = std::move(writer.wipe_path());
    result.is_finish_first = is_finish;
    result.is_contact = is_contact;
    // ORCA: Always initialize the tool_change_start_pos with a valid position
    // to avoid undefined variable travel on X in Gcode.cpp function std::string WipeTowerIntegration::post_process_wipe_tower_moves
    result.tool_change_start_pos = result.start_pos;  // always valid fallback

    return result;
}



WipeTower2::WipeTower2(const PrintConfig& config, const PrintRegionConfig& default_region_config,int plate_idx, Vec3d plate_origin, const std::vector<std::vector<float>>& wiping_matrix, size_t initial_tool) :
    m_semm(config.single_extruder_multi_material.value),
    m_enable_filament_ramming(config.enable_filament_ramming.value),
    m_wipe_tower_filament(config.wipe_tower_filament.value),
    m_wipe_tower_pos(config.wipe_tower_x.get_at(plate_idx), config.wipe_tower_y.get_at(plate_idx)),
    m_wipe_tower_width(float(config.prime_tower_width)),
    m_wipe_tower_rotation_angle(float(config.wipe_tower_rotation_angle)),
    m_wipe_tower_brim_width(float(config.prime_tower_brim_width)),
    m_wipe_tower_cone_angle(float(config.wipe_tower_cone_angle)),
    m_extra_flow(float(config.wipe_tower_extra_flow/100.)),
    m_extra_spacing_wipe(float(config.wipe_tower_extra_spacing/100. * config.wipe_tower_extra_flow/100.)),
    m_extra_spacing_ramming(float(config.wipe_tower_extra_spacing/100.)),
    m_prime_tower_infill_gap(std::max(1.f, float(config.prime_tower_infill_gap.value / 100.0))),
    m_prime_tower_line_width(std::max(0.f, float(config.prime_tower_line_width.value))),
    m_wipe_tower_ramming_width_ratio(float(config.wipe_tower_ramming_width_ratio / 100.)),
    m_wipe_tower_enable_pressure_advance(config.wipe_tower_enable_pressure_advance.value),
    m_wipe_tower_follow_filament_pressure_advance(config.wipe_tower_follow_filament_pressure_advance.value),
    m_wipe_tower_ramming_pressure_advance(float(config.wipe_tower_ramming_pressure_advance.value)),
    m_y_shift(0.f),
    m_z_pos(0.f),
    m_bridging(float(config.wipe_tower_bridging)),
    m_no_sparse_layers(config.wipe_tower_no_sparse_layers),
    m_gcode_flavor(config.gcode_flavor),
    m_travel_speed(config.travel_speed),
    m_infill_speed(default_region_config.sparse_infill_speed),
    m_perimeter_speed(default_region_config.inner_wall_speed),
    m_current_tool(initial_tool),
    wipe_volumes(wiping_matrix), m_wipe_tower_max_purge_speed(float(config.wipe_tower_max_purge_speed)),
    m_enable_arc_fitting(config.enable_arc_fitting), 
    m_used_fillet(config.wipe_tower_fillet_wall), 
    m_rib_width(config.wipe_tower_rib_width), 
    m_extra_rib_length(config.wipe_tower_extra_rib_length),
    m_wall_type((int)config.wipe_tower_wall_type),
    m_use_gap_wall(config.prime_tower_skip_points.value),
    m_line_ironing(config.prime_tower_skip_points.value),
    m_flat_ironing(config.prime_tower_flat_ironing.value && config.prime_tower_skip_points.value),
    m_enable_tower_interface_features(config.enable_tower_interface_features.value),
    m_enable_tower_interface_cooldown_during_tower(config.enable_tower_interface_cooldown_during_tower.value),
    m_per_nozzle_tower_params(multi_nozzle_diameter_mode_enabled(config))
{
    m_z_offset = float(config.z_offset.value);
    {
        double cfg_wipe_speed = std::max(10.0, default_region_config.wipe_speed.get_abs_value(double(config.travel_speed.value)));
        if (m_wipe_tower_max_purge_speed > WT_EPSILON)
            cfg_wipe_speed = std::min(cfg_wipe_speed, double(m_wipe_tower_max_purge_speed));
        m_wipe_speed = float(cfg_wipe_speed);
    }
    // Read absolute value of first layer speed, if given as percentage,
    // it is taken over following default. Speeds from config are not
    // easily accessible here.
    const float default_speed = 60.f;
    m_first_layer_speed = config.initial_layer_speed;
    if (m_first_layer_speed == 0.f) // just to make sure autospeed doesn't break it.
        m_first_layer_speed = default_speed / 2.f;

    // Autospeed may be used...
    if (m_infill_speed == 0.f)
        m_infill_speed = 80.f;
    if (m_perimeter_speed == 0.f)
        m_perimeter_speed = 80.f;


    // If this is a single extruder MM printer, we will use all the SE-specific config values.
    // Otherwise, the defaults will be used to turn off the SE stuff.
    if (m_semm) {
        m_cooling_tube_retraction = float(config.cooling_tube_retraction);
        m_cooling_tube_length     = float(config.cooling_tube_length);
        m_parking_pos_retraction  = float(config.parking_pos_retraction);
        m_extra_loading_move      = float(config.extra_loading_move);
        m_set_extruder_trimpot    = config.high_current_on_filament_swap;
    }

    m_is_mk4mmu3 = boost::icontains(config.printer_notes.value, "PRINTER_MODEL_MK4") && boost::icontains(config.printer_notes.value, "MMU");

    // Calculate where the priming lines should be - very naive test not detecting parallelograms etc.
    const std::vector<Vec2d>& bed_points = config.printable_area.values;
    BoundingBoxf bb(bed_points);
    m_bed_width = float(bb.size().x());
    m_bed_shape = (bed_points.size() == 4 ? RectangularBed : CircularBed);

    if (m_bed_shape == CircularBed) {
        // this may still be a custom bed, check that the points are roughly on a circle
        double r2 = std::pow(m_bed_width/2., 2.);
        double lim2 = std::pow(m_bed_width/10., 2.);
        Vec2d center = bb.center();
        for (const Vec2d& pt : bed_points)
            if (std::abs(std::pow(pt.x()-center.x(), 2.) + std::pow(pt.y()-center.y(), 2.) - r2) > lim2) {
                m_bed_shape = CustomBed;
                break;
            }
    }

    m_bed_bottom_left = m_bed_shape == RectangularBed
                  ? Vec2f(bed_points.front().x(), bed_points.front().y())
                  : Vec2f::Zero();
    if (bed_points.size() >= 3)
        m_bed_polygon = Polygon::new_scale(bed_points);
}



void WipeTower2::set_extruder(size_t idx, const PrintConfig& config)
{
    //while (m_filpar.size() < idx+1)   // makes sure the required element is in the vector
    m_filpar.push_back(FilamentParameters());

    m_filpar[idx].material = config.filament_type.get_at(idx);
    if (m_filament_categories.size() <= idx)
        m_filament_categories.resize(idx + 1, 0);
    m_filament_categories[idx] = config.filament_adhesiveness_category.values.empty()
        ? 0
        : config.filament_adhesiveness_category.get_at(idx);
    if (m_wipe_tower_filament > 0)
        m_filpar[idx].is_soluble = (idx != size_t(m_wipe_tower_filament - 1));
    else
        m_filpar[idx].is_soluble = config.filament_soluble.get_at(idx);
    m_filpar[idx].temperature = config.nozzle_temperature.get_at(idx);
    m_filpar[idx].first_layer_temperature = config.nozzle_temperature_initial_layer.get_at(idx);
    m_filpar[idx].filament_minimal_purge_on_wipe_tower = config.filament_minimal_purge_on_wipe_tower.get_at(idx);
    {
        int interface_temp = config.filament_tower_interface_print_temp.get_at(idx);
        if (interface_temp == -1)
            interface_temp = config.nozzle_temperature_range_high.get_at(idx);
        m_filpar[idx].interface_print_temperature = interface_temp;
    }
    m_filpar[idx].tower_interface_pre_extrusion_dist = config.filament_tower_interface_pre_extrusion_dist.get_at(idx);
    m_filpar[idx].tower_interface_pre_extrusion_length = config.filament_tower_interface_pre_extrusion_length.get_at(idx);
    m_filpar[idx].tower_ironing_area = config.filament_tower_ironing_area.get_at(idx);
    m_filpar[idx].tower_interface_purge_length = config.filament_tower_interface_purge_volume.get_at(idx);
    m_filpar[idx].pressure_advance_enabled = config.enable_pressure_advance.get_at(idx);
    m_filpar[idx].pressure_advance = float(config.pressure_advance.get_at(idx));

    // If this is a single extruder MM printer, we will use all the SE-specific config values.
    // Otherwise, the defaults will be used to turn off the SE stuff.
    if (m_semm) {
        m_filpar[idx].loading_speed           = float(config.filament_loading_speed.get_at(idx));
        m_filpar[idx].loading_speed_start     = float(config.filament_loading_speed_start.get_at(idx));
        m_filpar[idx].unloading_speed         = float(config.filament_unloading_speed.get_at(idx));
        m_filpar[idx].unloading_speed_start   = float(config.filament_unloading_speed_start.get_at(idx));
        m_filpar[idx].delay                   = float(config.filament_toolchange_delay.get_at(idx));
        m_filpar[idx].cooling_moves           = config.filament_cooling_moves.get_at(idx);
        m_filpar[idx].cooling_initial_speed   = float(config.filament_cooling_initial_speed.get_at(idx));
        m_filpar[idx].cooling_final_speed     = float(config.filament_cooling_final_speed.get_at(idx));
        m_filpar[idx].filament_stamping_loading_speed     = float(config.filament_stamping_loading_speed.get_at(idx));
        m_filpar[idx].filament_stamping_distance          = float(config.filament_stamping_distance.get_at(idx));
    }

    m_filpar[idx].filament_area = float((M_PI/4.f) * pow(config.filament_diameter.get_at(idx), 2)); // all extruders are assumed to have the same filament diameter at this point
    // Multi-diameter: the tower must ram and wipe with the nozzle that actually prints this filament
    // (per filament override -> filament map -> extruder nozzle), not with the extruder array slot.
    float nozzle_diameter = nozzle_diameter_for_filament(config, unsigned(idx) + 1);
    if (nozzle_diameter <= 0.f)
        nozzle_diameter = float(config.nozzle_diameter.get_at(idx));
    m_filpar[idx].nozzle_diameter = nozzle_diameter;

    float max_vol_speed = float(config.filament_max_volumetric_speed.get_at(idx));
    if (max_vol_speed!= 0.f)
        m_filpar[idx].max_e_speed = (max_vol_speed / filament_area());

    // The tower shares one extrusion width across all filaments. Use the narrowest nozzle actually
    // printing it, otherwise a line planned for a 0.4/0.6 nozzle cannot be laid down by a 0.2 nozzle.
    m_min_nozzle_diameter = m_min_nozzle_diameter <= 0.f ? nozzle_diameter :
                                                                  std::min(m_min_nozzle_diameter, nozzle_diameter);
    m_max_nozzle_diameter = std::max(m_max_nozzle_diameter, nozzle_diameter);
    // Layout reference width: the widest participating nozzle. The strips keep a fixed inset based on it;
    // every tool's own width is used for the actual bead and for its planned strip depth.
    m_plan_perimeter_width = std::max(m_plan_perimeter_width, tower_line_width_for_diameter(nozzle_diameter));
    m_mixed_diameter = m_max_nozzle_diameter > m_min_nozzle_diameter + WT_EPSILON;

    if (m_semm) {
        std::istringstream stream{config.filament_ramming_parameters.get_at(idx)};
        float speed = 0.f;
        stream >> m_filpar[idx].ramming_line_width_multiplicator >> m_filpar[idx].ramming_step_multiplicator;
        m_filpar[idx].ramming_line_width_multiplicator /= 100;
        m_filpar[idx].ramming_step_multiplicator /= 100;
        while (stream >> speed)
            m_filpar[idx].ramming_speed.push_back(speed);
        // ramming_speed now contains speeds to be used for every 0.25s piece of the ramming line.
        // This allows to have the ramming flow variable. The 0.25s value is how it is saved in config
        // and the same time step has to be used when the ramming is performed.
    } else {
        // We will use the same variables internally, but the correspondence to the configuration options will be different.
        float vol  = config.filament_multitool_ramming_volume.get_at(idx);
        float flow = config.filament_multitool_ramming_flow.get_at(idx);
        m_filpar[idx].multitool_ramming = config.filament_multitool_ramming.get_at(idx) && vol > 0.f && flow > 0.f;
        m_filpar[idx].ramming_line_width_multiplicator = 2.;
        m_filpar[idx].ramming_step_multiplicator = 1.;

        // Now the ramming speed vector. In this case it contains just one value (flow).
        // The time is calculated and saved separately. This is here so that the MM ramming
        // is not limited by the 0.25s granularity - it is not possible to create a SEMM-style
        // ramming_speed vector that would respect both the volume and flow (because of 
        // rounding issues with small volumes and high flow).
        m_filpar[idx].ramming_speed.push_back(flow);
        m_filpar[idx].multitool_ramming_time = flow > 0.f ? vol/flow : 0.f;
    }

    m_used_filament_length.resize(std::max(m_used_filament_length.size(), idx + 1)); // makes sure that the vector is big enough so we don't have to check later
    m_tool_appeared.resize(std::max(m_tool_appeared.size(), idx + 1), 0);

    m_filpar[idx].retract_length      = config.retraction_length.get_at(idx);
    m_filpar[idx].retract_speed       = config.retraction_speed.get_at(idx);
    m_filpar[idx].wipe_dist           = config.wipe_distance.get_at(idx);
    m_filpar[idx].wipe_enabled        = config.wipe.get_at(idx);
    m_filpar[idx].retract_before_wipe = std::clamp(float(config.retract_before_wipe.get_at(idx) * 0.01), 0.f, 1.f);
    m_filpar[idx].deretract_speed     = config.deretraction_speed.get_at(idx);
}

void WipeTower2::set_tower_nozzle_diameter(float diameter)
{
    if (diameter > 0.f) {
        m_min_nozzle_diameter      = diameter;
        m_tower_grid_nozzle_diameter = diameter;
        // The layout reference stays the widest configured nozzle (set in set_extruder()); only the
        // mixed-diameter flag depends on the used set.
        m_mixed_diameter = m_max_nozzle_diameter > diameter + WT_EPSILON;
    }
}

void WipeTower2::set_use_bambu_blocks(bool enable)
{
    m_use_bambu_blocks = enable;
}

float WipeTower2::tower_line_width_for_diameter(float diameter) const
{
    const float fallback = m_prime_tower_line_width > WT_EPSILON
        ? m_prime_tower_line_width
        : diameter * Width_To_Nozzle_Ratio;
    if (m_per_nozzle_tower_params) {
        const float w = float(multi_nozzle_prime_tower_line_width(diameter, m_prime_tower_line_width));
        return w > WT_EPSILON ? w : diameter * Width_To_Nozzle_Ratio;
    }
    return fallback;
}

float WipeTower2::capped_wall_grid_width(size_t tool) const
{
    const float w = tool_line_width(tool);
    if (m_multi_diameter_print && !m_semm)
        return std::min(w, std::max(0.50f, tool_nozzle_diameter(tool)));
    return w;
}

float WipeTower2::outer_wall_width_for_plan_layer(int layer_id, float slab_h) const
{
    if (!m_use_bambu_blocks || m_semm)
        return plan_width();
    const float max_upper_cap = std::max(0.50f, m_max_nozzle_diameter);
    const float upper_w       = m_multi_diameter_print ? std::min(plan_width(), max_upper_cap) : plan_width();
    if (m_plan.empty() || layer_id < 0 || size_t(layer_id) >= m_plan.size())
        return upper_w;
    const int   wall_all  = get_wall_filament_for_all_layer();
    const int   wall_tool = (wall_all >= 0) ? wall_all : int(m_current_tool);
    const float max_bed_h = max_layer_height_for_filament(wall_tool);
    const float z_bot     = m_plan[layer_id].z - slab_h;
    if (double(z_bot) < tower_bed_z() + double(max_bed_h) - double(WT_EPSILON))
        return std::max(plan_width(), upper_w);
    return upper_w;
}

float WipeTower2::outer_wall_width_for_z_span(float z_bot, float z_top) const
{
    if (!m_use_bambu_blocks || m_semm)
        return plan_width();
    if (m_plan.empty() || m_wall_slab_height.size() != m_plan.size() || m_wall_reserved.size() != m_plan.size())
        return plan_width();

    const int wall_all = get_wall_filament_for_all_layer();
    float     max_w    = 0.f;
    for (int lid = 0; lid < int(m_plan.size()); ++lid) {
        if (layer_is_skipped(lid) || m_wall_reserved[lid])
            continue;
        const float wh    = m_wall_slab_height[lid] > 0.f ? m_wall_slab_height[lid] : layer_slab_height(lid, m_plan[lid].height);
        const float w_top = m_plan[lid].z;
        const float w_bot = w_top - wh;
        if (std::min(z_top, w_top) - std::max(z_bot, w_bot) <= WT_EPSILON)
            continue;
        int wt = (size_t(lid) < m_wall_filament.size() && m_wall_filament[lid] >= 0)
            ? m_wall_filament[lid]
            : get_wall_filament_for_layer(m_plan[lid], lid, wall_all);
        if (wt < 0)
            wt = loaded_filament(lid);
        if (wt < 0)
            wt = int(m_current_tool);
        const bool wall_first = std::abs(double(w_bot) - tower_bed_z()) < double(WT_EPSILON);
        const float w = wall_first ? tool_line_width(size_t(std::max(0, wt))) : capped_wall_grid_width(size_t(std::max(0, wt)));
        max_w = std::max(max_w, w);
    }
    return max_w > WT_EPSILON ? max_w : plan_width();
}

void WipeTower2::set_per_nozzle_tower_params(bool per_nozzle)
{
    m_per_nozzle_tower_params = per_nozzle;
    if (!m_filpar.empty()) {
        float max_width = 0.f;
        for (const auto &fp : m_filpar) {
            if (fp.nozzle_diameter > WT_EPSILON)
                max_width = std::max(max_width, tower_line_width_for_diameter(fp.nozzle_diameter));
        }
        if (max_width > WT_EPSILON)
            m_plan_perimeter_width = max_width;
        if (m_min_nozzle_diameter > 0.f)
            m_perimeter_width = tower_line_width_for_diameter(m_min_nozzle_diameter);
    }
}



// Returns gcode to prime the nozzles at the front edge of the print bed.
std::vector<WipeTower::ToolChangeResult> WipeTower2::prime(
	// print_z of the first layer.
	float 						initial_layer_print_height, 
	// Extruder indices, in the order to be primed. The last extruder will later print the wipe tower brim, print brim and the object.
	const std::vector<unsigned int> &tools,
	// If true, the last priming are will be the same as the other priming areas, and the rest of the wipe will be performed inside the wipe tower.
	// If false, the last priming are will be large enough to wipe the last extruder sufficiently.
    bool 						/*last_wipe_inside_wipe_tower*/)
{
    if (tools.empty())
        return {};
    // Multi nozzle diameter: the layout reference must come from the nozzles that actually print this
    // tower, not from unused filament slots. Prime is the first call that knows the used tool set.
    {
        float used_max_nozzle = 0.f;
        float used_min_nozzle = 0.f;
        float used_max_width  = 0.f;
        for (unsigned int tool : tools) {
            if (tool >= m_filpar.size())
                continue;
            const float diameter = m_filpar[tool].nozzle_diameter;
            if (diameter <= 0.f)
                continue;
            used_max_nozzle = std::max(used_max_nozzle, diameter);
            used_min_nozzle = used_min_nozzle <= 0.f ? diameter : std::min(used_min_nozzle, diameter);
            used_max_width  = std::max(used_max_width, tower_line_width_for_diameter(diameter));
        }
        if (used_max_nozzle > 0.f) {
            m_max_nozzle_diameter     = used_max_nozzle;
            m_min_nozzle_diameter     = used_min_nozzle;
            m_plan_perimeter_width    = used_max_width;
            m_mixed_diameter          = used_max_nozzle > used_min_nozzle + WT_EPSILON;
        }
    }
    // Prime with the narrowest nozzle's width: the priming lines are printed by every tool, so they must
    // be printable by the finest one. Planning switches to the widest width in plan_toolchange().
    if (m_min_nozzle_diameter > 0.f)
        m_perimeter_width = tower_line_width_for_diameter(m_min_nozzle_diameter);
	this->set_layer(initial_layer_print_height, initial_layer_print_height, tools.size(), true, false);
	m_current_tool 		= tools.front();
    
    // The Prusa i3 MK2 has a working space of [0, -2.2] to [250, 210].
    // Due to the XYZ calibration, this working space may shrink slightly from all directions,
    // therefore the homing position is shifted inside the bed by 0.2 in the firmware to [0.2, -2.0].
//	WipeTower::box_coordinates cleaning_box(xy(0.5f, - 1.5f), m_wipe_tower_width, wipe_area);

    float prime_section_width = std::min(0.9f * m_bed_width / tools.size(), 60.f);
    WipeTower::box_coordinates cleaning_box(Vec2f(0.02f * m_bed_width, 0.01f + m_perimeter_width/2.f), prime_section_width, 100.f);
    if (m_bed_shape == CircularBed) {
        cleaning_box = WipeTower::box_coordinates(Vec2f(0.f, 0.f), prime_section_width, 100.f);
        float total_width_half = tools.size() * prime_section_width / 2.f;
        cleaning_box.translate(-total_width_half, -std::sqrt(std::max(0.f, std::pow(m_bed_width/2, 2.f) - std::pow(1.05f * total_width_half, 2.f))));
    }
    else
        cleaning_box.translate(m_bed_bottom_left);

    std::vector<WipeTower::ToolChangeResult> results;

    // Iterate over all priming toolchanges and push respective ToolChangeResults into results vector.
    for (size_t idx_tool = 0; idx_tool < tools.size(); ++ idx_tool) {
        size_t old_tool = m_current_tool;
        const unsigned int tool = tools[idx_tool];
        // Multi nozzle diameter: each priming strip is laid with its own tool's width and flow.
        m_perimeter_width = tool_line_width(tool);
        m_extrusion_flow  = tool_extrusion_flow(tool, m_layer_height);

        WipeTowerWriter2 writer(m_layer_height, m_perimeter_width, m_gcode_flavor, m_filpar, m_enable_arc_fitting);
        writer.set_extrusion_flow(m_extrusion_flow)
              .set_z(m_z_pos + m_z_offset)
              .set_initial_tool(m_current_tool);

        // This is the first toolchange - initiate priming
        if (idx_tool == 0) {
            writer.append(";--------------------\n"
                          "; CP PRIMING START\n")
                  .append(";--------------------\n")
                  .speed_override_backup()
                  .speed_override(100)
                  .set_initial_position(Vec2f::Zero())	// Always move to the starting position
                  .travel(cleaning_box.ld, 7200);
            if (m_set_extruder_trimpot)
                writer.set_extruder_trimpot(750); 			// Increase the extruder driver current to allow fast ramming.
        }
        else
            writer.set_initial_position(results.back().end_pos);


        m_left_to_right = true;
        toolchange_Change(writer, tool, m_filpar[tool].material); // Select the tool, set a speed override for soluble and flex materials.
        toolchange_Load(writer, cleaning_box); // Prime the tool.
        if (idx_tool + 1 == tools.size()) {
            // Last tool should not be unloaded, but it should be wiped enough to become of a pure color.
            const unsigned int prev_tool = idx_tool > 0 ? tools[idx_tool - 1] : tool;
            const float        last_wipe = (prev_tool < wipe_volumes.size() && tool < wipe_volumes[prev_tool].size())
                                               ? wipe_volumes[prev_tool][tool]
                                               : 0.f;
            toolchange_Wipe(writer, cleaning_box, last_wipe, false);
        } else {
            // Ram the hot material out of the melt zone, retract the filament into the cooling tubes and let it cool.
            //writer.travel(writer.x(), writer.y() + m_perimeter_width, 7200);
            toolchange_Wipe(writer, cleaning_box , 20.f, false);
            WipeTower::box_coordinates box = cleaning_box;
            box.translate(0.f, writer.y() - cleaning_box.ld.y() + m_perimeter_width);
            toolchange_Unload(writer, box , m_filpar[m_current_tool].material, m_filpar[m_current_tool].first_layer_temperature, m_filpar[tools[idx_tool + 1]].first_layer_temperature);
            cleaning_box.translate(prime_section_width, 0.f);
            writer.travel(cleaning_box.ld, 7200);
        }
        ++ m_num_tool_changes;


        // Ask our writer about how much material was consumed:
        if (m_current_tool < m_used_filament_length.size())
            m_used_filament_length[m_current_tool] += writer.get_and_reset_used_filament_length();

        // This is the last priming toolchange - finish priming
        if (idx_tool+1 == tools.size()) {
            // Reset the extruder current to a normal value.
            if (m_set_extruder_trimpot)
                writer.set_extruder_trimpot(550);
            writer.speed_override_restore()
                  .feedrate(m_travel_speed * 60.f)
                  .flush_planner_queue()
                  .reset_extruder()
                  .append("; CP PRIMING END\n"
                          ";------------------\n"
                          "\n\n");
        }

        results.emplace_back(construct_tcr(writer, true, old_tool, true, false));
    }

    m_old_temperature = -1; // If the priming is turned off in config, the temperature changing commands will not actually appear
                            // in the output gcode - we should not remember emitting them (we will output them twice in the worst case)

	return results;
}

WipeTower::ToolChangeResult WipeTower2::tool_change(size_t tool)
{
    if (m_use_bambu_blocks)
        return tool_change_bambu(tool, false, false, m_active_local_z_tool_change);

    size_t old_tool = m_current_tool;
    // Retraction state left behind at the end of this TCR; -1 means "unknown / leave as is".
    float end_retracted = -1.f;

    // Multi nozzle diameter: ramming uses the old nozzle's width, the purge wipe the new one, and the
    // layer is built as k vertical sub-passes when it is thicker than the new nozzle's maximum bead.
    const size_t new_tool    = tool != (unsigned int)(-1) ? tool : old_tool;
    // First-appearance priming is now handled by GCodeWriter::set_idle_extruders_retracted_for_toolchange
    // + gcodegen.unretract() (G1 E<retract_length_toolchange>), so do not add extra wipe priming here.
    if (new_tool < m_tool_appeared.size())
        m_tool_appeared[new_tool] = 1;
    const float first_wipe_extra = 0.f;
    const float  saved_width = m_perimeter_width;
    const float  saved_height = m_layer_height;
    const float  saved_flow   = m_extrusion_flow;
    const float  layer_top    = m_z_pos;
    const float  layer_height = m_layer_height;
    m_perimeter_width = tool_line_width(new_tool);

    float wipe_area = 0.f;
	float wipe_volume = 0.f;
    bool interface_layer = m_enable_tower_interface_features && m_current_layer_has_interface;
	
	// Finds this toolchange info
	if (tool != (unsigned int)(-1))
	{
        if (m_active_local_z_tool_change != nullptr && m_active_local_z_tool_change->new_tool == tool) {
            wipe_volume = m_active_local_z_tool_change->wipe_volume;
            wipe_area   = m_active_local_z_tool_change->required_depth;
        } else {
            for (const auto &b : m_layer_info->tool_changes)
                if ( b.new_tool == tool ) {
                    wipe_volume = b.wipe_volume;
                    wipe_area = b.required_depth;
                    break;
                }
        }
	}
	else {
		// Otherwise we are going to Unload only. And m_layer_info would be invalid.
	}
    if (interface_layer && tool != (unsigned int)(-1) && tool < m_filpar.size()) {
        float extra_purge_length = m_filpar[tool].tower_interface_purge_length;
        if (extra_purge_length > 0.f) {
            wipe_volume += extra_purge_length * m_filpar[tool].filament_area;
        }
    }

    // Keep the purge strips inside the planned shell band: a fine tool must not start its strip closer to
    // the tower edge than the widest nozzle's shell inset. The X inset matches the planning usable width
    // (tower - 2 * plan_width), so the generated rows consume the reserved strip depth.
    const float box_inset_x = plan_width();
    const float box_inset_y = plan_width();
    WipeTower::box_coordinates cleaning_box(
		Vec2f(box_inset_x, box_inset_y),
		m_wipe_tower_width - 2.f * box_inset_x,
        (tool != (unsigned int)(-1) ? wipe_area + m_depth_traversed
                                    : m_wipe_tower_depth - box_inset_y));

	WipeTowerWriter2 writer(m_layer_height, m_perimeter_width, m_gcode_flavor, m_filpar, m_enable_arc_fitting);
	writer.set_extrusion_flow(m_extrusion_flow)
		.set_z(m_z_pos + m_z_offset)
		.set_initial_tool(m_current_tool)
        .set_y_shift(m_y_shift + (tool!=(unsigned int)(-1) && (m_current_shape == SHAPE_REVERSED) ? m_layer_info->depth - m_layer_info->toolchanges_depth(): 0.f))
		.append(";--------------------\n"
				"; CP TOOLCHANGE START\n");

    if (tool != (unsigned)(-1)){
        writer.comment_with_value(" toolchange #", m_num_tool_changes + 1); // the number is zero-based
        writer.append(std::string("; material : " + (m_current_tool < m_filpar.size() ? m_filpar[m_current_tool].material : "(NONE)") + " -> " + m_filpar[tool].material + "\n").c_str())
            .append(";--------------------\n");
        writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_Start) + "\n");
    }

    writer.speed_override_backup();
	writer.speed_override(100);

	Vec2f initial_position = cleaning_box.ld + Vec2f(0.f, m_depth_traversed);
    writer.set_initial_position(initial_position, m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);

    // Increase the extruder driver current to allow fast ramming.
	if (m_set_extruder_trimpot)
		writer.set_extruder_trimpot(750);

    // Ram the hot material out of the melt zone, retract the filament into the cooling tubes and let it cool.
    if (tool != (unsigned int)-1){ 			// This is not the last change.
        auto new_tool_temp = is_effective_first_layer() ? m_filpar[tool].first_layer_temperature : m_filpar[tool].temperature;
        // Ramming is done by the old nozzle; its planned depth used the old tool's line width.
        m_perimeter_width = tool_line_width(old_tool);
        m_extrusion_flow  = tool_extrusion_flow(old_tool, layer_height);
        writer.set_extrusion_flow(m_extrusion_flow);
        toolchange_Unload(writer, cleaning_box, m_filpar[m_current_tool].material,
                          (is_effective_first_layer() ? m_filpar[m_current_tool].first_layer_temperature : m_filpar[m_current_tool].temperature),
                          new_tool_temp);
        toolchange_Change(writer, tool, m_filpar[tool].material); // Change the tool, set a speed override for soluble and flex materials.
        m_perimeter_width = tool_line_width(new_tool);
        m_extrusion_flow  = tool_extrusion_flow(new_tool, layer_height);
        writer.set_extrusion_flow(m_extrusion_flow);
        toolchange_Load(writer, cleaning_box);
        // Ramming leaves the nozzle one row above the strip start ("a bit down the road"), which the
        // back-off below compensates. Without ramming the unload/load block did not move the nozzle at all:
        // start the strip at the cleaning box origin, half a bead above the reserved depth, exactly as
        // make_toolchange() planned it. Reusing the ramming offset shifted every purge row upwards by more
        // than half a line width (the offset was even computed with the old tool's width) and pushed the
        // last row into the sparse fill.
        const bool do_ramming = (m_semm && m_enable_filament_ramming) || m_filpar[old_tool].multitool_ramming;
        if (do_ramming)
            writer.fast_travel(Vec2f(writer.x(), writer.y() - tool_line_width(old_tool)));
        else
            writer.fast_travel(Vec2f(cleaning_box.ld.x(),
                                     cleaning_box.ld.y() + m_depth_traversed + 0.5f * m_perimeter_width * m_extra_flow));
        int base_temp = is_effective_first_layer() ? m_filpar[tool].first_layer_temperature : m_filpar[tool].temperature;
        if (interface_layer) {
            int interface_temp = m_filpar[tool].interface_print_temperature;
            if (interface_temp > 0 && interface_temp != base_temp)
                writer.set_extruder_temp(interface_temp, true);
            if (m_enable_tower_interface_cooldown_during_tower && interface_temp > 0 && interface_temp != base_temp)
                writer.set_extruder_temp(base_temp, false);
            float pre_dist = m_filpar[tool].tower_interface_pre_extrusion_dist;
            float pre_len = m_filpar[tool].tower_interface_pre_extrusion_length;
            if (pre_dist > 0.f && pre_len > 0.f) {
                float target_x = writer.x() + pre_dist;
                target_x = std::max(cleaning_box.ld.x(), std::min(cleaning_box.rd.x(), target_x));
                writer.extrude_explicit(target_x, writer.y(), pre_len, 600.f);
            }
        }
        // Multi nozzle diameter: build the purge as k vertical passes inside the same XY strip. Each pass
        // uses h_sub and volume/k, so the planned wipe length (and the strip depth) stays unchanged and
        // all passes end flush with the tower layer top.
        const int   subpasses  = tool_subpass_count(new_tool, layer_height);
        const float sub_height = layer_height / float(subpasses);
        const float z_base     = layer_top - layer_height;
        const bool  saved_left_to_right = m_left_to_right;
        // The wipe starts where the unload/load left the nozzle, not at the strip start (that part is
        // occupied by ramming). Reuse the same physical start point for every sub-pass.
        const Vec2f wipe_start_pos = writer.pos();
        m_layer_top_z   = layer_top;
        m_subpass_count = subpasses;
        for (m_subpass_index = 0; m_subpass_index < subpasses; ++m_subpass_index) {
            m_layer_height   = sub_height;
            m_extrusion_flow = tool_extrusion_flow(new_tool, sub_height);
            m_z_pos          = subpass_is_last() ? layer_top : z_base + sub_height * float(m_subpass_index + 1);
            // Each pass must fill the strip the same way as the single-pass version did.
            m_left_to_right  = saved_left_to_right;
            // Same strip, same start point, layer top first so the nozzle never crosses printed material low.
            writer.travel_z(layer_top + m_z_offset);
            writer.set_initial_position(initial_position, m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);
            writer.travel_absolute(wipe_start_pos, m_travel_speed * 60.f);
            writer.travel_z(m_z_pos + m_z_offset)
                  .change_analyzer_layer_height(sub_height)
                  .change_analyzer_line_width(m_perimeter_width);
            toolchange_Wipe(writer, cleaning_box, wipe_volume / float(subpasses), interface_layer,
                            m_subpass_index == 0 ? first_wipe_extra : 0.f);     // Wipe the newly loaded filament until the end of the assigned wipe area.
        }
        m_layer_height   = layer_height;
        m_extrusion_flow = saved_flow;
        m_z_pos          = layer_top;
        m_subpass_index  = 0;
        m_subpass_count  = 1;
        writer.set_layer_height(layer_height).set_extrusion_flow(saved_flow).travel_z(layer_top + m_z_offset);
        if (interface_layer) {
            int interface_temp = m_filpar[tool].interface_print_temperature;
            if (!m_enable_tower_interface_cooldown_during_tower && interface_temp > 0 && interface_temp != base_temp)
                writer.set_extruder_temp(base_temp, false);
        }
        // Release the melt pressure and retract while still wiping inside the purge strip,
        // before the planner queue is flushed below (G4 S0 on Marlin / single extruder MMU only). The
        // retraction length is reported through the TCR so the outer G-code generator does not retract again.
        end_retracted = retract_at_toolchange_end(writer, cleaning_box, new_tool);
        writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_End) + "\n");
        ++ m_num_tool_changes;
    } else
        toolchange_Unload(writer, cleaning_box, m_filpar[m_current_tool].material, m_filpar[m_current_tool].temperature, m_filpar[m_current_tool].temperature);

    m_depth_traversed += wipe_area;

	if (m_set_extruder_trimpot)
		writer.set_extruder_trimpot(550);    // Reset the extruder current to a normal value.
    // Klipper / RRF multi-head machines must not stall in place right before the Z lift; only
    // Marlin and single extruder MMU need the planner queue drained with G4 S0.
    const bool need_planner_flush = m_semm || m_gcode_flavor == gcfMarlinLegacy || m_gcode_flavor == gcfMarlinFirmware;
	writer.speed_override_restore();
    writer.feedrate(m_travel_speed * 60.f);
    if (need_planner_flush)
        writer.flush_planner_queue();
    writer.reset_extruder()
          .append("; CP TOOLCHANGE END\n"
                  ";------------------\n"
                  "\n\n");

    // Ask our writer about how much material was consumed:
    if (m_current_tool < m_used_filament_length.size())
        m_used_filament_length[m_current_tool] += writer.get_and_reset_used_filament_length();

    // Restore the planning width/height; construct_tcr() reports the whole tower layer.
    m_perimeter_width = saved_width;
    m_layer_height    = saved_height;
    m_extrusion_flow  = saved_flow;
    m_z_pos           = layer_top;
    writer.set_layer_height(saved_height).set_extrusion_flow(saved_flow);

    WipeTower::ToolChangeResult result = construct_tcr(writer, false, old_tool, false, interface_layer);
    result.end_retracted = end_retracted;
    return result;
}

bool WipeTower2::ramming_moves_enabled() const
{
    return (m_semm && m_enable_filament_ramming) || m_filpar[m_current_tool].multitool_ramming;
}

float WipeTower2::ramming_line_width() const
{
    return m_perimeter_width * m_wipe_tower_ramming_width_ratio;
}

void WipeTower2::set_ramming_pressure_advance(WipeTowerWriter2 &writer)
{
    const int pa_tool = m_semm ? 0 : int(m_current_tool);
    if (!m_wipe_tower_enable_pressure_advance) {
        writer.disable_linear_advance();
        return;
    }

    if (m_wipe_tower_follow_filament_pressure_advance) {
        const auto &filament = m_filpar[m_current_tool];
        writer.set_pressure_advance(filament.pressure_advance_enabled ? filament.pressure_advance : 0., pa_tool);
        writer.append("; Wipe tower pressure advance override\n");
        return;
    }

    // Do not emit a fixed ramming pressure advance (the old fixed ADVANCE=0.06 override was wrong for most
    // filaments): keep the filament/printer pressure advance active on the tower ramming moves.
    return;
}

// Ram the hot material out of the melt zone, retract the filament into the cooling tubes and let it cool.
void WipeTower2::toolchange_Unload(
	WipeTowerWriter2 &writer,
	const WipeTower::box_coordinates 	&cleaning_box,
	const std::string&		 current_material,
    const int                old_temperature,
	const int 				 new_temperature)
{
	float xl = cleaning_box.ld.x() + 1.f * m_perimeter_width;
	float xr = cleaning_box.rd.x() - 1.f * m_perimeter_width;

    const float line_width = ramming_line_width();       // desired ramming line thickness
	const float y_step = line_width * m_filpar[m_current_tool].ramming_step_multiplicator * m_extra_spacing_ramming; // spacing between lines in mm

    const Vec2f ramming_start_pos = Vec2f(xl, cleaning_box.ld.y() + m_depth_traversed + (m_use_bambu_blocks ? 0.5f * line_width : y_step / 2.f));

    writer.append("; CP TOOLCHANGE UNLOAD\n")
        .change_analyzer_line_width(line_width);

	unsigned i = 0;										// iterates through ramming_speed
	m_left_to_right = true;								// current direction of ramming
	float remaining = xr - xl ;							// keeps track of distance to the next turnaround
	float e_done = 0;									// measures E move done from each segment   

    // Orca: Do ramming when SEMM and ramming is enabled or when multi tool head when ramming is enabled on the multi tool.
    const bool do_ramming = ramming_moves_enabled();
    const bool cold_ramming = m_is_mk4mmu3;

    if (!m_is_mk4mmu3)
        set_ramming_pressure_advance(writer);

    if (do_ramming) {
        writer.travel(ramming_start_pos); // move to starting position
        if (cold_ramming)
            writer.set_extruder_temp(old_temperature - 20);
    }
    else
        writer.set_position(ramming_start_pos);

    // if the ending point of the ram would end up in mid air, align it with the end of the wipe tower:
    if (do_ramming && !m_use_bambu_blocks && (m_layer_info > m_plan.begin() && m_layer_info < m_plan.end() && (m_layer_info-1!=m_plan.begin() || !m_adhesion ))) {

        // this is y of the center of previous sparse infill border
        float sparse_beginning_y = 0.f;
        if (m_current_shape == SHAPE_REVERSED)
            sparse_beginning_y += ((m_layer_info-1)->depth - (m_layer_info-1)->toolchanges_depth())
                                      - ((m_layer_info)->depth-(m_layer_info)->toolchanges_depth()) ;
        else
            sparse_beginning_y += (m_layer_info-1)->toolchanges_depth() + m_perimeter_width;

        float sum_of_depths = 0.f;
        for (const auto& tch : m_layer_info->tool_changes) {  // let's find this toolchange
            if (tch.old_tool == m_current_tool) {
                sum_of_depths += tch.ramming_depth;
                float ramming_end_y = sum_of_depths;
                ramming_end_y -= (y_step/m_extra_spacing_ramming-m_perimeter_width) / 2.f;   // center of final ramming line

                if ( (m_current_shape == SHAPE_REVERSED   && ramming_end_y < sparse_beginning_y - 0.5f*m_perimeter_width  ) ||
                     (m_current_shape == SHAPE_NORMAL && ramming_end_y > sparse_beginning_y + 0.5f*m_perimeter_width  )  )
                {
                    writer.extrude(xl + tch.first_wipe_line-1.f*m_perimeter_width,writer.y());
                    remaining -= tch.first_wipe_line-1.f*m_perimeter_width;
                }
                break;
            }
            sum_of_depths += tch.required_depth;
        }
    }

    if (m_is_mk4mmu3) {
        writer.switch_filament_monitoring(false);
        writer.wait(1.5f);
    }
    

    // now the ramming itself:
    while (do_ramming && i < m_filpar[m_current_tool].ramming_speed.size())
    {
        // The time step is different for SEMM ramming and the MM ramming. See comments in set_extruder() for details.
        const float time_step = m_semm ? 0.25f : m_filpar[m_current_tool].multitool_ramming_time;

        const float x = volume_to_length(m_filpar[m_current_tool].ramming_speed[i] * time_step, line_width, m_layer_height);
        const float e = m_filpar[m_current_tool].ramming_speed[i] * time_step / filament_area(); // transform volume per sec to E move;
        const float dist = std::min(x - e_done, remaining);		  // distance to travel for either the next time_step, or to the next turnaround
        const float actual_time = dist/x * time_step;
        writer.ram(writer.x(), writer.x() + (m_left_to_right ? 1.f : -1.f) * dist, 0.f, 0.f, e * (dist / x), dist / (actual_time / 60.f));
        remaining -= dist;

		if (remaining < WT_EPSILON)	{ // we reached a turning point
			float next_y = writer.y() + y_step;
			if (m_use_bambu_blocks) {
				const float max_y = cleaning_box.lu.y() - 0.5f * line_width;
				if (next_y > max_y)
					next_y = std::max(writer.y(), max_y);
			}
			writer.travel(writer.x(), next_y, 7200);
			m_left_to_right = !m_left_to_right;
			remaining = xr - xl;
		}
		e_done += dist; // subtract what was actually done
		if (e_done > x - WT_EPSILON) { // current segment finished
			++i;
			e_done = 0;
		}
	}
	Vec2f end_of_ramming(writer.x(),writer.y());
    writer.change_analyzer_line_width(m_perimeter_width);   // so the next lines are not affected by ramming_line_width_multiplier

    // Retraction:
    if(m_enable_filament_ramming)
        writer.append("; Ramming start\n");

    float old_x = writer.x();
    float turning_point = (!m_left_to_right ? xl : xr );
    if (m_enable_filament_ramming && m_semm && (m_cooling_tube_retraction != 0 || m_cooling_tube_length != 0)) {
        writer.append("; Retract(unload)\n");
        float total_retraction_distance = m_cooling_tube_retraction + m_cooling_tube_length/2.f - 15.f; // the 15mm is reserved for the first part after ramming
        writer.suppress_preview()
              .retract(15.f, m_filpar[m_current_tool].unloading_speed_start * 60.f) // feedrate 5000mm/min = 83mm/s
              .retract(0.70f * total_retraction_distance, 1.0f * m_filpar[m_current_tool].unloading_speed * 60.f)
              .retract(0.20f * total_retraction_distance, 0.5f * m_filpar[m_current_tool].unloading_speed * 60.f)
              .retract(0.10f * total_retraction_distance, 0.3f * m_filpar[m_current_tool].unloading_speed * 60.f)
              .resume_preview();
    }

    const int& number_of_cooling_moves = m_filpar[m_current_tool].cooling_moves;
    const bool cooling_will_happen = m_enable_filament_ramming && m_semm && number_of_cooling_moves > 0 && m_cooling_tube_length != 0;
    bool change_temp_later = false;

    // Wipe tower should only change temperature with single extruder MM. Otherwise, all temperatures should
    // be already set and there is no need to change anything. Also, the temperature could be changed
    // for wrong extruder.
    if (m_semm) {
        if (new_temperature != 0 && (new_temperature != m_old_temperature || is_effective_first_layer() || cold_ramming) ) { 	// Set the extruder temperature, but don't wait.
            // If the required temperature is the same as last time, don't emit the M104 again (if user adjusted the value, it would be reset)
            // However, always change temperatures on the first layer (this is to avoid issues with priming lines turned off).
            if (cold_ramming && cooling_will_happen)
                change_temp_later = true;
            else
                writer.set_extruder_temp(new_temperature, false);
            m_old_temperature = new_temperature;
        }
    }

    // Cooling:
    if (cooling_will_happen) {
        writer.append("; Cooling\n");
        const float& initial_speed = m_filpar[m_current_tool].cooling_initial_speed;
        const float& final_speed   = m_filpar[m_current_tool].cooling_final_speed;

        float speed_inc = (final_speed - initial_speed) / (2.f * number_of_cooling_moves - 1.f);

        if (m_is_mk4mmu3)
            writer.disable_linear_advance();

        float cool_y = writer.y() + y_step;
        if (m_use_bambu_blocks)
            cool_y = std::min(cool_y, cleaning_box.lu.y() - 0.5f * line_width);
        writer.suppress_preview()
              .travel(writer.x(), cool_y);
        old_x = writer.x();
        turning_point = xr-old_x > old_x-xl ? xr : xl;
        float stamping_dist_e = m_filpar[m_current_tool].filament_stamping_distance + m_cooling_tube_length / 2.f;

        for (int i=0; i<number_of_cooling_moves; ++i) {

            // Stamping - happens after every cooling move except for the last one.
            if (i>0 && m_filpar[m_current_tool].filament_stamping_distance != 0) {

                // Stamping turning point shall be no farther than 20mm from the current nozzle position:
                float stamping_turning_point = std::clamp(old_x + 20.f * (turning_point - old_x > 0.f ? 1.f : -1.f), xl, xr);

                // Only last 5mm will be done with the fast x travel. The point is to spread possible blobs
                // along the whole wipe tower.
                if (stamping_dist_e > 5) {
                    float cent = writer.x();
                    writer.load_move_x_advanced(stamping_turning_point, (stamping_dist_e - 5), m_filpar[m_current_tool].filament_stamping_loading_speed, 200);
                    writer.load_move_x_advanced(cent, 5, m_filpar[m_current_tool].filament_stamping_loading_speed, m_travel_speed);
                    writer.travel(cent, writer.y());
                } else
                    writer.load_move_x_advanced_there_and_back(stamping_turning_point, stamping_dist_e, m_filpar[m_current_tool].filament_stamping_loading_speed, m_travel_speed);

                // Retract while the print head is stationary, so if there is a blob, it is not dragged along.
                writer.retract(stamping_dist_e, m_filpar[m_current_tool].unloading_speed * 60.f);
            }

            if (i == number_of_cooling_moves - 1 && change_temp_later) {
                // If cold_ramming, the temperature change should be done before the last cooling move.
                    writer.set_extruder_temp(new_temperature, false);
            }

            float speed = initial_speed + speed_inc * 2*i;
            writer.load_move_x_advanced(turning_point, m_cooling_tube_length, speed);
            speed += speed_inc;
            writer.load_move_x_advanced(old_x, -m_cooling_tube_length, speed);
        }
    }

    if (m_enable_filament_ramming && m_semm) {
        writer.append("; Cooling park\n");
        // let's wait is necessary:
        writer.wait(m_filpar[m_current_tool].delay);
        // we should be at the beginning of the cooling tube again - let's move to parking position:
        const auto _e = -m_cooling_tube_length / 2.f + m_parking_pos_retraction - m_cooling_tube_retraction;
        if (_e != 0.f)
            writer.retract(_e, 2000);
    }

    if(m_enable_filament_ramming)
        writer.append("; Ramming end\n");


    // this is to align ramming and future wiping extrusions, so the future y-steps can be uniform from the start:
    // the perimeter_width will later be subtracted, it is there to not load while moving over just extruded material
    Vec2f pos = Vec2f(end_of_ramming.x(), end_of_ramming.y() + (y_step/m_extra_spacing_ramming-m_perimeter_width) / 2.f + m_perimeter_width);
    if (do_ramming && !m_use_bambu_blocks)
        writer.travel(pos, 2400.f);
    else if (!do_ramming) {
        // Without ramming nothing moved the nozzle inside the strip: put it back to the strip origin. The
        // y-step above only belongs to the ramming rows and must not shift the purge rows upwards.
        writer.set_position(Vec2f(cleaning_box.ld.x(), cleaning_box.ld.y() + m_depth_traversed));
    }

    writer.resume_preview()
          .flush_planner_queue();
}

// Change the tool, set a speed override for soluble and flex materials.
void WipeTower2::toolchange_Change(
	WipeTowerWriter2 &writer,
    const size_t 	new_tool,
    const std::string&  new_material,
    const Vec2f        *override_xy_after_change)
{
    // Ask the writer about how much of the old filament we consumed:
    if (m_current_tool < m_used_filament_length.size())
    	m_used_filament_length[m_current_tool] += writer.get_and_reset_used_filament_length();

    // This is where we want to place the custom gcodes. We will use placeholders for this.
    // These will be substituted by the actual gcodes when the gcode is generated.
    //writer.append("[end_filament_gcode]\n");
    writer.append("[change_filament_gcode]\n");

    if (m_is_mk4mmu3)
        writer.switch_filament_monitoring(true);

    // Travel to where we assume we are. Custom toolchange or some special T code handling (parking extruder etc)
    // gcode could have left the extruder somewhere, we cannot just start extruding. We should also inform the
    // postprocessor that we absolutely want to have this in the gcode, even if it thought it is the same as before.
    if (override_xy_after_change != nullptr)
        writer.set_position(*override_xy_after_change);
    Vec2f current_pos = writer.pos_rotated();
    writer.feedrate(m_travel_speed * 60.f) // see https://github.com/prusa3d/PrusaSlicer/issues/5483
          .append(std::string("G1 X") + Slic3r::float_to_string_decimal_point(current_pos.x())
                             +  " Y"  + Slic3r::float_to_string_decimal_point(current_pos.y())
                             + never_skip_tag() + "\n"
    );

    // Marlin and single extruder MMU need the queue drained before the deretraction, but the dwell
    // must happen *before* it: a G4 S0 placed after the deretraction leaves the nozzle standing still
    // under pressure at the tower origin, so a multi-head machine's large nozzle drools a blob there.
    // Klipper / RRF multi-head paths therefore emit no G4 S0 at this point at all.
    const bool need_planner_flush = m_semm || m_gcode_flavor == gcfMarlinLegacy || m_gcode_flavor == gcfMarlinFirmware;
    if (need_planner_flush)
        writer.flush_planner_queue();

    writer.append("[deretraction_from_wipe_tower_generator]");

    // The toolchange Tn command will be inserted later, only in case that the user does
    // not provide a custom toolchange gcode.
	writer.set_tool(new_tool); // This outputs nothing, the writer just needs to know the tool has changed.
    // writer.append("[filament_start_gcode]\n");

    m_current_tool = new_tool;
}

void WipeTower2::toolchange_Load(
	WipeTowerWriter2 &writer,
	const WipeTower::box_coordinates  &cleaning_box)
{
    if (m_semm && m_enable_filament_ramming && (m_parking_pos_retraction != 0 || m_extra_loading_move != 0)) {
        float xl = cleaning_box.ld.x() + m_perimeter_width * 0.75f;
        float xr = cleaning_box.rd.x() - m_perimeter_width * 0.75f;
        float oldx = writer.x();	// the nozzle is in place to do the first wiping moves, we will remember the position

        // Load the filament while moving left / right, so the excess material will not create a blob at a single position.
        float turning_point = ( oldx-xl < xr-oldx ? xr : xl );
        float edist = m_parking_pos_retraction+m_extra_loading_move;

        writer.append("; CP TOOLCHANGE LOAD\n")
              .suppress_preview()
              .load(0.2f * edist, 60.f * m_filpar[m_current_tool].loading_speed_start)
              .load_move_x_advanced(turning_point, 0.7f * edist,        m_filpar[m_current_tool].loading_speed)  // Fast phase
              .load_move_x_advanced(oldx,          0.1f * edist, 0.1f * m_filpar[m_current_tool].loading_speed)  // Super slow*/

              .travel(oldx, writer.y()) // in case last move was shortened to limit x feedrate
              .resume_preview();

        // Reset the extruder current to the normal value.
        if (m_set_extruder_trimpot)
            writer.set_extruder_trimpot(550);
    }
}

// Wipe the newly loaded filament until the end of the assigned wipe area.
void WipeTower2::toolchange_Wipe(
	WipeTowerWriter2 &writer,
	const WipeTower::box_coordinates  &cleaning_box,
	float wipe_volume,
    bool interface_layer,
    float extra_extrusion_mm)
{
	// Increase flow on first layer, slow down print.
    writer.set_extrusion_flow(m_extrusion_flow * (is_effective_first_layer() ? 1.18f : 1.f))
		  .append("; CP TOOLCHANGE WIPE\n");
	const float& xl = cleaning_box.ld.x();
	const float& xr = cleaning_box.rd.x();

    writer.set_extrusion_flow(m_extrusion_flow * m_extra_flow);
    const float line_width = m_perimeter_width * m_extra_flow;
    writer.change_analyzer_line_width(line_width);

	// Variables x_to_wipe and traversed_x are here to be able to make sure it always wipes at least
    //   the ordered volume, even if it means violating the box. This can later be removed and simply
    // wipe until the end of the assigned area.

	float x_to_wipe = volume_to_length(wipe_volume, m_perimeter_width, m_layer_height) / m_extra_flow;
	float dy = m_use_bambu_blocks
		? blocked_wipe_y_spacing(m_current_tool, m_layer_height, is_effective_first_layer())
		: (is_effective_first_layer() ? m_extra_flow : m_extra_spacing_wipe) * m_perimeter_width; // Don't use the extra spacing for the first layer, but do use the spacing resulting from increased flow.
    // All the calculations in all other places take the spacing into account for all the layers.

	// If spare layers are excluded->if 1 or less toolchange has been done, it must be sill the first layer, too.So slow down.
    float target_speed = is_effective_first_layer() || (m_num_tool_changes <= 1 && m_no_sparse_layers) ? m_first_layer_speed * 60.f : std::min(m_wipe_tower_max_purge_speed * 60.f, m_infill_speed * 60.f);
    // Multi nozzle diameter: clamp the wipe speed to this tool's max volumetric speed at the current bead.
    const float effective_flow = m_extrusion_flow * m_extra_flow;
    if (effective_flow > WT_EPSILON && m_current_tool < m_filpar.size())
        target_speed = std::min(target_speed, 60.f * m_filpar[m_current_tool].max_e_speed / effective_flow);
    // Wide/flat beads (large nozzle, thin layer) cannot be wiped fast without tearing the bead.
    if (m_layer_height > WT_EPSILON && line_width / m_layer_height > 4.0f)
        target_speed = std::min(target_speed, 2400.f);
    float wipe_speed = 0.33f * target_speed;

    // if there is less than 2.5*line_width to the edge, advance straightaway (there is likely a blob anyway)
    if ((m_left_to_right ? xr-writer.x() : writer.x()-xl) < 2.5f*line_width) {
        writer.travel((m_left_to_right ? xr-line_width : xl+line_width),writer.y()+dy);
        m_left_to_right = !m_left_to_right;
    }
    
    const bool do_ironing = m_flat_ironing && (!interface_layer || !m_enable_tower_interface_features);
    const float ironing_area = m_filpar[m_current_tool].tower_ironing_area;

    // now the wiping itself:
	for (int i = 0; true; ++i)	{
		if (i!=0) {
            if      (wipe_speed < 0.34f * target_speed) wipe_speed = 0.375f * target_speed;
            else if (wipe_speed < 0.377 * target_speed) wipe_speed = 0.458f * target_speed;
            else if (wipe_speed < 0.46f * target_speed) wipe_speed = 0.875f * target_speed;
            else wipe_speed = std::min(target_speed, wipe_speed + 50.f);
		}

		float traversed_x = writer.x();
		if (m_left_to_right)
            writer.extrude(xr - (i % 4 == 0 ? 0 : 1.5f*line_width), writer.y(), wipe_speed);
		else
            writer.extrude(xl + (i % 4 == 1 ? 0 : 1.5f*line_width), writer.y(), wipe_speed);

        // First appearance of a toolchanger nozzle: top up the first line to compensate the oozing that
        // happened during preheat (there was no E10 load to prime the nozzle). Deposit it along a short
        // segment of the same line so it does not create a single blob.
        if (i == 0 && extra_extrusion_mm > 0.f) {
            const Vec2f end = writer.pos();
            const float dir = m_left_to_right ? -1.f : 1.f;
            const float back = std::min(5.0f, std::abs(end.x() - (m_left_to_right ? xl : xr)));
            if (back > 0.1f) {
                writer.travel(end + Vec2f(dir * back, 0.f), 30000.f);
                writer.extrude_explicit(end.x(), end.y(), extra_extrusion_mm, wipe_speed, false, true);
            }
        }

        if (i == 0 && do_ironing && ironing_area > 0.f) {
            writer.travel(writer.x(), writer.y(), 600.f);
            writer.spiral_flat_ironing(writer.pos(), ironing_area, m_perimeter_width, 10.f * 60.f);
        }

        // Test the row that is about to be printed, not the one already on the tower: otherwise the row
        // that crosses the top of the cleaning box is still printed and the purge strips spill into the
        // sparse fill of the next layer.
        if (writer.y() + dy + float(EPSILON) > cleaning_box.lu.y() - 0.5f*line_width)
            break;		// in case next line would not fit

		traversed_x -= writer.x();
        x_to_wipe -= std::abs(traversed_x);
		if (x_to_wipe < WT_EPSILON) {
            writer.travel(m_left_to_right ? xl + 1.5f*line_width : xr - 1.5f*line_width, writer.y(), 7200);
			break;
		}
		// stepping to the next line:
        writer.extrude(writer.x() + (i % 4 == 0 ? -1.f : (i % 4 == 1 ? 1.f : 0.f)) * 1.5f*line_width, writer.y() + dy);
		m_left_to_right = !m_left_to_right;
	}

    // We may be going back to the model - wipe the nozzle. If this is followed
    // by finish_layer, this wipe path will be overwritten.
    if (m_use_bambu_blocks) {
        const float wy = std::max(cleaning_box.ld.y(), writer.y() - dy);
        writer.add_wipe_point(writer.x(), writer.y())
              .add_wipe_point(writer.x(), wy)
              .add_wipe_point(!m_left_to_right ? xr : xl, wy);
    } else {
        writer.add_wipe_point(writer.x(), writer.y())
              .add_wipe_point(writer.x(), writer.y() - dy)
              .add_wipe_point(! m_left_to_right ? m_wipe_tower_width : 0.f, writer.y() - dy);
    }

    if (m_layer_info != m_plan.end() && m_current_tool != m_layer_info->last_new_tool())
        m_left_to_right = !m_left_to_right;

    writer.set_extrusion_flow(m_extrusion_flow); // Reset the extrusion flow.
    writer.change_analyzer_line_width(m_perimeter_width);
}

// Retract at the end of a toolchange, before the caller may flush the planner queue with G4 S0.
// The nozzle has just been wiping at full pressure: stopping it dead (G4 S0) and retracting
// afterwards leaves a blob on the purge strip and lets the pressure push filament out while the
// head is stationary. Do the whole retraction while moving back over the last purge row, then drag
// the nozzle tip sideways without extruding to cut the string before the head lifts.
float WipeTower2::retract_at_toolchange_end(WipeTowerWriter2 &writer,
                                            const WipeTower::box_coordinates &cleaning_box,
                                            size_t tool)
{
    if (tool >= m_filpar.size())
        return 0.f;
    const float retract_length = m_filpar[tool].retract_length;
    if (retract_length <= WT_EPSILON)
        return 0.f;

    const float retract_feed = (m_filpar[tool].retract_speed > WT_EPSILON)
        ? m_filpar[tool].retract_speed * 60.f
        : 1800.f;

    const float xl    = cleaning_box.ld.x();
    const float xr    = cleaning_box.rd.x();
    const float x_mid = 0.5f * (xl + xr);
    // Wipe back towards the inside of the purge strip, never leaving its safe x range.
    const float dir        = (writer.x() >= x_mid) ? -1.f : 1.f;
    const float avail_back = std::max(0.f, dir < 0.f ? (writer.x() - (xl + m_perimeter_width))
                                                     : ((xr - m_perimeter_width) - writer.x()));

    // First segment: the complete retraction happens while the nozzle is still moving.
    const float retract_wipe = std::min(2.5f, avail_back);
    if (retract_wipe > 0.1f)
        writer.extrude_explicit(writer.x() + dir * retract_wipe, writer.y(), -retract_length, retract_feed, false, false);
    else
        writer.retract(retract_length, retract_feed);

    // Second segment: keep moving without extrusion or retraction so the string is cut
    // mechanically instead of being pulled up vertically into a spike.
    const float dry_wipe = std::min(2.5f, std::max(0.f, avail_back - retract_wipe));
    if (dry_wipe > 0.1f)
        writer.travel(writer.x() + dir * dry_wipe, writer.y(), std::max(10.f, m_wipe_speed) * 60.f);

    return retract_length;
}




// Multi nozzle diameter: build one tower layer from k vertical passes. Each pass prints the same cross
// section at its own sub-height and line width; the results are concatenated into one ToolChangeResult
// that still reports the full tower layer.
WipeTower::ToolChangeResult WipeTower2::finish_layer()
{
    assert(!this->layer_finished());
    m_current_layer_finished = true;

    const size_t tool         = m_current_tool < m_filpar.size() ? m_current_tool : size_t(0);
    const float  saved_width  = m_perimeter_width;
    const float  saved_height = m_layer_height;
    const float  saved_flow   = m_extrusion_flow;
    const float  layer_top    = m_z_pos;
    const float  layer_height = m_layer_height;
    const float  layer_bottom = layer_top - layer_height;
    const bool   first_layer  = m_first_tower_layer || is_first_layer() || (m_num_tool_changes <= 1 && m_no_sparse_layers);
    const bool   add_height   = ! m_no_sparse_layers ||
                                m_layer_info->toolchanges_depth() > WT_EPSILON ||
                                first_layer;

    m_layer_top_z   = layer_top;
    m_subpass_count = tool_subpass_count(tool, layer_height);
    const float sub_height = layer_height / float(m_subpass_count);

    std::vector<WipeTower::ToolChangeResult> passes;
    passes.reserve(size_t(m_subpass_count));
    for (m_subpass_index = 0; m_subpass_index < m_subpass_count; ++m_subpass_index) {
        m_layer_height    = sub_height;
        m_extrusion_flow  = tool_extrusion_flow(tool, sub_height);
        m_perimeter_width = tool_line_width(tool);
        m_z_pos           = subpass_is_last() ? layer_top : layer_bottom + sub_height * float(m_subpass_index + 1);
        passes.emplace_back(finish_layer_single());
    }

    m_perimeter_width = saved_width;
    m_layer_height    = saved_height;
    m_extrusion_flow  = saved_flow;
    m_z_pos           = layer_top;
    m_subpass_index   = 0;
    m_subpass_count   = 1;
    if (add_height)
        m_current_height += layer_height;
    WipeTower::ToolChangeResult result = concat_subpass_tcrs(passes, layer_top, layer_height);
    // The sub-passes changed the analyzer's layer height / line width to their own values. Restore
    // the real tower layer values so the following model layer is not tagged with the sub-height.
    result.gcode += ";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Height) +
                    Slic3r::float_to_string_decimal_point(layer_height, 3) + "\n";
    result.gcode += ";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Width) +
                    Slic3r::float_to_string_decimal_point(m_perimeter_width, 3) + "\n";
    if (! passes.empty())
        m_first_tower_layer = false;
    return result;
}

WipeTower::ToolChangeResult WipeTower2::concat_subpass_tcrs(std::vector<WipeTower::ToolChangeResult> &passes,
                                                            float print_z, float layer_height)
{
    WipeTower::ToolChangeResult result;
    result.print_z               = print_z;
    result.layer_height          = layer_height;
    result.priming               = false;
    result.is_tool_change        = false;
    result.is_contact            = false;
    result.tool_change_start_pos = Vec2f(0.f, 0.f);
    result.force_travel          = false;
    result.purge_volume          = 0.f;
    result.elapsed_time          = 0.f;
    result.initial_tool          = passes.empty() ? 0 : passes.front().initial_tool;
    result.new_tool              = passes.empty() ? 0 : passes.back().new_tool;
    result.is_finish_first       = passes.empty() ? true : passes.front().is_finish_first;
    if (passes.empty())
        return result;

    result.start_pos = passes.front().start_pos;
    result.end_pos   = passes.back().end_pos;
    // The move between sub-passes is still a first-layer move; do not use the normal purge speed.
    const float subpass_travel_speed = is_effective_first_layer() ? m_first_layer_speed * 60.f : 5400.f;
    for (size_t i = 0; i < passes.size(); ++i) {
        WipeTower::ToolChangeResult &pass = passes[i];
        // The single pass assumed the nozzle already sat at its own start and Z. Move over at the layer
        // top (clear of material) and only then descend to the pass Z.
        if (i > 0) {
            result.gcode += "G1 Z" + Slic3r::float_to_string_decimal_point(print_z + m_z_offset, 3) +
                            WipeTower::never_skip_tag() + "\n";
            result.gcode += "G1 X" + Slic3r::float_to_string_decimal_point(pass.start_pos.x(), 3) +
                            " Y" + Slic3r::float_to_string_decimal_point(pass.start_pos.y(), 3) +
                            " F" + std::to_string(int(std::lround(subpass_travel_speed))) +
                            WipeTower::never_skip_tag() + "\n";
        }
        result.gcode += "G1 Z" + Slic3r::float_to_string_decimal_point(pass.print_z + m_z_offset, 3) +
                        WipeTower::never_skip_tag() + "\n";
        result.gcode += pass.gcode;
        result.extrusions.insert(result.extrusions.end(), pass.extrusions.begin(), pass.extrusions.end());
        result.elapsed_time += pass.elapsed_time;
    }
    result.wipe_path = passes.back().wipe_path;
    result.end_retracted     = passes.back().end_retracted;
    result.end_restart_extra = passes.back().end_restart_extra;
    return result;
}

WipeTower::ToolChangeResult WipeTower2::finish_layer_single()
{
    size_t old_tool = m_current_tool;

	WipeTowerWriter2 writer(m_layer_height, m_perimeter_width, m_gcode_flavor, m_filpar, m_enable_arc_fitting);
	writer.set_extrusion_flow(m_extrusion_flow)
		.set_z(m_z_pos + m_z_offset)
		.set_initial_tool(m_current_tool)
        .set_y_shift(m_y_shift - (m_current_shape == SHAPE_REVERSED ? m_layer_info->toolchanges_depth() : 0.f));


    // Slow down on the 1st layer.
    // If spare layers are excluded -> if 1 or less toolchange has been done, it must be still the first layer, too. So slow down.
    bool first_layer = m_first_tower_layer || is_first_layer() || (m_num_tool_changes <= 1 && m_no_sparse_layers);
    float                      feedrate      = first_layer ? m_first_layer_speed * 60.f : std::min(m_wipe_tower_max_purge_speed * 60.f, m_infill_speed * 60.f);
    if (m_enable_tower_interface_features && m_prev_layer_had_interface)
        feedrate = std::min(feedrate, 20.f * 60.f);

    // Real retract / travel parameters of the current extruder for the sparse grid hops.
    const bool  has_filpar     = m_current_tool < m_filpar.size();
    const float retract_length = (has_filpar && m_filpar[m_current_tool].retract_length > WT_EPSILON) ? m_filpar[m_current_tool].retract_length : 0.4f;
    const float retract_speed  = (has_filpar && m_filpar[m_current_tool].retract_speed > WT_EPSILON) ? m_filpar[m_current_tool].retract_speed * 60.f : 1800.f;
    const float travel_speed   = (m_travel_speed > WT_EPSILON) ? m_travel_speed * 60.f : 30000.f;
    float current_depth = m_layer_info->depth - m_layer_info->toolchanges_depth();
    // The shell is built up to the planned (widest nozzle) width, so the fill must start inside that band
    // even when a finer tool is drawing the layer.
    const float shell_inset = plan_width();
    const bool  toolchanges_on_layer = m_layer_info->toolchanges_depth() > WT_EPSILON;
    const float wipe_to_fill_pad     = toolchanges_on_layer ? (0.5f * m_perimeter_width) : 0.f;
    WipeTower::box_coordinates fill_box(Vec2f(shell_inset, m_layer_info->depth - (current_depth - shell_inset) + wipe_to_fill_pad),
                             m_wipe_tower_width - 2 * shell_inset,
                             std::max(0.f, current_depth - shell_inset - wipe_to_fill_pad));


    writer.set_initial_position((m_left_to_right ? fill_box.ru : fill_box.lu), // so there is never a diagonal travel
                                 m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);

    // inner perimeter of the sparse section, if there is space for it:
    if (fill_box.ru.y() - fill_box.rd.y() > m_perimeter_width - WT_EPSILON)
        writer.rectangle(fill_box.ld, fill_box.rd.x()-fill_box.ld.x(), fill_box.ru.y()-fill_box.rd.y(), feedrate);

    // we are in one of the corners, travel to ld along the perimeter:
    if (writer.x() > fill_box.ld.x()+EPSILON) writer.travel(fill_box.ld.x(),writer.y());
    if (writer.y() > fill_box.ld.y()+EPSILON) writer.travel(writer.x(),fill_box.ld.y());

    // Extrude infill to support the material to be printed above.
    // Is there a soluble filament wiped/rammed at the next layer?
    // If so, the infill should not be sparse.
    bool solid_infill = m_layer_info+1 == m_plan.end()
                      ? false
                      : std::any_of((m_layer_info+1)->tool_changes.begin(),
                                    (m_layer_info+1)->tool_changes.end(),
                                        [this](const WipeTowerInfo::ToolChange& tch) {
                                   return m_filpar[tch.new_tool].is_soluble
                                       || m_filpar[tch.old_tool].is_soluble;
                                        });
    solid_infill |= first_layer && m_adhesion;

    const float y_anchor = std::max(0.5f * m_perimeter_width, extrusion_spacing_for(m_layer_height, m_perimeter_width));
    const float inner_y0 = fill_box.ld.y() + y_anchor;
    const float inner_y1 = fill_box.lu.y() - y_anchor;
    const float rib_y0   = fill_box.ld.y() + 0.5f * m_perimeter_width;
    const float rib_y1   = fill_box.lu.y() - 0.5f * m_perimeter_width;
    const float rib_len  = rib_y1 - rib_y0;
    const float dy       = (fill_box.lu.y() - fill_box.ld.y() - m_perimeter_width);
    float left = fill_box.lu.x() + 2*m_perimeter_width;
    float right = fill_box.ru.x() - 2 * m_perimeter_width;
    const bool do_solid  = solid_infill && dy > m_perimeter_width && inner_y1 > inner_y0 + WT_EPSILON && right >= left - WT_EPSILON;
    const bool do_sparse = !solid_infill && rib_len >= std::max(1.0f, 1.5f * m_perimeter_width) && right - left >= m_perimeter_width;
    if (do_solid || do_sparse)
    {
        writer.fast_travel(Vec2f(fill_box.ld.x() + m_perimeter_width * 2, do_solid ? inner_y0 : rib_y0))
            .append(";--------------------\n"
                    "; CP EMPTY GRID START\n")
            .comment_with_value(" layer #", m_num_layer_changes + 1);

        if (do_solid) {
            float sparse_factor = 1.5f; // 1=solid, 2=every other line, etc.
            if (first_layer) { // the infill should touch perimeters
                left  -= m_perimeter_width;
                right += m_perimeter_width;
                sparse_factor = 1.f;
                writer.travel(left, inner_y0);
            }
            const float span_y = std::max(0.f, inner_y1 - inner_y0);
            const int   n      = std::max(1, int(span_y / (m_perimeter_width * sparse_factor)) + 1);
            const float spacing = n > 1 ? span_y / float(n - 1) : 0.f;
            float y = inner_y0;
            for (int i=0; i<n; ++i) {
                writer.extrude(writer.x(), (i == n - 1 && n > 1) ? inner_y1 : y, feedrate)
                      .extrude(i%2 ? left : right, (i == n - 1 && n > 1) ? inner_y1 : y);
                y = y + spacing;
            }
        } else {
            // Extrude an inverse U at the left of the region and the sparse infill.
            writer.extrude(left, rib_y1, feedrate);

            const int   max_n = std::max(1, int((right - left) / m_perimeter_width));
            const int   n     = std::clamp(1 + int((right - left) / std::max(m_bridging, m_perimeter_width)), 1, max_n);
            const float dx    = (right - left) / float(n);
            for (int i=1;i<=n;++i) {
                float x=left+dx*i;
                if (std::abs(x - writer.x()) > 1.5f)
                    writer.fast_travel(Vec2f(x, writer.y()), retract_length, retract_speed, travel_speed);
                else
                    writer.travel(x, writer.y(), travel_speed);
                // travel()/load() overwrite the modal feedrate with the travel / retract speed,
                // so the vertical grid line has to pass feedrate again explicitly.
                writer.extrude(x, i%2 ? rib_y0 : rib_y1, feedrate);
            }
        }

        writer.append("; CP EMPTY GRID END\n"
                      ";------------------\n\n\n\n\n\n\n");
    }

    const float spacing = m_perimeter_width - m_layer_height*float(1.-M_PI_4);
    feedrate = first_layer ? m_first_layer_speed * 60.f : std::min(m_wipe_tower_max_purge_speed * 60.f, m_perimeter_speed * 60.f);

    Polygon poly;
    if (m_wall_type == (int)wtwCone) {
         WipeTower::box_coordinates wt_box(Vec2f(0.f, (m_current_shape == SHAPE_REVERSED ? m_layer_info->toolchanges_depth() : 0.f)),
                                           m_wipe_tower_width, m_layer_info->depth + plan_width());
        // outer contour (always)
        bool infill_cone = first_layer && m_wipe_tower_width > 2 * spacing && m_wipe_tower_depth > 2 * spacing;
        poly = generate_support_cone_wall(writer, wt_box, feedrate, infill_cone, spacing);
    } else {
        const float wt_depth = (m_wall_type == (int)wtwRib) ? m_wipe_tower_depth : (m_layer_info->depth + plan_width());
        WipeTower::box_coordinates wt_box(Vec2f(0.f, 0.f), m_wipe_tower_width, wt_depth);
        poly = generate_support_rib_wall(writer, wt_box, feedrate, first_layer, m_wall_type == (int)wtwRib, true, false);
    }

    const float wipe_dist = m_current_tool < m_filpar.size() ? m_filpar[m_current_tool].wipe_dist : 0.f;
    Polygon     wipe_poly = poly;

    // Multi nozzle diameter: keep the shell the same thickness for every tool. The planned width is the
    // widest nozzle's line width; a finer tool adds inner loops until its narrower beads fit inside it.
    if (plan_width() > m_perimeter_width + WT_EPSILON) {
        Polygon shell_poly = poly;
        const int shell_loops = std::max(1, int(std::floor(plan_width() / m_perimeter_width + WT_EPSILON)));
        for (int shell_idx = 1; shell_idx < shell_loops; ++shell_idx) {
            Polygons shrunk = offset(shell_poly, -scale_(m_perimeter_width));
            if (shrunk.empty())
                break;
            shell_poly = shrunk.front();
            if (shell_poly.points.size() < 3)
                continue;
            WipeTower::relocate_polygon_seam(shell_poly, writer.pos(), wipe_dist);
            writer.travel(unscale(shell_poly.points.front()).cast<float>());
            for (size_t j = 1; j < shell_poly.points.size(); ++j)
                writer.extrude(unscale(shell_poly.points[j]).cast<float>());
            writer.extrude(unscale(shell_poly.points.front()).cast<float>());
            wipe_poly = shell_poly;
        }
    }

    // brim (first layer only, and only on its first sub-pass: a 0.2mm first layer printed by a
    // 0.2mm nozzle is split into two 0.1mm passes and must not lay the brim twice)
    if (first_layer && m_subpass_index == 0) {
        writer.append("; WIPE_TOWER_BRIM_START\n");
            float brim_width = m_wipe_tower_brim_width;
        if (brim_width < 0.f)
            brim_width = WipeTower::get_auto_brim_by_height(m_wipe_tower_height);

        size_t loops_num = (brim_width + spacing / 2.f) / spacing;
        
        for (size_t i = 0; i < loops_num; ++ i) {
            Polygons expanded = offset(poly, scale_(spacing));
            if (expanded.empty())
                break;
            poly = std::move(expanded.front());
            if (poly.points.size() < 3)
                continue;
            WipeTower::relocate_polygon_seam(poly, writer.pos(), wipe_dist);
            writer.travel(unscale(poly.points.front()).cast<float>());
            for (size_t j = 1; j < poly.points.size(); ++j)
                writer.extrude(unscale(poly.points[j]).cast<float>());
            writer.extrude(unscale(poly.points.front()).cast<float>());
            wipe_poly = poly;
        }
        writer.append("; WIPE_TOWER_BRIM_END\n");
        // Save actual brim width to be later passed to the Print object, which will use it
        // for skirt calculation and pass it to GLCanvas for precise preview box
        m_wipe_tower_brim_width_real = loops_num * spacing;

        // Compute actual first-layer bounding box from the outermost brim polygon,
        // matching how WipeTower::get_bbx() uses m_outer_wall extents.
        BoundingBox first_layer_box = get_extents(poly);
        m_first_layer_bbx = BoundingBoxf(unscale(first_layer_box.min), unscale(first_layer_box.max));
    }

    // Now prepare future wipe.
    writer.add_wipe_path(wipe_poly, std::max<double>(wipe_dist, 2.0));

    // Ask our writer about how much material was consumed.
    // Skip this in case the layer is sparse and config option to not print sparse layers is enabled.
    if (! m_no_sparse_layers || toolchanges_on_layer || first_layer) {
        if (m_current_tool < m_used_filament_length.size())
            m_used_filament_length[m_current_tool] += writer.get_and_reset_used_filament_length();
    }

    WipeTower::ToolChangeResult result = construct_tcr(writer, false, old_tool, true, false);
    // A finish-layer pass always ends after an extrusion / wipe move.
    result.end_retracted = result.extrusions.empty() ? -1.f : 0.f;
    return result;
}

// Static method to get the radius and x-scaling of the stabilizing cone base.
std::pair<double, double> WipeTower2::get_wipe_tower_cone_base(double width, double height, double depth, double angle_deg)
{
    double R = std::tan(Geometry::deg2rad(angle_deg/2.)) * height;
    double fake_width = 0.66 * width;
    double diag = std::hypot(fake_width / 2., depth / 2.);
    double support_scale = 1.;
    if (R > diag) {
        double w = fake_width;
        double sin = 0.5 * depth / diag;
        double tan = depth / w;
        double t = (R - diag) * sin;
        support_scale = (w / 2. + t / tan + t * tan) / (w / 2.);
    }
    return std::make_pair(R, support_scale);
}

// Static method to extract wipe_volumes[from][to] from the configuration.
std::vector<std::vector<float>> WipeTower2::extract_wipe_volumes(const PrintConfig& config)
{
    // Get wiping matrix to get number of extruders and convert vector<double> to vector<float>:
    std::vector<float> wiping_matrix(cast<float>(config.flush_volumes_matrix.values));
    auto scale = config.flush_multiplier.get_at(0);

    // The values shall only be used when SEMM is enabled. The purging for other printers
    // is determined by filament_minimal_purge_on_wipe_tower.
    if (! config.purge_in_prime_tower.value || ! config.single_extruder_multi_material.value)
        std::fill(wiping_matrix.begin(), wiping_matrix.end(), 0.f);

    // Extract purging volumes for each extruder pair:
    std::vector<std::vector<float>> wipe_volumes;
    const unsigned int number_of_extruders = (unsigned int)(sqrt(wiping_matrix.size())+EPSILON);
    for (size_t i = 0; i<number_of_extruders; ++i)
        wipe_volumes.push_back(std::vector<float>(wiping_matrix.begin()+i*number_of_extruders, wiping_matrix.begin()+(i+1)*number_of_extruders));

    // Also include filament_minimal_purge_on_wipe_tower for SEMM preview.
    for (unsigned int i = 0; i<number_of_extruders; ++i)
        for (unsigned int j = 0; j<number_of_extruders; ++j) {
            wipe_volumes[i][j] *= scale;
            if (config.single_extruder_multi_material.value)
                wipe_volumes[i][j] = std::max<float>(wipe_volumes[i][j], config.filament_minimal_purge_on_wipe_tower.get_at(j));
        }

    return wipe_volumes;
}

static float get_wipe_depth(float volume, float layer_height, float perimeter_width, float extra_flow, float extra_spacing, float width)
{
    float length_to_extrude = (volume_to_length(volume, perimeter_width, layer_height)) / extra_flow;
    length_to_extrude = std::max(length_to_extrude,0.f);

	return (int(length_to_extrude / width) + 1) * perimeter_width * extra_spacing;
}

// Appends a toolchange into m_plan and calculates neccessary depth of the corresponding box
void WipeTower2::plan_toolchange(float z_par, float layer_height_par, unsigned int old_tool,
                                unsigned int new_tool, float wipe_volume, bool has_model_geometry)
{
    // Planning runs with the widest nozzle; generation switches to each tool's own width.
    if (m_plan_perimeter_width > 0.f)
        m_perimeter_width = m_plan_perimeter_width;

    if (m_use_bambu_blocks) {
        assert(m_plan.empty() || m_plan.back().z <= z_par + WT_EPSILON);
        if (m_plan.empty() || m_plan.back().z + WT_EPSILON < z_par) {
            m_plan.push_back(WipeTowerInfo(z_par, layer_height_par));
            m_layer_info = m_plan.end();
        }
        m_plan.back().has_model_geometry |= has_model_geometry;
        if (m_first_layer_idx == size_t(-1) && (!m_no_sparse_layers || old_tool != new_tool || m_plan.size() == 1))
            m_first_layer_idx = m_plan.size() - 1;
        if (old_tool == new_tool)
            return;
        m_plan.back().tool_changes.push_back(make_toolchange_bambu(old_tool, new_tool, layer_height_par, wipe_volume, int(m_plan.size()) - 1));
        return;
    }

	assert(m_plan.empty() || m_plan.back().z <= z_par + WT_EPSILON);	// refuses to add a layer below the last one

	if (m_plan.empty() || m_plan.back().z + WT_EPSILON < z_par) { // if we moved to a new layer, we'll add it to m_plan first
		m_plan.push_back(WipeTowerInfo(z_par, layer_height_par));
		m_layer_info = m_plan.end();
	}
    m_plan.back().has_model_geometry |= has_model_geometry;

    if (m_first_layer_idx == size_t(-1) && (! m_no_sparse_layers || old_tool != new_tool || m_plan.size() == 1))
        m_first_layer_idx = m_plan.size() - 1;

    if (old_tool == new_tool)	// new layer without toolchanges - we are done
        return;

    m_plan.back().tool_changes.push_back(make_toolchange(old_tool, new_tool, layer_height_par, wipe_volume));
}

// Orca: append a Local-Z pass toolchange to the current layer. Local-Z passes
// are printed as extra toolchanges inside a nominal layer, but they are kept in
// a separate list so the normal per-layer toolchange sequence and G-code order
// are unchanged.
void WipeTower2::plan_local_z_toolchange(float z_par, float layer_height_par, unsigned int old_tool,
                                         unsigned int new_tool, float wipe_volume, bool has_model_geometry)
{
    if (m_plan_perimeter_width > 0.f)
        m_perimeter_width = m_plan_perimeter_width;

    if (m_use_bambu_blocks) {
        assert(m_plan.empty() || m_plan.back().z <= z_par + WT_EPSILON);
        if (m_plan.empty() || m_plan.back().z + WT_EPSILON < z_par) {
            m_plan.push_back(WipeTowerInfo(z_par, layer_height_par));
            m_layer_info = m_plan.end();
        }
        m_plan.back().has_model_geometry |= has_model_geometry;
        if (m_first_layer_idx == size_t(-1) && (!m_no_sparse_layers || old_tool != new_tool || m_plan.size() == 1))
            m_first_layer_idx = m_plan.size() - 1;
        if (old_tool == new_tool)
            return;
        m_plan.back().local_z_tool_changes.push_back(make_toolchange_bambu(old_tool, new_tool, layer_height_par, wipe_volume, int(m_plan.size()) - 1));
        return;
    }

    assert(m_plan.empty() || m_plan.back().z <= z_par + WT_EPSILON);

    if (m_plan.empty() || m_plan.back().z + WT_EPSILON < z_par) {
        m_plan.push_back(WipeTowerInfo(z_par, layer_height_par));
        m_layer_info = m_plan.end();
    }
    m_plan.back().has_model_geometry |= has_model_geometry;

    if (m_first_layer_idx == size_t(-1) && (!m_no_sparse_layers || old_tool != new_tool || m_plan.size() == 1))
        m_first_layer_idx = m_plan.size() - 1;

    if (old_tool == new_tool)
        return;

    m_plan.back().local_z_tool_changes.push_back(make_toolchange(old_tool, new_tool, layer_height_par, wipe_volume));
}

WipeTower2::WipeTowerInfo::ToolChange WipeTower2::make_toolchange(unsigned int old_tool, unsigned int new_tool,
                                                                  float layer_height_par, float wipe_volume)
{
    // this is an actual toolchange - let's calculate depth to reserve on the wipe tower
    // Multi nozzle diameter: ramming depth uses the old nozzle's width, the wipe depth the new one. The
    // usable strip width is a fixed reference (widest nozzle) so every strip stays inside the shell band.
    const float old_tool_width = tool_line_width(old_tool);
    const float new_tool_width = tool_line_width(new_tool);
    const float box_inset_x    = plan_width();
    const float width          = std::max(1.f, m_wipe_tower_width - 2.f * box_inset_x);
    const bool  do_ramming     = (m_semm && m_enable_filament_ramming) || m_filpar[old_tool].multitool_ramming;
    const float ramming_width  = old_tool_width * m_wipe_tower_ramming_width_ratio;
    const float ramming_vol    = m_semm
        ? 0.25f * std::accumulate(m_filpar[old_tool].ramming_speed.begin(), m_filpar[old_tool].ramming_speed.end(), 0.f)
        : (!m_filpar[old_tool].ramming_speed.empty()
           ? m_filpar[old_tool].ramming_speed.front() * m_filpar[old_tool].multitool_ramming_time
           : 0.f);
    const float ramming_usable_width = std::max(1.f, width - 2.f * old_tool_width);
    float length_to_extrude = volume_to_length(ramming_vol, ramming_width, layer_height_par);
    const float ram_y_step = ramming_width * m_filpar[old_tool].ramming_step_multiplicator * m_extra_spacing_ramming;
    // Orca: Set ramming depth to 0 if ramming is disabled. Reserve half-line alignment margin.
    float ramming_depth = do_ramming
        ? ((int(length_to_extrude / ramming_usable_width) + 1) * ram_y_step + 0.5f * ramming_width)
        : 0.f;
    float first_wipe_line = - (ramming_usable_width * ((length_to_extrude / ramming_usable_width) - int(length_to_extrude / ramming_usable_width)) - ramming_usable_width);
    if (! do_ramming) {
        // The partial first wipe line only exists when a ramming sequence stopped in the middle of the
        // strip. Without ramming the wipe starts at the left edge of the cleaning box and its first row is
        // a full line, so reserving the partial volume under-sizes the strip by up to one row and pushes
        // the last row into the sparse fill.
        first_wipe_line = 0.f;
    }

    float first_wipe_volume = do_ramming ? length_to_volume(first_wipe_line, new_tool_width * m_extra_flow, layer_height_par) : 0.f;

    // ORCA: Keep wipe-depth planning consistent with toolchange_Wipe().
    // ORCA: On the first layer, toolchange_Wipe() advances purge rows using
    // ORCA: m_extra_flow * m_perimeter_width, while later layers use
    // ORCA: m_extra_spacing_wipe * m_perimeter_width.
    const bool first_layer_plan = (m_plan.size() - 1) == m_first_layer_idx;
    const float planning_spacing = first_layer_plan ? m_extra_flow : m_extra_spacing_wipe;

    const float wipe_line_width = new_tool_width * m_extra_flow;
    const float wipe_usable_width = std::max(1.f, width - 1.5f * wipe_line_width);
    float wiping_depth = get_wipe_depth(std::max(0.f, wipe_volume - first_wipe_volume), layer_height_par, new_tool_width, m_extra_flow, planning_spacing, wipe_usable_width)
                       + 0.5f * wipe_line_width;

    return WipeTowerInfo::ToolChange(old_tool, new_tool, ramming_depth + wiping_depth, ramming_depth, first_wipe_line, wipe_volume, wiping_depth);
}

WipeTower2::WipeTowerInfo::ToolChange WipeTower2::make_toolchange_bambu(unsigned int old_tool, unsigned int new_tool,
                                                                        float layer_height_par, float wipe_volume,
                                                                        int layer_id, float extra_spacing) const
{
    const float old_tool_width = tool_line_width(old_tool);
    const float new_tool_width = tool_line_width(new_tool);
    const float h_old          = slab_height_for(int(old_tool), layer_id, layer_height_par);
    const float h_new          = slab_height_for(int(new_tool), layer_id, layer_height_par);

    const bool  is_first     = (layer_id >= 0 && size_t(layer_id) < m_plan.size())
        ? (std::abs(double(m_plan[layer_id].z - h_new) - tower_bed_z()) < double(WT_EPSILON))
        : ((layer_id == 0) || (size_t(layer_id) == m_first_layer_idx));
    const float wipe_eff_w   = bambu_wipe_eff_width(new_tool, is_first);

    const bool  do_ramming    = tool_has_ramming(old_tool);
    // Ramming extrusion width has to match toolchange_Unload(), which rams with ramming_line_width() =
    // m_perimeter_width * m_wipe_tower_ramming_width_ratio (m_perimeter_width is the old tool's width
    // there). The per-filament ramming_line_width_multiplicator is never used by the unload G-code, so
    // planning with it mismatched the real bead: ramming_depth, ram_y_step and the ramming start point
    // all drifted and the unload began with a short non-extruding Y move.
    const float ramming_width = old_tool_width * m_wipe_tower_ramming_width_ratio;
    const float ram_draw_w    = ramming_width;
    const float ram_wall_w    = outer_wall_width_for_plan_layer(layer_id, h_old);
    const float wipe_wall_w   = outer_wall_width_for_plan_layer(layer_id, h_new);
    const float ram_inset_x   = std::max(old_tool_width, inner_box_x_inset(ram_draw_w, ram_wall_w));
    const float wipe_inset_x  = inner_box_x_inset(wipe_eff_w, wipe_wall_w);

    const float ramming_usable_width = std::max(1.f, m_wipe_tower_width - 2.f * ram_inset_x);
    const float wipe_usable_width    = std::max(1.f, m_wipe_tower_width - 2.f * wipe_inset_x);

    const float ramming_vol   = m_semm
        ? 0.25f * std::accumulate(m_filpar[old_tool].ramming_speed.begin(), m_filpar[old_tool].ramming_speed.end(), 0.f)
        : (!m_filpar[old_tool].ramming_speed.empty()
           ? m_filpar[old_tool].ramming_speed.front() * m_filpar[old_tool].multitool_ramming_time
           : 0.f);
    const float ram_length    = volume_to_length(ramming_vol, ramming_width, h_old);
    const float ram_y_step    = ramming_width * m_filpar[old_tool].ramming_step_multiplicator * m_extra_spacing_ramming;
    const int   ram_lines     = (do_ramming && ram_length > WT_EPSILON)
        ? std::max(1, int(std::ceil(ram_length / ramming_usable_width)))
        : 0;
    const float ramming_depth = strip_envelope_depth(ram_lines, ram_y_step, ramming_width);

    const float wipe_dy      = wipe_y_spacing_bambu(new_tool, h_new, is_first, false, extra_spacing);
    const float min_purge    = !m_semm
        ? 0.f
        : m_filpar[new_tool].filament_minimal_purge_on_wipe_tower;
    const float eff_wipe_vol = (old_tool != new_tool || wipe_volume > WT_EPSILON)
        ? std::max(wipe_volume, min_purge)
        : 0.f;
    float plan_wipe_vol = eff_wipe_vol;
    if (m_enable_tower_interface_features && old_tool != new_tool && new_tool < m_filpar.size()) {
        const float extra_purge_length = m_filpar[new_tool].tower_interface_purge_length;
        if (extra_purge_length > 0.f)
            plan_wipe_vol += extra_purge_length * m_filpar[new_tool].filament_area;
    }
    const float wipe_len     = volume_to_length(plan_wipe_vol, new_tool_width, h_new);
    const int   wipe_lines   = bambu_wipe_line_count(wipe_len, wipe_usable_width);
    const float wiping_depth = (!m_semm && !is_first)
        ? (wipe_lines <= 0 ? 0.f : float(wipe_lines) * std::max(wipe_dy, wipe_eff_w))
        : strip_envelope_depth(wipe_lines, wipe_dy, wipe_eff_w);

    return WipeTowerInfo::ToolChange(old_tool, new_tool, ramming_depth + wiping_depth, ramming_depth, 0.f, eff_wipe_vol, wiping_depth);
}



void WipeTower2::plan_tower()
{
	// Calculate m_wipe_tower_depth (maximum depth for all the layers) and propagate depths downwards
	m_wipe_tower_depth = 0.f;
	for (auto& layer : m_plan)
		layer.depth = 0.f;
    m_wipe_tower_height = m_plan.empty() ? 0.f : m_plan.back().z;
    m_current_height = 0.f;
    m_first_tower_layer = true;
	
    for (int layer_index = int(m_plan.size()) - 1; layer_index >= 0; --layer_index)
	{
		float this_layer_depth = std::max(m_plan[layer_index].depth, m_plan[layer_index].toolchanges_depth());
		m_plan[layer_index].depth = this_layer_depth;
		
		if (this_layer_depth > m_wipe_tower_depth - m_perimeter_width)
			m_wipe_tower_depth = this_layer_depth + m_perimeter_width;

		for (int i = layer_index - 1; i >= 0 ; i--)
		{
			if (m_plan[i].depth - this_layer_depth < 2*m_perimeter_width )
				m_plan[i].depth = this_layer_depth;
		}
	}
}

void WipeTower2::save_on_last_wipe()
{
    for (m_layer_info=m_plan.begin();m_layer_info<m_plan.end();++m_layer_info) {
        set_layer(m_layer_info->z, m_layer_info->height, 0, m_layer_info->z == m_plan.front().z, m_layer_info->z == m_plan.back().z);
        if (m_layer_info->tool_changes.empty() && m_layer_info->local_z_tool_changes.empty())   // we have no way to save anything on an empty layer
            continue;

        for (const WipeTowerInfo::ToolChange &local_z_tc : m_layer_info->local_z_tool_changes) {
            m_active_local_z_tool_change = &local_z_tc;
            tool_change(local_z_tc.new_tool);
            m_active_local_z_tool_change = nullptr;
        }

        if (m_layer_info->tool_changes.empty())
            continue;

        // Which toolchange will finish_layer extrusions be subtracted from?
        int idx = first_toolchange_to_nonsoluble(m_layer_info->tool_changes);

        if (idx == -1) {
            // In this case, finish_layer will be called at the very beginning.
            finish_layer().total_extrusion_length_in_plane();
        }

        for (int i=0; i<int(m_layer_info->tool_changes.size()); ++i) {
            auto& toolchange = m_layer_info->tool_changes[i];
            tool_change(toolchange.new_tool);

            if (i == idx) {
                float width = m_wipe_tower_width - 3*m_perimeter_width; // width we draw into

                float volume_to_save = length_to_volume(finish_layer().total_extrusion_length_in_plane(), m_perimeter_width, m_layer_info->height);
                float volume_left_to_wipe = std::max(m_filpar[toolchange.new_tool].filament_minimal_purge_on_wipe_tower, toolchange.wipe_volume_total - volume_to_save);
                float volume_we_need_depth_for = std::max(0.f, volume_left_to_wipe - length_to_volume(toolchange.first_wipe_line, m_perimeter_width*m_extra_flow, m_layer_info->height));
                
                // ORCA: Keep wipe-depth planning consistent with toolchange_Wipe().
                // ORCA: On the first layer, toolchange_Wipe() advances purge rows using
                // ORCA: m_extra_flow * m_perimeter_width, while later layers use
                // ORCA: m_extra_spacing_wipe * m_perimeter_width.
                // ORCA: float dy = (is_first_layer() ? m_extra_flow : m_extra_spacing_wipe) * m_perimeter_width;
                // ORCA: Use the same spacing here so reserved depth matches consumed depth
                // ORCA: and first-layer purge segments do not leave visible gaps.
                const bool first_layer_plan = size_t(m_layer_info - m_plan.begin()) == m_first_layer_idx;
                const float planning_spacing = first_layer_plan ? m_extra_flow : m_extra_spacing_wipe;
                
                float depth_to_wipe = get_wipe_depth(volume_we_need_depth_for, m_layer_info->height, m_perimeter_width, m_extra_flow, planning_spacing, width);

                toolchange.required_depth = toolchange.ramming_depth + depth_to_wipe;
                toolchange.wipe_volume = volume_left_to_wipe;
            }
        }
    }
}


// Return index of first toolchange that switches to non-soluble extruder
// ot -1 if there is no such toolchange.
int WipeTower2::first_toolchange_to_nonsoluble(
        const std::vector<WipeTowerInfo::ToolChange>& tool_changes) const
{
    // If a specific wipe tower filament is forced, use it to decide where to finish the layer.
    if (m_wipe_tower_filament > 0) {
        for (size_t idx = 0; idx < tool_changes.size(); ++idx) {
            if (!m_filpar[tool_changes[idx].new_tool].is_soluble)
                return idx;
        }
        return -1;
    }
    // Orca: allow calculation of the required depth and wipe volume for soluble toolchanges as well.
    return tool_changes.empty() ? -1 : 0;
}

static WipeTower::ToolChangeResult merge_tcr(WipeTower::ToolChangeResult& first,
                                             WipeTower::ToolChangeResult& second)
{
    assert(first.new_tool == second.initial_tool);
    WipeTower::ToolChangeResult out = first;
    out.is_contact     = first.is_contact || second.is_contact;
    out.is_bed_contact = first.is_bed_contact || second.is_bed_contact;
    out.force_travel   = first.force_travel || second.force_travel;

    if (first.end_pos != second.start_pos) {
        out.gcode += "G1 X" + Slic3r::float_to_string_decimal_point(second.start_pos.x(), 3)
                     + " Y" + Slic3r::float_to_string_decimal_point(second.start_pos.y(), 3)
                     + " F7200\n";
    }

    // The first part may have retracted at its end (toolchange bulk retraction). The appended
    // finish layer starts with an extrusion, so restore the filament first.
    if (first.end_retracted > float(EPSILON)) {
        out.gcode += "G1 E" + Slic3r::float_to_string_decimal_point(first.end_retracted, 4)
                   + " F1800\n";
    }

    out.gcode += second.gcode;
    out.extrusions.insert(out.extrusions.end(), second.extrusions.begin(), second.extrusions.end());
    out.elapsed_time = first.elapsed_time + second.elapsed_time;
    out.end_pos      = second.end_pos;
    out.wipe_path    = second.wipe_path;
    out.initial_tool = first.initial_tool;
    out.new_tool     = second.new_tool;
    out.purge_volume += second.purge_volume;

    if (second.initial_tool != second.new_tool) {
        out.print_z         = second.print_z;
        out.layer_height    = second.layer_height;
        out.is_finish_first = true;
    } else {
        out.print_z = first.print_z;
    }
    out.end_retracted     = second.end_retracted;
    out.end_restart_extra = second.end_restart_extra;
    return out;
}

template<typename Vec, typename Fn>
static void for_each_layer_tc(const Vec &local_z_tcs, const Vec &tcs, Fn &&fn)
{
    for (const auto &tc : local_z_tcs)
        fn(tc);
    for (const auto &tc : tcs)
        fn(tc);
}

WipeTower::ToolChangeResult WipeTower2::merge_tcr_bambu(WipeTower::ToolChangeResult &first, WipeTower::ToolChangeResult &second, bool direct_to_outer_wall) const
{
    assert(first.new_tool == second.initial_tool);
    WipeTower::ToolChangeResult out = first;
    out.is_contact     = first.is_contact || second.is_contact;
    out.is_bed_contact = first.is_bed_contact || second.is_bed_contact;
    out.force_travel   = first.force_travel || second.force_travel;

    const bool second_is_tc          = (second.initial_tool != second.new_tool);
    const bool second_starts_with_tc = second.is_tool_change && !second.is_finish_first;
    if ((first.end_pos - second.start_pos).norm() > float(EPSILON) &&
        (!second_starts_with_tc || tool_has_ramming(size_t(second.initial_tool)))) {
        const size_t t_idx = size_t(std::max(0, first.new_tool));
        const float ret_l  = (t_idx < m_filpar.size() && m_filpar[t_idx].retract_length > WT_EPSILON)
            ? m_filpar[t_idx].retract_length : 0.4f;
        const int ret_f = int(std::lround(
            (t_idx < m_filpar.size() && m_filpar[t_idx].retract_speed > WT_EPSILON)
            ? m_filpar[t_idx].retract_speed * 60.f : 1800.f));
        const int deret_f = int(std::lround(
            (t_idx < m_filpar.size() && m_filpar[t_idx].deretract_speed > WT_EPSILON)
            ? m_filpar[t_idx].deretract_speed * 60.f : float(ret_f)));
        const int trv_f  = int(std::lround(m_travel_speed > WT_EPSILON ? m_travel_speed * 60.f : 30000.f));
        const int wipe_f = int(std::lround(std::max(10.f, m_wipe_speed) * 60.f));

        // The first TCR may already have retracted at its end (toolchange bulk retraction).
        // Do not retract a second time in that case; only travel and restore the extrusion.
        const float already_retracted = std::max(0.f, first.end_retracted);
        const float deretract_l       = (already_retracted > WT_EPSILON) ? already_retracted : ret_l;
        const bool  flat_to_outer_wall = direct_to_outer_wall && !second_is_tc &&
            std::abs(first.print_z - second.print_z) <= WT_EPSILON &&
            already_retracted <= WT_EPSILON &&
            (first.end_pos - second.start_pos).norm() <= 3.0f;
        if (flat_to_outer_wall) {
            out.gcode += "G1 X" + Slic3r::float_to_string_decimal_point(second.start_pos.x(), 3)
                       + " Y" + Slic3r::float_to_string_decimal_point(second.start_pos.y(), 3)
                       + " F" + std::to_string(trv_f) + WipeTower::never_skip_tag() + "\n";
        } else {
            // Where the nozzle actually stands when the cross-block travel starts: the optional wipe
            // path below moves it away from first.end_pos.
            Vec2f lift_from = first.end_pos;
            if (already_retracted <= WT_EPSILON) {
                const bool  wipe_enabled = (t_idx < m_filpar.size()) && m_filpar[t_idx].wipe_enabled;
                const float wipe_dist    = (t_idx < m_filpar.size()) ? m_filpar[t_idx].wipe_dist : 0.f;
                const float rbw          = (t_idx < m_filpar.size()) ? m_filpar[t_idx].retract_before_wipe : 1.f;

                std::vector<Vec2f> wpath = first.wipe_path;
                if (wpath.size() >= 2) {
                    const float d_front = (wpath.front() - first.end_pos).norm();
                    const float d_back  = (wpath.back() - first.end_pos).norm();
                    if (d_back < d_front && d_back <= 0.1f)
                        std::reverse(wpath.begin(), wpath.end());
                }

                std::vector<Vec2f> clipped;
                float              path_len = 0.f;
                if (wipe_enabled && wipe_dist > WT_EPSILON && wpath.size() >= 2 && (wpath.front() - first.end_pos).norm() <= 0.1f) {
                    clipped.push_back(wpath.front());
                    float rem  = wipe_dist;
                    Vec2f prev = wpath.front();
                    for (size_t k = 1; k < wpath.size() && rem > 1e-4f; ++k) {
                        const float seg = (wpath[k] - prev).norm();
                        if (seg <= 1e-4f)
                            continue;
                        if (seg >= rem) {
                            const Vec2f cut = prev + (wpath[k] - prev) * (rem / seg);
                            clipped.push_back(cut);
                            path_len += rem;
                            rem = 0.f;
                            break;
                        }
                        clipped.push_back(wpath[k]);
                        path_len += seg;
                        rem -= seg;
                        prev = wpath[k];
                    }
                }

                if (path_len > 0.05f && clipped.size() >= 2) {
                    float       e_before     = ret_l * rbw;
                    const float max_e_during = (float(ret_f) / float(wipe_f)) * path_len;
                    const float e_during     = std::min(std::max(0.f, ret_l - e_before), max_e_during);
                    e_before                 = ret_l - e_during;

                    if (e_before > 1e-4f)
                        out.gcode += "G1 E-" + Slic3r::float_to_string_decimal_point(e_before, 4)
                                   + " F" + std::to_string(ret_f) + "\n";
                    out.gcode += ";WIPE_START\n";
                    out.gcode += "G1 F" + std::to_string(wipe_f) + "\n";
                    for (size_t k = 1; k < clipped.size(); ++k) {
                        const float seg = (clipped[k] - clipped[k - 1]).norm();
                        if (seg <= 1e-4f)
                            continue;
                        const float seg_e = e_during * (seg / path_len);
                        out.gcode += "G1 X" + Slic3r::float_to_string_decimal_point(clipped[k].x(), 3)
                                   + " Y" + Slic3r::float_to_string_decimal_point(clipped[k].y(), 3);
                        if (seg_e > 1e-5f)
                            out.gcode += " E-" + Slic3r::float_to_string_decimal_point(seg_e, 5);
                        if (k == 1)
                            out.gcode += " F" + std::to_string(wipe_f);
                        out.gcode += WipeTower::never_skip_tag() + "\n";
                    }
                    out.gcode += ";WIPE_END\n";
                    lift_from = clipped.back();
                } else {
                    out.gcode += "G1 E-" + Slic3r::float_to_string_decimal_point(ret_l, 4)
                               + " F" + std::to_string(ret_f) + "\n";
                }
            }
            // Hop over the tower wall before the flat inter-block travel. Without it the nozzle
            // dragged the oozing bead sideways across the freshly printed wall.
            const float z_layer    = second.print_z + m_z_offset;
            const float z_hop_base = std::max(first.print_z, second.print_z) + m_z_offset;
            const float z_hop      = std::max(0.4f, m_layer_height);
            const Vec2f delta      = second.start_pos - lift_from;
            const float dist       = delta.norm();
            if (dist > 0.5f) {
                // Ramp lift: raise Z while the nozzle is still moving, so a wide nozzle's bead is
                // sheared off instead of being stretched into a blob by a pure vertical pull.
                const float ramp_xy = std::min(3.0f, dist);
                const Vec2f ramp_pt = lift_from + delta * (ramp_xy / dist);
                out.gcode += "G1 X" + Slic3r::float_to_string_decimal_point(ramp_pt.x(), 3)
                           + " Y" + Slic3r::float_to_string_decimal_point(ramp_pt.y(), 3)
                           + " Z" + Slic3r::float_to_string_decimal_point(z_hop_base + z_hop, 3)
                           + " F" + std::to_string(trv_f) + WipeTower::never_skip_tag() + "\n";
                if (dist > ramp_xy + 1e-3f)
                    out.gcode += "G1 X" + Slic3r::float_to_string_decimal_point(second.start_pos.x(), 3)
                               + " Y" + Slic3r::float_to_string_decimal_point(second.start_pos.y(), 3)
                               + " F" + std::to_string(trv_f) + WipeTower::never_skip_tag() + "\n";
            } else {
                // Too short for a ramp: fall back to the vertical hop.
                out.gcode += "G1 Z" + Slic3r::float_to_string_decimal_point(z_hop_base + z_hop, 3)
                           + " F" + std::to_string(trv_f) + WipeTower::never_skip_tag() + "\n";
                out.gcode += "G1 X" + Slic3r::float_to_string_decimal_point(second.start_pos.x(), 3)
                           + " Y" + Slic3r::float_to_string_decimal_point(second.start_pos.y(), 3)
                           + " F" + std::to_string(trv_f) + WipeTower::never_skip_tag() + "\n";
            }
            out.gcode += "G1 Z" + Slic3r::float_to_string_decimal_point(z_layer, 3)
                       + " F" + std::to_string(trv_f) + WipeTower::never_skip_tag() + "\n";
            out.gcode += "G1 E" + Slic3r::float_to_string_decimal_point(deretract_l, 4)
                       + " F" + std::to_string(deret_f) + "\n";
        }
    }

    out.gcode += second.gcode;
    out.extrusions.insert(out.extrusions.end(), second.extrusions.begin(), second.extrusions.end());
    out.elapsed_time += second.elapsed_time;
    out.end_pos       = second.end_pos;
    out.wipe_path     = second.wipe_path;
    out.initial_tool  = first.initial_tool;
    out.new_tool      = second.new_tool;
    out.purge_volume += second.purge_volume;

    if (first.is_tool_change) {
        out.is_tool_change        = true;
        out.tool_change_start_pos = first.tool_change_start_pos;
    } else if (second.is_tool_change) {
        out.is_tool_change        = true;
        out.tool_change_start_pos = second.tool_change_start_pos;
    } else {
        out.is_tool_change = false;
    }

    if (second_is_tc) {
        out.print_z         = second.print_z;
        out.layer_height    = second.layer_height;
        out.is_finish_first = true;
    } else {
        out.print_z = first.print_z;
    }
    out.end_retracted     = second.end_retracted;
    out.end_restart_extra = second.end_restart_extra;
    return out;
}

bool WipeTower2::tool_has_ramming(size_t tool) const
{
    if (tool >= m_filpar.size())
        return false;
    return (m_semm && m_enable_filament_ramming) || m_filpar[tool].multitool_ramming;
}

bool WipeTower2::is_tpu_filament(int filament_id) const
{
    return filament_id >= 0 && size_t(filament_id) < m_filpar.size() &&
           boost::icontains(m_filpar[filament_id].material, "TPU");
}

bool WipeTower2::is_petg_filament(int filament_id) const
{
    return filament_id >= 0 && size_t(filament_id) < m_filpar.size() &&
           boost::icontains(m_filpar[filament_id].material, "PETG");
}

void WipeTower2::build_effective_filament_categories()
{
    const size_t n = std::max(m_filpar.size(), m_filament_categories.size());
    m_effective_filament_categories.assign(n, 0);

    bool has_distinct_user_cats = false;
    if (!m_filament_categories.empty()) {
        const int first_cat = m_filament_categories.front();
        for (size_t i = 1; i < m_filament_categories.size(); ++i) {
            if (m_filament_categories[i] != first_cat) {
                has_distinct_user_cats = true;
                break;
            }
        }
    }
    if (has_distinct_user_cats) {
        for (size_t i = 0; i < m_filament_categories.size(); ++i)
            m_effective_filament_categories[i] = m_filament_categories[i];
        return;
    }

    std::unordered_map<std::string, int> mat_to_cat;
    int next_cat = 1;
    for (size_t i = 0; i < m_filpar.size(); ++i) {
        std::string mat = m_filpar[i].material;
        boost::trim(mat);
        boost::to_upper(mat);
        if (mat.empty()) {
            m_effective_filament_categories[i] = 0;
            continue;
        }
        auto [it, inserted] = mat_to_cat.emplace(mat, next_cat);
        if (inserted)
            ++next_cat;
        m_effective_filament_categories[i] = it->second;
    }
}

int WipeTower2::get_filament_category(int filament_id) const
{
    const auto &cats = !m_effective_filament_categories.empty() ? m_effective_filament_categories : m_filament_categories;
    if (filament_id < 0 || size_t(filament_id) >= cats.size())
        return 0;
    return cats[filament_id];
}

int WipeTower2::get_block_key(int filament_id, int layer_id) const
{
    const float d = tool_nozzle_diameter(size_t(std::max(0, filament_id)));
    // The lane comes from plan_merged_slabs(); before it runs (or for layers without a planned purge in
    // this group) the filament uses lane 0 of its (category, nozzle) bucket.
    int lane = 0;
    if (layer_id >= 0 && size_t(layer_id) < m_lane_assignment.size()) {
        const auto &assignment = m_lane_assignment[size_t(layer_id)];
        const auto  it         = assignment.find(filament_id);
        if (it != assignment.end())
            lane = it->second;
    }
    return encode_block_key(get_filament_category(filament_id), d, lane);
}

float WipeTower2::bucket_max_nozzle_diameter(int block_key) const
{
    float max_d = 0.f;
    if (!m_used_tools_in_plan.empty()) {
        for (size_t t = 0; t < m_used_tools_in_plan.size(); ++t) {
            if (m_used_tools_in_plan[t] && same_block_bucket(int(t), block_key))
                max_d = std::max(max_d, tool_nozzle_diameter(t));
        }
    } else if (!m_plan.empty()) {
        auto consider = [&](int fid) {
            if (same_block_bucket(fid, block_key))
                max_d = std::max(max_d, tool_nozzle_diameter(size_t(fid)));
        };
        consider(int(m_current_tool));
        for (const auto &layer : m_plan) {
            for (const auto &tc : layer.local_z_tool_changes) {
                consider(int(tc.old_tool));
                consider(int(tc.new_tool));
            }
            for (const auto &tc : layer.tool_changes) {
                consider(int(tc.old_tool));
                consider(int(tc.new_tool));
            }
        }
    }
    if (max_d <= WT_EPSILON) {
        for (int id = 0; id < int(m_filpar.size()); ++id) {
            if (m_filpar[id].nozzle_diameter > WT_EPSILON && same_block_bucket(id, block_key))
                max_d = std::max(max_d, m_filpar[id].nozzle_diameter);
        }
    }
    return max_d > WT_EPSILON ? max_d : decode_block_nozzle(block_key);
}

float WipeTower2::bucket_min_nozzle_diameter(int block_key) const
{
    float min_d = 0.f;
    auto consider_min = [&](int fid) {
        if (!same_block_bucket(fid, block_key))
            return;
        const float d = tool_nozzle_diameter(size_t(fid));
        if (d > WT_EPSILON)
            min_d = (min_d <= WT_EPSILON) ? d : std::min(min_d, d);
    };
    if (!m_used_tools_in_plan.empty()) {
        for (size_t t = 0; t < m_used_tools_in_plan.size(); ++t) {
            if (m_used_tools_in_plan[t])
                consider_min(int(t));
        }
    } else if (!m_plan.empty()) {
        consider_min(int(m_current_tool));
        for (const auto &layer : m_plan) {
            for (const auto &tc : layer.local_z_tool_changes) {
                consider_min(int(tc.old_tool));
                consider_min(int(tc.new_tool));
            }
            for (const auto &tc : layer.tool_changes) {
                consider_min(int(tc.old_tool));
                consider_min(int(tc.new_tool));
            }
        }
    }
    if (min_d <= WT_EPSILON) {
        for (int id = 0; id < int(m_filpar.size()); ++id) {
            if (m_filpar[id].nozzle_diameter > WT_EPSILON && same_block_bucket(id, block_key))
                min_d = (min_d <= WT_EPSILON) ? m_filpar[id].nozzle_diameter : std::min(min_d, m_filpar[id].nozzle_diameter);
        }
    }
    return min_d > WT_EPSILON ? min_d : decode_block_nozzle(block_key);
}

WipeTower2::WipeTowerBlock *WipeTower2::get_block_by_category(int block_key, bool create)
{
    auto iter = std::find_if(m_wipe_tower_blocks.begin(), m_wipe_tower_blocks.end(),
                             [&block_key](const WipeTowerBlock &item) { return item.block_key == block_key; });
    if (iter != m_wipe_tower_blocks.end())
        return &(*iter);
    if (create) {
        WipeTowerBlock new_block;
        new_block.block_id                       = int(m_wipe_tower_blocks.size());
        new_block.block_key                      = block_key;
        new_block.filament_adhesiveness_category = decode_block_category(block_key);
        m_wipe_tower_blocks.emplace_back(std::move(new_block));
        return &m_wipe_tower_blocks.back();
    }
    return nullptr;
}

void WipeTower2::add_depth_to_block(int /*filament_id*/, int block_key, float depth, bool is_ramming)
{
    if (depth <= WT_EPSILON || m_cur_layer_id >= m_all_layers_depth.size())
        return;
    std::vector<BlockDepthInfo> &layer_depth = m_all_layers_depth[m_cur_layer_id];
    auto iter = std::find_if(layer_depth.begin(), layer_depth.end(),
                             [&block_key](const BlockDepthInfo &item) { return item.category == block_key; });
    if (iter != layer_depth.end()) {
        iter->depth += depth;
        if (is_ramming)
            iter->ramming_depth += depth;
    } else {
        BlockDepthInfo new_block;
        new_block.category = block_key;
        new_block.depth    = depth;
        if (is_ramming)
            new_block.ramming_depth += depth;
        layer_depth.emplace_back(std::move(new_block));
    }
}

void WipeTower2::reset_block_status()
{
    for (auto &block : m_wipe_tower_blocks) {
        block.cur_depth               = block.start_depth;
        block.last_filament_change_id = -1;
        block.last_ramming_id         = -1;
    }
}

bool WipeTower2::layer_is_skipped(int layer_id) const
{
    return layer_id >= 0 && size_t(layer_id) < m_layer_skipped.size() && m_layer_skipped[layer_id] != 0;
}

float WipeTower2::layer_slab_height(int layer_id, float fallback) const
{
    if (layer_id >= 0 && size_t(layer_id) < m_layer_slab_height.size() && m_layer_slab_height[layer_id] > 0.f)
        return m_layer_slab_height[layer_id];
    return fallback;
}

float WipeTower2::slab_height_for(int filament_id, int layer_id, float fallback) const
{
    if (layer_id >= 0 && size_t(layer_id) < m_block_slab_height.size()) {
        const auto iter = m_block_slab_height[layer_id].find(get_block_key(filament_id, layer_id));
        if (iter != m_block_slab_height[layer_id].end() && iter->second > 0.f)
            return iter->second;
    }
    return layer_slab_height(layer_id, fallback);
}

int WipeTower2::first_printed_layer_idx() const
{
    const int first = (m_first_layer_idx == size_t(-1)) ? 0 : int(m_first_layer_idx);
    int printed     = first;
    while (printed < int(m_plan.size()) && layer_is_skipped(printed))
        ++printed;
    return printed < int(m_plan.size()) ? printed : first;
}

double WipeTower2::tower_bed_z() const
{
    if (m_plan.empty())
        return 0.;
    const int first = (m_first_layer_idx == size_t(-1)) ? 0 : int(m_first_layer_idx);
    return double(m_plan[first].z - m_plan[first].height);
}

bool WipeTower2::is_first_layer_for_slab(float slab_height) const
{
    if (m_plan.empty() || m_cur_layer_id >= m_plan.size())
        return false;
    return std::abs(double(m_plan[m_cur_layer_id].z - slab_height) - tower_bed_z()) < double(WT_EPSILON);
}

bool WipeTower2::merged_fill_active() const
{
    return !m_plan.empty() && m_multi_diameter_print && !m_no_sparse_layers;
}

int WipeTower2::loaded_filament(int layer_id) const
{
    for (int l = std::min(layer_id, int(m_plan.size())) - 1; l >= 0; --l) {
        if (!m_plan[l].tool_changes.empty())
            return int(m_plan[l].tool_changes.back().new_tool);
        if (!m_plan[l].local_z_tool_changes.empty())
            return int(m_plan[l].local_z_tool_changes.back().new_tool);
    }
    return -1;
}

float WipeTower2::band_fill_depth(const WipeTowerBlock &block, int layer_id) const
{
    if (layer_id >= 0 && size_t(layer_id) < block.layer_depths.size())
        return block.layer_depths[layer_id];
    return block.depth;
}

float WipeTower2::min_layer_height_for_filament(int filament_id) const
{
    const float diameter = (filament_id >= 0 && size_t(filament_id) < m_filpar.size()) ? m_filpar[filament_id].nozzle_diameter : 0.f;
    return diameter > 0.f ? float(adaptive_layer_height_range(diameter).min_height) : 0.f;
}

float WipeTower2::max_layer_height_for_filament(int filament_id) const
{
    const float diameter = (filament_id >= 0 && size_t(filament_id) < m_filpar.size()) ? m_filpar[filament_id].nozzle_diameter : 0.f;
    return diameter > 0.f ? float(adaptive_layer_height_range(diameter).max_height) : std::numeric_limits<float>::max();
}

bool WipeTower2::filament_can_print_height(int filament_id, float height) const
{
    return height + WT_EPSILON >= min_layer_height_for_filament(filament_id) &&
           height <= max_layer_height_for_filament(filament_id) + WT_EPSILON;
}

size_t WipeTower2::preferred_band_size_for_filament(int filament_id) const
{
    const float diameter  = (filament_id >= 0 && size_t(filament_id) < m_filpar.size()) ? m_filpar[filament_id].nozzle_diameter : 0.f;
    const float reference = m_tower_grid_reference_nozzle > 0.f ? m_tower_grid_reference_nozzle : m_tower_grid_nozzle_diameter;
    return adaptive_layer_band_size(diameter, reference, m_tower_grid_layer_height);
}

float WipeTower2::preferred_height_for_filament(int filament_id) const
{
    if (m_tower_grid_layer_height <= WT_EPSILON)
        return min_layer_height_for_filament(filament_id);
    return float(preferred_band_size_for_filament(filament_id)) * m_tower_grid_layer_height;
}

bool WipeTower2::absorb_run_into_next_layer(int run_begin, int run_end)
{
    const int above = run_end + 1;
    if (above >= int(m_plan.size()) || (m_plan[above].tool_changes.empty() && m_plan[above].local_z_tool_changes.empty()))
        return false;

    float grown = m_plan[above].height;
    for (int layer_id = run_begin; layer_id <= run_end; ++layer_id)
        grown += m_plan[layer_id].height;

    bool ok = true;
    for_each_layer_tc(m_plan[above].local_z_tool_changes, m_plan[above].tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
        if (!filament_can_print_height(int(tc.new_tool), grown))
            ok = false;
        if (tool_has_ramming(tc.old_tool) && !filament_can_print_height(int(tc.old_tool), grown))
            ok = false;
    });
    if (!ok)
        return false;

    for (int layer_id = run_begin; layer_id <= run_end; ++layer_id) {
        m_layer_skipped[layer_id]     = 1;
        m_layer_slab_height[layer_id] = 0.f;
    }
    m_layer_slab_height[above] = grown;
    m_merged_slabs_active      = true;
    return true;
}

void WipeTower2::plan_tower_ladder()
{
    const int layer_count = int(m_plan.size());
    m_layer_slab_height.assign(layer_count, 0.f);
    m_layer_skipped.assign(layer_count, 0);
    m_merged_slabs_active = false;
    for (int layer_id = 0; layer_id < layer_count; ++layer_id)
        m_layer_slab_height[layer_id] = m_plan[layer_id].height;

    if (!merged_fill_active())
        return;

    auto layer_has_tc = [&](int lid) {
        return !m_plan[lid].tool_changes.empty() || !m_plan[lid].local_z_tool_changes.empty();
    };

    std::vector<int> loaded_by_layer(layer_count, -1);
    int loaded = -1;
    for (const WipeTowerInfo &info : m_plan) {
        if (!info.local_z_tool_changes.empty()) { loaded = int(info.local_z_tool_changes.front().old_tool); break; }
        if (!info.tool_changes.empty()) { loaded = int(info.tool_changes.front().old_tool); break; }
    }
    for (int layer_id = 0; layer_id < layer_count; ++layer_id) {
        for_each_layer_tc(m_plan[layer_id].local_z_tool_changes, m_plan[layer_id].tool_changes,
                          [&](const WipeTowerInfo::ToolChange &tc) { loaded = int(tc.new_tool); });
        loaded_by_layer[layer_id] = loaded;
    }

    const int first_layer = (m_first_layer_idx == size_t(-1)) ? 0 : int(m_first_layer_idx);
    std::vector<double> heights;
    heights.reserve(m_plan.size());
    for (const WipeTowerInfo &info : m_plan)
        heights.push_back(info.height);

    const bool pin_first_layer =
        m_foundation_required && first_layer < layer_count &&
        (loaded_by_layer[first_layer] < 0 ||
         filament_can_print_height(loaded_by_layer[first_layer], m_plan[first_layer].height));
    int run_begin = pin_first_layer ? first_layer + 1 : first_layer;
    while (run_begin < layer_count) {
        while (run_begin < layer_count && layer_has_tc(run_begin))
            ++run_begin;
        if (run_begin >= layer_count)
            break;

        int run_end = run_begin;
        while (run_end + 1 < layer_count && !layer_has_tc(run_end + 1) &&
               loaded_by_layer[run_end + 1] == loaded_by_layer[run_begin])
            ++run_end;

        if (!pin_first_layer && run_begin == first_layer && absorb_run_into_next_layer(run_begin, run_end)) {
            run_begin = run_end + 1;
            continue;
        }

        const int filament_id = loaded_by_layer[run_begin];
        if (filament_id >= 0) {
            std::vector<std::pair<size_t, size_t>> groups;
            const size_t band_size = preferred_band_size_for_filament(filament_id);
            const AdaptiveLayerHeightRange range {
                min_layer_height_for_filament(filament_id),
                max_layer_height_for_filament(filament_id)
            };
            auto apply_group = [&](const std::pair<size_t, size_t> &group) {
                float merged_height = 0.f;
                for (size_t layer_id = group.first; layer_id <= group.second; ++layer_id)
                    merged_height += m_plan[layer_id].height;
                for (size_t layer_id = group.first; layer_id < group.second; ++layer_id) {
                    m_layer_skipped[layer_id]     = 1;
                    m_layer_slab_height[layer_id] = 0.f;
                }
                m_layer_slab_height[group.second] = merged_height;
                if (group.first != group.second)
                    m_merged_slabs_active = true;
            };
            auto span_height = [&](size_t bottom, size_t top) {
                float height = 0.f;
                for (size_t layer_id = bottom; layer_id <= top; ++layer_id)
                    height += m_plan[layer_id].height;
                return height;
            };
            const float preferred = preferred_height_for_filament(filament_id);
            const float ceiling   = max_layer_height_for_filament(filament_id);
            auto split_tower_span = [&](size_t bottom_idx, size_t top_idx, size_t pref_band_size,
                                        const AdaptiveLayerHeightRange &height_range,
                                        std::vector<std::pair<size_t, size_t>> &out_groups,
                                        bool &has_any_geometry) -> bool {
                out_groups.clear();
                has_any_geometry = false;
                if (bottom_idx > top_idx || top_idx >= heights.size() || pref_band_size == 0)
                    return false;
                for (size_t idx = bottom_idx; idx <= top_idx; ++idx) {
                    if (m_plan[idx].has_model_geometry) {
                        has_any_geometry = true;
                        break;
                    }
                }
                const size_t span_count  = top_idx - bottom_idx + 1;
                const size_t unreachable = std::numeric_limits<size_t>::max();
                std::vector<size_t> cost(span_count + 1, unreachable);
                std::vector<size_t> next(span_count + 1, 0);
                cost[span_count] = 0;
                for (size_t begin = span_count; begin-- > 0;) {
                    double height = 0.;
                    for (size_t end = begin + 1; end <= span_count; ++end) {
                        height += heights[bottom_idx + end - 1];
                        if (height > height_range.max_height + EPSILON)
                            break;
                        if (cost[end] == unreachable || !height_range.contains(height))
                            continue;
                        const size_t size = end - begin;
                        const size_t size_penalty = size > pref_band_size ? size - pref_band_size : pref_band_size - size;
                        const size_t misalign = (has_any_geometry && !m_plan[bottom_idx + end - 1].has_model_geometry)
                            ? size_t(100) : size_t(0);
                        const size_t total = cost[end] + size_penalty + misalign;
                        if (total < cost[begin] || (total == cost[begin] && next[begin] - begin != pref_band_size)) {
                            cost[begin] = total;
                            next[begin] = end;
                        }
                    }
                }
                if (cost[0] == unreachable)
                    return false;
                for (size_t begin = 0; begin < span_count; begin = next[begin])
                    out_groups.emplace_back(bottom_idx + begin, bottom_idx + next[begin] - 1);
                return true;
            };
            auto fold_short_groups = [&](bool has_any_geometry) {
                bool folded = true;
                while (folded) {
                    folded = false;
                    for (size_t i = 0; i < groups.size(); ++i) {
                        if (span_height(groups[i].first, groups[i].second) + WT_EPSILON >= preferred)
                            continue;
                        if (i + 1 < groups.size() &&
                            span_height(groups[i].first, groups[i + 1].second) <= ceiling + WT_EPSILON) {
                            groups[i + 1].first = groups[i].first;
                            groups.erase(groups.begin() + int(i));
                            folded = true;
                            break;
                        }
                        if (i > 0 &&
                            !(has_any_geometry && m_plan[groups[i - 1].second].has_model_geometry &&
                              !m_plan[groups[i].second].has_model_geometry) &&
                            span_height(groups[i - 1].first, groups[i].second) <= ceiling + WT_EPSILON) {
                            groups[i].first = groups[i - 1].first;
                            groups.erase(groups.begin() + int(i - 1));
                            folded = true;
                            break;
                        }
                    }
                }
            };

            int   suffix       = run_end + 1;
            float suffix_limit = ceiling;
            const int above    = run_end + 1;
            if (above < layer_count && layer_has_tc(above)) {
                float target = 0.f;
                suffix_limit = std::numeric_limits<float>::max();
                for_each_layer_tc(m_plan[above].local_z_tool_changes, m_plan[above].tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
                    const int new_tool = int(tc.new_tool);
                    target             = std::max(target, preferred_height_for_filament(new_tool));
                    suffix_limit       = std::min(suffix_limit, max_layer_height_for_filament(new_tool));
                    if (tool_has_ramming(tc.old_tool)) {
                        const int old_tool = int(tc.old_tool);
                        target             = std::max(target, preferred_height_for_filament(old_tool));
                        suffix_limit       = std::min(suffix_limit, max_layer_height_for_filament(old_tool));
                    }
                });
                target      = std::min(target, suffix_limit);
                float grown = m_plan[above].height;
                if (grown + WT_EPSILON < target) {
                    for (int layer_id = run_end; layer_id >= run_begin; --layer_id) {
                        const float next = grown + m_plan[layer_id].height;
                        if (next > suffix_limit + WT_EPSILON)
                            break;
                        grown  = next;
                        suffix = layer_id;
                        if (grown + WT_EPSILON >= target)
                            break;
                    }
                    if (!(suffix <= run_end && grown + WT_EPSILON > m_plan[above].height))
                        suffix = run_end + 1;
                }
                if (suffix <= run_end && suffix - 1 > run_begin &&
                    !m_plan[suffix - 1].has_model_geometry && m_plan[suffix - 2].has_model_geometry) {
                    const float extended_grown = span_height(size_t(suffix - 1), size_t(run_end)) + m_plan[above].height;
                    if (extended_grown <= suffix_limit + WT_EPSILON) {
                        std::vector<std::pair<size_t, size_t>> aligned_groups;
                        bool aligned_geom = false;
                        if (split_tower_span(size_t(run_begin), size_t(suffix - 2), band_size, range, aligned_groups, aligned_geom))
                            suffix = suffix - 1;
                    }
                }
            }

            const int  plan_end = suffix - 1;
            bool       has_any_geometry = false;
            const bool split_ok = plan_end >= run_begin &&
                                  split_tower_span(size_t(run_begin), size_t(plan_end), band_size, range, groups, has_any_geometry);
            if (plan_end < run_begin) {
                absorb_run_into_next_layer(run_begin, run_end);
            } else if (split_ok) {
                fold_short_groups(has_any_geometry);
                std::pair<size_t, size_t> pulled_tail{0, 0};
                bool pulled = false;
                if (!groups.empty() && above < layer_count && layer_has_tc(above)) {
                    const float tail       = span_height(groups.back().first, groups.back().second);
                    const float grown_tail = (suffix <= run_end ? span_height(size_t(suffix), size_t(run_end)) : 0.f) + m_plan[above].height;
                    if (tail + WT_EPSILON < preferred && grown_tail + tail <= suffix_limit + WT_EPSILON) {
                        pulled_tail = groups.back();
                        pulled      = true;
                        suffix      = int(groups.back().first);
                        groups.pop_back();
                    }
                }
                for (const auto &group : groups)
                    apply_group(group);
                if (suffix <= run_end && !absorb_run_into_next_layer(suffix, run_end)) {
                    if (pulled)
                        apply_group(pulled_tail);
                    BOOST_LOG_TRIVIAL(warning) << "WipeTower2: cannot thicken the tool change at layer " << above
                                               << " with layers " << suffix << ".." << run_end;
                }
            } else {
                absorb_run_into_next_layer(run_begin, run_end);
            }
        }
        run_begin = run_end + 1;
    }
}

void WipeTower2::collect_printed_steps(std::vector<int> &printed) const
{
    printed.clear();
    const int first_layer = (m_first_layer_idx == size_t(-1)) ? 0 : int(m_first_layer_idx);
    for (int layer_id = first_layer; layer_id < int(m_plan.size()); ++layer_id)
        if (!layer_is_skipped(layer_id))
            printed.push_back(layer_id);
}

void WipeTower2::collect_tower_visitors(const std::vector<int> &printed, std::vector<std::vector<int>> &visitors) const
{
    visitors.assign(printed.size(), {});
    int loaded = -1;
    for (const WipeTowerInfo &info : m_plan) {
        if (!info.local_z_tool_changes.empty()) { loaded = int(info.local_z_tool_changes.front().old_tool); break; }
        if (!info.tool_changes.empty()) { loaded = int(info.tool_changes.front().old_tool); break; }
    }
    std::vector<int> loaded_by_layer(m_plan.size(), -1);
    for (size_t layer_id = 0; layer_id < m_plan.size(); ++layer_id) {
        for_each_layer_tc(m_plan[layer_id].local_z_tool_changes, m_plan[layer_id].tool_changes,
                          [&](const WipeTowerInfo::ToolChange &tc) { loaded = int(tc.new_tool); });
        loaded_by_layer[layer_id] = loaded;
    }

    for (size_t step = 0; step < printed.size(); ++step) {
        const int layer_id = printed[step];
        std::unordered_set<int> seen;
        for_each_layer_tc(m_plan[layer_id].local_z_tool_changes, m_plan[layer_id].tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            seen.insert(int(tc.old_tool));
            seen.insert(int(tc.new_tool));
        });
        if (seen.empty() && loaded_by_layer[layer_id] >= 0)
            seen.insert(loaded_by_layer[layer_id]);
        visitors[step].assign(seen.begin(), seen.end());
        std::sort(visitors[step].begin(), visitors[step].end(), [this](int lhs, int rhs) {
            return tool_nozzle_diameter(size_t(lhs)) < tool_nozzle_diameter(size_t(rhs));
        });
    }
}

bool WipeTower2::plan_band_merge_ladder(const std::vector<int> &printed, int first_step, int last_step, double bottom_z,
                                        const std::vector<std::vector<int>> &visitors, const std::vector<char> &reservable,
                                        const std::vector<char> &can_merge_top, std::vector<MergeLadderGroup> &groups,
                                        float preferred_height, bool prefer_max_height, float height_ceiling) const
{
    groups.clear();
    if (first_step > last_step)
        return true;
    const int span = last_step - first_step + 1;

    double widest = 0.;
    for (int filament_id = 0; filament_id < int(m_filpar.size()); ++filament_id)
        widest = std::max(widest, double(max_layer_height_for_filament(filament_id)));

    auto step_z = [this, &printed, first_step, bottom_z](int step) {
        return step < first_step ? bottom_z : double(m_plan[printed[step]].z);
    };

    const double unreachable = std::numeric_limits<double>::max();
    std::vector<double> best(span + 1, unreachable);
    std::vector<int>    prev(span + 1, -1);
    std::vector<int>    chosen(span + 1, -1);
    best[0] = 0.;
    for (int end = 1; end <= span; ++end) {
        const int top_step = first_step + end - 1;
        for (int begin = end - 1; begin >= 0; --begin) {
            const bool merged = begin < end - 1;
            if (merged && !can_merge_top[top_step])
                break;
            if (merged && !reservable[first_step + begin])
                break;
            const double height = step_z(top_step) - step_z(first_step + begin - 1);
            const double span_limit = height_ceiling > WT_EPSILON ? std::min(widest, double(height_ceiling)) : widest;
            if (merged && height > span_limit + WT_EPSILON)
                break;
            if (best[begin] == unreachable)
                continue;

            int    filament_id = -1;
            double penalty     = unreachable;
            for (int candidate : visitors[top_step]) {
                if (!filament_can_print_height(candidate, float(height)))
                    continue;
                double target_height;
                double candidate_penalty;
                if (prefer_max_height) {
                    target_height     = double(max_layer_height_for_filament(candidate));
                    candidate_penalty = 1. + std::max(0., target_height - height);
                } else {
                    target_height = preferred_height > WT_EPSILON ?
                        double(preferred_height) :
                        double(preferred_band_size_for_filament(candidate)) * double(m_tower_grid_layer_height);
                    candidate_penalty = std::abs(height - target_height);
                }
                if (candidate_penalty + WT_EPSILON < penalty) {
                    filament_id = candidate;
                    penalty     = candidate_penalty;
                }
            }
            if (filament_id < 0)
                continue;

            const double cost = best[begin] + penalty;
            if (cost <= best[end] + WT_EPSILON) {
                best[end]   = cost;
                prev[end]   = begin;
                chosen[end] = filament_id;
            }
        }
    }

    if (prev[span] < 0)
        return false;

    for (int end = span; end > 0; end = prev[end]) {
        const int begin = prev[end];
        groups.push_back({ first_step + begin, first_step + end - 1, chosen[end],
                           float(step_z(first_step + end - 1) - step_z(first_step + begin - 1)) });
    }
    std::reverse(groups.begin(), groups.end());
    fold_thin_ladder_groups(visitors, reservable, can_merge_top, groups, height_ceiling);
    return true;
}

void WipeTower2::fold_thin_ladder_groups(const std::vector<std::vector<int>> &visitors, const std::vector<char> &reservable,
                                         const std::vector<char> &can_merge_top, std::vector<MergeLadderGroup> &groups,
                                         float height_ceiling) const
{
    auto span_is_reservable = [&reservable](int begin, int end) {
        for (int step = begin; step <= end; ++step)
            if (step < 0 || step >= int(reservable.size()) || !reservable[step])
                return false;
        return true;
    };
    auto pick_filament = [&](int top_step, float height) {
        int   best       = -1;
        float best_delta = std::numeric_limits<float>::max();
        if (top_step < 0 || top_step >= int(visitors.size()))
            return best;
        for (int candidate : visitors[top_step]) {
            if (!filament_can_print_height(candidate, height))
                continue;
            const float delta = std::abs(height - preferred_height_for_filament(candidate));
            if (delta + WT_EPSILON < best_delta) {
                best       = candidate;
                best_delta = delta;
            }
        }
        return best;
    };

    bool folded = true;
    while (folded) {
        folded = false;
        for (size_t i = 0; i < groups.size(); ++i) {
            const float preferred = preferred_height_for_filament(groups[i].filament_id);
            if (preferred <= WT_EPSILON || groups[i].height + WT_EPSILON >= preferred)
                continue;
            if (i + 1 < groups.size() && groups[i + 1].top_step >= 0 &&
                groups[i + 1].top_step < int(can_merge_top.size()) && can_merge_top[groups[i + 1].top_step] &&
                span_is_reservable(groups[i].begin_step, groups[i].top_step) &&
                !(height_ceiling > WT_EPSILON && groups[i].height + groups[i + 1].height > height_ceiling + WT_EPSILON)) {
                const float height   = groups[i].height + groups[i + 1].height;
                const int   filament = pick_filament(groups[i + 1].top_step, height);
                if (filament >= 0) {
                    groups[i + 1].begin_step  = groups[i].begin_step;
                    groups[i + 1].height      = height;
                    groups[i + 1].filament_id = filament;
                    groups.erase(groups.begin() + int(i));
                    folded = true;
                    break;
                }
            }
            if (i > 0 && groups[i].top_step >= 0 && groups[i].top_step < int(can_merge_top.size()) &&
                can_merge_top[groups[i].top_step] &&
                span_is_reservable(groups[i - 1].begin_step, groups[i - 1].top_step) &&
                !(height_ceiling > WT_EPSILON && groups[i - 1].height + groups[i].height > height_ceiling + WT_EPSILON)) {
                const float height   = groups[i - 1].height + groups[i].height;
                const int   filament = pick_filament(groups[i].top_step, height);
                if (filament >= 0) {
                    groups[i].begin_step  = groups[i - 1].begin_step;
                    groups[i].height      = height;
                    groups[i].filament_id = filament;
                    groups.erase(groups.begin() + int(i - 1));
                    folded = true;
                    break;
                }
            }
        }
    }
}

void WipeTower2::plan_merged_slabs()
{
    m_lane_assignment.assign(m_plan.size(), {});
    m_block_slab_height.assign(m_plan.size(), {});
    m_reserved_blocks.assign(m_plan.size(), {});

    if (!merged_fill_active())
        return;

    std::vector<int> printed;
    collect_printed_steps(printed);
    if (printed.empty())
        return;
    const double bed_z = tower_bed_z();

    enum : unsigned char { CellFree = 0, CellPurge, CellReserved };
    constexpr int max_lanes           = 1;
    constexpr int max_encodable_lanes = 1;
    constexpr int max_merge_layers    = 8;
    constexpr int unfillable          = std::numeric_limits<int>::max() / 2;
    const int     step_count          = int(printed.size());

    auto top_z = [&](int step) { return step < 0 ? float(bed_z) : m_plan[printed[step]].z; };
    auto lane_fits = [](const std::vector<unsigned char> &lane, int step, int merge_layers) {
        if (lane[step] == CellReserved)
            return false;
        for (int l = step - merge_layers + 1; l < step; ++l)
            if (lane[l] != CellFree)
                return false;
        return true;
    };

    struct GroupEvent
    {
        int              step = 0;
        std::vector<int> filaments;
        float            base_depth = 0.f;
    };
    std::map<int, std::vector<GroupEvent>> group_events;
    for (int step = 0; step < step_count; ++step) {
        const int layer_id = printed[step];
        std::map<int, GroupEvent> on_layer;
        for_each_layer_tc(m_plan[layer_id].local_z_tool_changes, m_plan[layer_id].tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            const int new_tool = int(tc.new_tool);
            const int old_tool = int(tc.old_tool);
            GroupEvent &wipe   = on_layer[get_gap_key(new_tool)];
            wipe.filaments.push_back(new_tool);
            wipe.base_depth += std::max(0.f, tc.required_depth - tc.ramming_depth);
            if (tc.ramming_depth > EPSILON && tool_has_ramming(size_t(old_tool))) {
                GroupEvent &ramming = on_layer[get_gap_key(old_tool)];
                ramming.filaments.push_back(old_tool);
                ramming.base_depth += tc.ramming_depth;
            }
        });
        for (auto &entry : on_layer) {
            entry.second.step = step;
            group_events[entry.first].push_back(std::move(entry.second));
        }
    }

    struct PlannedPurge
    {
        int  lane   = 0;
        int  merge  = 1;
        bool fitted = true;
    };
    struct GroupPlan
    {
        std::vector<PlannedPurge> purges;
        int                       thin_layers = 0;
        float                     depth       = 0.f;
        int                       lanes       = 0;
    };

    auto plan_group = [&](int group_key, const std::vector<GroupEvent> &events, bool lanes_for_thinness) {
        enum : char { NoFill = 0, SingleFill, MergedFill };
        std::vector<char> can_fill(step_count, NoFill);
        std::vector<int>  bucket_filaments;
        auto add_bucket_filament = [&](int fid) {
            if (fid >= 0 && std::find(bucket_filaments.begin(), bucket_filaments.end(), fid) == bucket_filaments.end())
                bucket_filaments.push_back(fid);
        };
        for (const GroupEvent &event : events)
            for (int fid : event.filaments)
                add_bucket_filament(fid);

        for (int step = 0; step < step_count; ++step) {
            const WipeTowerInfo &layer  = m_plan[printed[step]];
            const int            filler = same_category_filler(layer, group_key);
            if (filler >= 0) {
                can_fill[step] = MergedFill;
                add_bucket_filament(filler);
            } else if (layer.tool_changes.empty() && layer.local_z_tool_changes.empty()) {
                const int loaded = loaded_filament(printed[step]);
                // Same (category, nozzle) bucket only: a 0.4 mm PLA layer must never be counted as filler
                // for a 0.8 mm PETG block, or the block's layer-height window collapses to the fine nozzle's
                // and the coarse nozzle is forced back to 0.2 mm slabs.
                if (loaded >= 0 && same_block_bucket(loaded, group_key)) {
                    can_fill[step] = SingleFill;
                    add_bucket_filament(loaded);
                }
            }
        }

        float bucket_min_h        = std::numeric_limits<float>::max();
        float bucket_max_h        = 0.f;
        float bucket_pref_h       = 0.f;
        float first_diam          = -1.f;
        bool  bucket_multi_nozzle = false;
        for (int fid : bucket_filaments) {
            const float d = tool_nozzle_diameter(size_t(fid));
            if (first_diam < 0.f)
                first_diam = d;
            else if (std::abs(d - first_diam) > WT_EPSILON)
                bucket_multi_nozzle = true;
            bucket_min_h  = std::min(bucket_min_h, min_layer_height_for_filament(fid));
            bucket_max_h  = std::max(bucket_max_h, max_layer_height_for_filament(fid));
            bucket_pref_h = std::max(bucket_pref_h, preferred_height_for_filament(fid));
        }
        if (bucket_filaments.empty()) {
            const int filament = events.front().filaments.front();
            bucket_min_h       = min_layer_height_for_filament(filament);
            bucket_max_h       = max_layer_height_for_filament(filament);
            bucket_pref_h      = preferred_height_for_filament(filament);
        }
        bucket_pref_h = std::clamp(bucket_pref_h, bucket_min_h, bucket_max_h);

        const bool own_nozzle_fill           = !bucket_multi_nozzle;
        const int  group_max_lanes           = max_lanes;
        const int  group_max_encodable_lanes = max_encodable_lanes;
        auto       is_thin                   = [&](float height) { return height + WT_EPSILON < bucket_pref_h; };

        auto fill_thin_layers = [&](int from, int to) {
            if (to <= from)
                return 0;
            bool any_own = false;
            for (int t = std::max(0, from + 1); t <= to && t < step_count; ++t)
                if (can_fill[t])
                    any_own = true;
            if (!any_own)
                return 0;
            if (!can_fill[to])
                return unfillable;
            if (!own_nozzle_fill)
                return 0;
            std::vector<int> best(size_t(to - from + 1), unfillable);
            best[0] = 0;
            for (int t = from + 1; t <= to; ++t) {
                if (!can_fill[t])
                    continue;
                const int lowest = (can_fill[t] == SingleFill) ? t - 1 : from;
                for (int u = t - 1; u >= lowest; --u) {
                    const float height = top_z(t) - top_z(u);
                    if (height > bucket_max_h + WT_EPSILON)
                        break;
                    if (height + WT_EPSILON < bucket_min_h || best[u - from] >= unfillable)
                        continue;
                    best[t - from] = std::min(best[t - from], best[u - from] + (is_thin(height) ? 1 : 0));
                }
            }
            return best[to - from];
        };
        auto surface_step = [](const std::vector<unsigned char> &lane, int below_step) {
            for (int l = below_step; l >= 0; --l)
                if (lane[l] == CellPurge)
                    return l;
            return -1;
        };

        struct SlabChoice
        {
            int   merge = 1;
            int   lane  = -1;
            int   thin  = std::numeric_limits<int>::max();
            float delta = std::numeric_limits<float>::max();
            bool  valid() const { return thin != std::numeric_limits<int>::max(); }
        };
        auto better = [this](const SlabChoice &choice, const SlabChoice &best) {
            if (choice.thin != best.thin)
                return choice.thin < best.thin;
            if (choice.lane != best.lane)
                return choice.lane < best.lane;
            return choice.delta <= best.delta + WT_EPSILON;
        };

        GroupPlan                               plan;
        std::vector<std::vector<unsigned char>> lanes(1, std::vector<unsigned char>(step_count, CellFree));
        std::vector<float>                      lane_depth(1, 0.f);
        for (const GroupEvent &event : events) {
            float ev_min_h  = 0.f;
            float ev_max_h  = std::numeric_limits<float>::max();
            float ev_pref_h = 0.f;
            for (int fid : event.filaments) {
                ev_min_h  = std::max(ev_min_h, min_layer_height_for_filament(fid));
                ev_max_h  = std::min(ev_max_h, max_layer_height_for_filament(fid));
                ev_pref_h = std::max(ev_pref_h, preferred_height_for_filament(fid));
            }
            if (ev_min_h > ev_max_h)
                ev_min_h = ev_max_h;
            ev_pref_h = std::clamp(ev_pref_h, ev_min_h, ev_max_h);
            auto        ev_is_thin    = [&](float height) { return height + WT_EPSILON < ev_pref_h; };
            const int  step          = event.step;
            const int  max_available = std::min(step + 1, max_merge_layers);
            SlabChoice in_use, fresh;
            int        unreachable_merge = 1;
            float      unreachable_delta = std::numeric_limits<float>::max();
            for (int candidate = 1; candidate <= max_available; ++candidate) {
                const float height = top_z(step) - top_z(step - candidate);
                if (height > ev_max_h + WT_EPSILON)
                    break;
                if (height + WT_EPSILON < ev_min_h)
                    continue;
                const float delta = std::abs(height - ev_pref_h);
                if (delta <= unreachable_delta + WT_EPSILON) {
                    unreachable_merge = candidate;
                    unreachable_delta = delta;
                }
                const int below      = step - candidate;
                const int slab_thin  = ev_is_thin(height) ? 1 : 0;
                const int fresh_fill = fill_thin_layers(-1, below);
                if (fresh_fill < unfillable) {
                    const SlabChoice choice{candidate, -1, slab_thin + fresh_fill, delta};
                    if (better(choice, fresh))
                        fresh = choice;
                }
                for (int idx = 0; idx < int(lanes.size()); ++idx) {
                    if (!lane_fits(lanes[idx], step, candidate))
                        continue;
                    const int fill = fill_thin_layers(surface_step(lanes[idx], below), below);
                    if (fill >= unfillable)
                        continue;
                    const SlabChoice choice{candidate, idx, slab_thin + fill, delta};
                    if (better(choice, in_use))
                        in_use = choice;
                }
            }

            const bool lanes_left = int(lanes.size()) < group_max_lanes;
            const bool open_lane  = lanes_for_thinness && in_use.valid() && fresh.valid() && lanes_left &&
                                    fresh.thin < in_use.thin;
            PlannedPurge purge;
            int          lane = -1;
            if (in_use.valid() && !open_lane) {
                purge.merge = in_use.merge;
                lane        = in_use.lane;
            }
            if (lane < 0) {
                purge.merge = fresh.valid() ? fresh.merge : unreachable_merge;
                if (!(open_lane && fresh.valid())) {
                    for (int candidate = 0; candidate < int(lanes.size()); ++candidate)
                        if (lane_fits(lanes[candidate], step, purge.merge)) {
                            lane = candidate;
                            break;
                        }
                    if (lane < 0) {
                        for (int candidate = 0; candidate < int(lanes.size()); ++candidate) {
                            if (lanes[candidate][step] == CellReserved)
                                continue;
                            int fit_merge = 0;
                            for (int m = 1; m <= max_available; ++m) {
                                if (!lane_fits(lanes[candidate], step, m))
                                    break;
                                const float height = top_z(step) - top_z(step - m);
                                if (height > ev_max_h + WT_EPSILON)
                                    break;
                                if (height + WT_EPSILON < ev_min_h)
                                    continue;
                                fit_merge = m;
                            }
                            if (fit_merge == 0)
                                continue;
                            purge.merge = fit_merge;
                            lane        = candidate;
                            break;
                        }
                    }
                }
                if (lane < 0 && lanes_left && (open_lane || fresh.valid())) {
                    lanes.emplace_back(step_count, CellFree);
                    lane_depth.push_back(0.f);
                    lane = int(lanes.size()) - 1;
                }
            }
            if (lane < 0) {
                purge.fitted = false;
                const float single    = top_z(step) - top_z(step - 1);
                const bool  single_ok = single + WT_EPSILON >= ev_min_h && single <= ev_max_h + WT_EPSILON;
                if (unreachable_delta < std::numeric_limits<float>::max()) {
                    for (int candidate = 0; candidate < int(lanes.size()); ++candidate)
                        if (lane_fits(lanes[candidate], step, unreachable_merge)) {
                            purge.merge = unreachable_merge;
                            lane        = candidate;
                            break;
                        }
                }
                if (lane < 0 && single_ok) {
                    purge.merge = 1;
                    for (int candidate = 0; candidate < int(lanes.size()); ++candidate)
                        if (lanes[candidate][step] != CellReserved) {
                            lane = candidate;
                            break;
                        }
                }
                if (lane < 0 && unreachable_delta < std::numeric_limits<float>::max())
                    purge.merge = unreachable_merge;
                if (lane < 0 && int(lanes.size()) < group_max_encodable_lanes) {
                    lanes.emplace_back(step_count, CellFree);
                    lane_depth.push_back(0.f);
                    lane = int(lanes.size()) - 1;
                }
                if (lane < 0) {
                    lane = 0;
                    int max_safe_merge = 1;
                    while (max_safe_merge < purge.merge && step - max_safe_merge >= 0 &&
                           lanes[lane][step - max_safe_merge] == CellFree) {
                        ++max_safe_merge;
                    }
                    purge.merge = std::min(purge.merge, max_safe_merge);
                }
            }
            purge.lane = lane;

            std::vector<unsigned char> &lane_state = lanes[lane];
            const int                   below      = step - purge.merge;
            const float                 slab_height = top_z(step) - top_z(below);
            const int                   fill        = fill_thin_layers(surface_step(lane_state, below), below);
            plan.thin_layers += (ev_is_thin(slab_height) ? 1 : 0) + (fill < unfillable ? fill : 0);
            for (int l = below + 1; l < step; ++l)
                lane_state[l] = CellReserved;
            lane_state[step] = CellPurge;
            const float base_height = m_plan[printed[step]].height;
            lane_depth[lane]        = std::max(lane_depth[lane], slab_height > EPSILON ?
                                                                 event.base_depth * base_height / slab_height :
                                                                 event.base_depth);
            plan.purges.push_back(purge);
        }
        plan.lanes = int(lanes.size());
        for (float depth : lane_depth)
            plan.depth += depth;
        return plan;
    };

    for (const auto &entry : group_events) {
        const int                      group_key = entry.first;
        const std::vector<GroupEvent> &events    = entry.second;
        const GroupPlan                chosen    = plan_group(group_key, events, false);
        for (size_t idx = 0; idx < events.size(); ++idx) {
            const GroupEvent   &event       = events[idx];
            const PlannedPurge &purge       = chosen.purges[idx];
            const int           step        = event.step;
            const int           layer_id    = printed[step];
            const int           block_key   = (group_key & ~0xF) | purge.lane;
            const float         slab_height = top_z(step) - top_z(step - purge.merge);
            for (int filament : event.filaments)
                m_lane_assignment[layer_id][filament] = purge.lane;
            m_block_slab_height[layer_id][block_key] = slab_height;
            for (int l = step - purge.merge + 1; l < step; ++l)
                m_reserved_blocks[printed[l]].insert(block_key);
            if (purge.merge > 1)
                m_merged_slabs_active = true;
            if (!purge.fitted)
                BOOST_LOG_TRIVIAL(warning) << "WipeTower2: no lane left for a merged purge on layer " << layer_id;
        }
    }
}

void WipeTower2::generate_wipe_tower_blocks(bool add_solid_flag)
{
    m_all_layers_depth.clear();
    m_all_layers_depth.resize(m_plan.size());
    m_cur_layer_id = 0;
    for (const auto &info : m_plan) {
        for_each_layer_tc(info.local_z_tool_changes, info.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            if (!tool_has_ramming(tc.old_tool) || tc.ramming_depth <= WT_EPSILON) {
                add_depth_to_block(int(tc.new_tool), get_block_key(int(tc.new_tool), int(m_cur_layer_id)), tc.required_depth);
            } else {
                add_depth_to_block(int(tc.old_tool), get_block_key(int(tc.old_tool), int(m_cur_layer_id)), tc.ramming_depth, true);
                add_depth_to_block(int(tc.new_tool), get_block_key(int(tc.new_tool), int(m_cur_layer_id)), tc.required_depth - tc.ramming_depth);
            }
        });
        ++m_cur_layer_id;
    }

    std::vector<std::unordered_map<int, float>> all_layer_category_to_depth(m_plan.size());
    for (size_t layer_id = 0; layer_id < m_all_layers_depth.size(); ++layer_id) {
        for (const auto &blk : m_all_layers_depth[layer_id])
            all_layer_category_to_depth[layer_id][blk.category] = blk.depth;
    }

    m_wipe_tower_blocks.clear();
    for (size_t layer_id = 0; layer_id < all_layer_category_to_depth.size(); ++layer_id) {
        const auto &layer_category_depths = all_layer_category_to_depth[layer_id];
        std::vector<int> ordered_keys;
        ordered_keys.reserve(layer_category_depths.size());
        for (const auto &entry : layer_category_depths)
            ordered_keys.push_back(entry.first);
        std::sort(ordered_keys.begin(), ordered_keys.end());
        for (int key : ordered_keys) {
            auto  iter  = layer_category_depths.find(key);
            auto *block = get_block_by_category(iter->first, true);
            if (block->layer_depths.empty()) {
                block->layer_depths.resize(m_plan.size(), 0.f);
                block->finish_depth.resize(m_plan.size(), 0.f);
                block->layers_type.resize(m_plan.size(), WipeTowerLayerType::Normal);
                block->layer_heights.resize(m_plan.size(), 0.f);
                block->layer_reserved.resize(m_plan.size(), 0);
                block->layer_fill_filament.resize(m_plan.size(), -1);
            }
            block->depth                  = std::max(block->depth, iter->second);
            block->layer_depths[layer_id] = iter->second;
        }
    }

    // Fallback: if no tool changes exist anywhere in m_plan, create a default single block from m_current_tool.
    if (m_wipe_tower_blocks.empty() && !m_plan.empty()) {
        const int fallback_key = get_block_key(int(m_current_tool), 0);
        auto     *block        = get_block_by_category(fallback_key, true);
        block->layer_depths.resize(m_plan.size(), 0.f);
        block->finish_depth.resize(m_plan.size(), 0.f);
        block->layers_type.resize(m_plan.size(), WipeTowerLayerType::Normal);
        block->layer_heights.resize(m_plan.size(), 0.f);
        block->layer_reserved.resize(m_plan.size(), 0);
        block->layer_fill_filament.resize(m_plan.size(), -1);
    }

    // Propagate depth monotonically downwards so upper blocks always have full support underneath.
    for (int layer_id = int(m_plan.size()) - 1; layer_id >= 0; --layer_id) {
        m_plan[layer_id].depth = 0.f;
        for (auto &block : m_wipe_tower_blocks) {
            if (layer_id < int(m_plan.size()) - 1)
                block.layer_depths[layer_id] = std::max(block.layer_depths[layer_id], block.layer_depths[layer_id + 1]);
            m_plan[layer_id].depth += block.layer_depths[layer_id];
        }
    }

    // Minimum block depth floor to eliminate suspended thin strips across shared/merged blocks.
    for (auto &block : m_wipe_tower_blocks) {
        if (block.depth <= WT_EPSILON)
            continue;
        const float min_block_depth = std::max(3.f * block_line_width(block.block_key), 2.0f);
        float       max_d           = 0.f;
        for (size_t layer_id = 0; layer_id < block.layer_depths.size(); ++layer_id) {
            if (block.layer_depths[layer_id] > WT_EPSILON)
                block.layer_depths[layer_id] = std::max(block.layer_depths[layer_id], min_block_depth);
            max_d = std::max(max_d, block.layer_depths[layer_id]);
        }
        block.depth = max_d;
    }
    for (size_t layer_id = 0; layer_id < m_plan.size(); ++layer_id) {
        float sum_depth = 0.f;
        for (const auto &block : m_wipe_tower_blocks)
            sum_depth += block.layer_depths[layer_id];
        m_plan[layer_id].depth = sum_depth;
    }

    if (add_solid_flag) {
        constexpr int solid_infill_layer_low = 4;
        const bool    merged_fill            = merged_fill_active();

        std::unordered_map<int, std::vector<std::set<int>>> block_layer_cats;
        for (const auto &block : m_wipe_tower_blocks)
            block_layer_cats[block.block_key].resize(m_plan.size());

        int cur_loaded = int(m_current_tool);
        for (const auto &layer : m_plan) {
            if (!layer.local_z_tool_changes.empty()) { cur_loaded = int(layer.local_z_tool_changes.front().old_tool); break; }
            if (!layer.tool_changes.empty()) { cur_loaded = int(layer.tool_changes.front().old_tool); break; }
        }
        for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
            const auto &info   = m_plan[layer_id];
            const bool  has_tc = !info.tool_changes.empty() || !info.local_z_tool_changes.empty();
            if (has_tc) {
                for_each_layer_tc(info.local_z_tool_changes, info.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
                    const int new_key = get_block_key(int(tc.new_tool), layer_id);
                    block_layer_cats[new_key][layer_id].insert(get_filament_category(int(tc.new_tool)));
                    if (tc.ramming_depth > WT_EPSILON && tool_has_ramming(tc.old_tool)) {
                        const int old_key = get_block_key(int(tc.old_tool), layer_id);
                        block_layer_cats[old_key][layer_id].insert(get_filament_category(int(tc.old_tool)));
                    }
                    cur_loaded = int(tc.new_tool);
                });
            }
            for (const auto &block : m_wipe_tower_blocks) {
                if (layer_id >= int(block.layer_depths.size()) || block.layer_depths[layer_id] <= WT_EPSILON)
                    continue;
                auto &cats = block_layer_cats[block.block_key][layer_id];
                if (!cats.empty())
                    continue;
                if (!has_tc) {
                    if (merged_fill && layer_id > 0 && !same_block_bucket(cur_loaded, block.block_key) &&
                        !block_layer_cats[block.block_key][layer_id - 1].empty()) {
                        cats = block_layer_cats[block.block_key][layer_id - 1];
                    } else {
                        cats.insert(get_filament_category(cur_loaded));
                    }
                } else if (layer_id > 0 && !block_layer_cats[block.block_key][layer_id - 1].empty()) {
                    cats = block_layer_cats[block.block_key][layer_id - 1];
                } else {
                    cats.insert(get_filament_category(cur_loaded));
                }
            }
        }

        auto sets_disjoint = [](const std::set<int> &a, const std::set<int> &b) {
            for (int x : a)
                if (b.count(x))
                    return false;
            return true;
        };

        for (WipeTowerBlock &block : m_wipe_tower_blocks) {
            const auto &layer_cats = block_layer_cats[block.block_key];
            std::set<int> block_all_cats;
            for (const auto &s : layer_cats)
                block_all_cats.insert(s.begin(), s.end());
            const bool shared_multi_mat_block = block_all_cats.size() >= 2;
            int        disjoint_transitions   = 0;
            for (int lid = 1; lid < int(all_layer_category_to_depth.size()); ++lid) {
                if (!layer_cats[lid].empty() && !layer_cats[lid - 1].empty() &&
                    sets_disjoint(layer_cats[lid], layer_cats[lid - 1]))
                    ++disjoint_transitions;
            }
            const bool allow_block_contact_paint = m_enable_tower_interface_features &&
                ((!shared_multi_mat_block && m_semm) || disjoint_transitions <= 2);

            if (allow_block_contact_paint) {
                for (int layer_id = 0; layer_id < int(all_layer_category_to_depth.size()); ++layer_id) {
                    auto       &category_to_depth = all_layer_category_to_depth[layer_id];
                    auto        it_d              = category_to_depth.find(block.block_key);
                    const float cur_d             = (it_d != category_to_depth.end()) ? it_d->second : 0.f;
                    const auto &cur_cats          = layer_cats[layer_id];
                    if (cur_d < block.layer_depths[layer_id] - block_line_width(block.block_key) + WT_EPSILON && !cur_cats.empty()) {
                        for (int layer_count = solid_infill_layer_low; layer_count > 0; --layer_count) {
                            const int up_lid = layer_id + layer_count;
                            if (up_lid >= int(all_layer_category_to_depth.size()))
                                continue;
                            const auto &up_cats = layer_cats[up_lid];
                            if (!up_cats.empty() && sets_disjoint(up_cats, cur_cats)) {
                                block.layers_type[layer_id] = WipeTowerLayerType::Solid;
                                break;
                            }
                        }
                    }
                    if (layer_id > 0) {
                        const auto &prev_cats  = layer_cats[layer_id - 1];
                        const bool  is_contact = !cur_cats.empty() && !prev_cats.empty() && sets_disjoint(cur_cats, prev_cats);
                        if (is_contact)
                            block.layers_type[layer_id] = WipeTowerLayerType::Contact;
                        else if (block.layers_type[layer_id - 1] == WipeTowerLayerType::Contact)
                            block.layers_type[layer_id] = WipeTowerLayerType::Contact_UP;
                    }
                }
            }

            // A tool change / wipe slab purges on top of a sparse grid, which a small nozzle cannot anchor
            // its bridge on. Force the supporting layer right below every tool change slab to a solid grid.
            // Merged plan entries and reserved blocks print nothing for this block, so walk down to the
            // nearest layer this block really prints. Only Normal is upgraded so a Contact / Contact_UP
            // interface keeps its higher priority.
            if (m_semm) {
                auto block_is_printed = [&](int lid) {
                    return !layer_is_skipped(lid) &&
                           !(lid < int(m_reserved_blocks.size()) && m_reserved_blocks[lid].count(block.block_key));
                };
                for (int layer_id = 1; layer_id < int(all_layer_category_to_depth.size()); ++layer_id) {
                    const auto it_depth = all_layer_category_to_depth[layer_id].find(block.block_key);
                    if (it_depth == all_layer_category_to_depth[layer_id].end() || it_depth->second <= WT_EPSILON)
                        continue;
                    // The support has to sit strictly below the bottom of the tool change slab.
                    const double tc_bottom_z = double(m_plan[layer_id].z) - double(m_plan[layer_id].height);
                    int          support_id  = -1;
                    for (int lid = layer_id - 1; lid >= 0; --lid) {
                        if (double(m_plan[lid].z) > tc_bottom_z + WT_EPSILON)
                            continue;
                        if (!block_is_printed(lid))
                            continue;
                        support_id = lid;
                        break;
                    }
                    if (support_id >= 0 && block.layers_type[support_id] == WipeTowerLayerType::Normal)
                        block.layers_type[support_id] = WipeTowerLayerType::Solid;
                }
            }
        }
    }

    for (WipeTowerBlock &block : m_wipe_tower_blocks) {
        for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
            block.layer_heights[layer_id]  = layer_slab_height(layer_id, m_plan[layer_id].height);
            block.layer_reserved[layer_id] = (layer_is_skipped(layer_id) ||
                                              (layer_id < int(m_reserved_blocks.size()) && m_reserved_blocks[layer_id].count(block.block_key))) ? 1 : 0;
            if (layer_id < int(m_block_slab_height.size())) {
                const auto iter = m_block_slab_height[layer_id].find(block.block_key);
                if (iter != m_block_slab_height[layer_id].end() && iter->second > 0.f)
                    block.layer_heights[layer_id] = iter->second;
            }
        }
    }
}

void WipeTower2::update_all_layer_depth(float wipe_tower_depth)
{
    m_wipe_tower_depth = 0.f;
    const float start_offset = outer_wall_half_width();
    float       start_depth  = start_offset;
    for (auto &block : m_wipe_tower_blocks) {
        block.depth       *= m_extra_spacing;
        block.start_depth  = start_depth;
        start_depth       += block.depth;
        m_wipe_tower_depth += block.depth;
        for (auto &layer_depth : block.layer_depths)
            layer_depth *= m_extra_spacing;
    }
    for (WipeTowerInfo &plan_info : m_plan)
        plan_info.depth *= m_extra_spacing;
    if (m_wipe_tower_depth > 0.f)
        m_wipe_tower_depth += 2.f * start_offset;
    (void)wipe_tower_depth;
}

void WipeTower2::plan_merged_block_fill()
{
    if (!merged_fill_active())
        return;

    std::vector<int> printed;
    collect_printed_steps(printed);
    if (printed.empty())
        return;

    const int               n = int(printed.size());
    const std::vector<char> reservable(n, 1);
    const int               wall_filament = get_wall_filament_for_all_layer();

    std::vector<char> can_merge_top(n, 0);
    for (int step = 0; step < n; ++step) {
        const int layer_id  = printed[step];
        can_merge_top[step] = !m_plan[layer_id].tool_changes.empty() || !m_plan[layer_id].local_z_tool_changes.empty() ||
                              std::any_of(m_wipe_tower_blocks.begin(), m_wipe_tower_blocks.end(),
                                          [layer_id](const WipeTowerBlock &block) {
                                              return block.layers_type[layer_id] != WipeTowerLayerType::Normal;
                                          });
    }

    auto type_rank = [](WipeTowerLayerType type) {
        switch (type) {
        case WipeTowerLayerType::Contact: return 3;
        case WipeTowerLayerType::Contact_UP: return 2;
        case WipeTowerLayerType::Solid: return 1;
        default: return 0;
        }
    };

    for (WipeTowerBlock &block : m_wipe_tower_blocks) {
        // A block now holds exactly one (material category, nozzle) bucket, so its layer-height window comes
        // from the filaments that actually share that bucket. Taking the window from a coarse nozzle because
        // the fine one "is not fine" (the old is_fine_block_nozzle comparison) handed the 0.8 mm ceiling to
        // 0.4 mm blocks and vice versa.
        const float block_nozzle_diameter = bucket_max_nozzle_diameter(block.block_key);
        const float block_min_nozzle      = bucket_min_nozzle_diameter(block.block_key);
        const float reference_nozzle      = m_tower_grid_reference_nozzle > 0.f ?
                                            m_tower_grid_reference_nozzle : m_tower_grid_nozzle_diameter;
        const float preferred_block_height = (block_nozzle_diameter > block_min_nozzle + WT_EPSILON)
            ? 0.f
            : (block_nozzle_diameter > WT_EPSILON
                   ? float(adaptive_layer_band_size(block_nozzle_diameter, reference_nozzle, m_tower_grid_layer_height)) *
                     m_tower_grid_layer_height
                   : 0.f);

        float block_height_ceiling = 0.f;
        if (block_nozzle_diameter > WT_EPSILON) {
            for (int id = 0; id < int(m_filpar.size()); ++id) {
                if (!same_block_bucket(id, block.block_key))
                    continue;
                block_height_ceiling = std::max(block_height_ceiling, max_layer_height_for_filament(id));
            }
            if (block_height_ceiling <= WT_EPSILON)
                block_height_ceiling = 0.7f * block_nozzle_diameter;
        }

        bool category_is_tpu = false;
        for (int id = 0; id < int(m_filpar.size()); ++id)
            if (same_block_bucket(id, block.block_key) && is_tpu_filament(id)) {
                category_is_tpu = true;
                break;
            }

        bool band_has_tpu_ramming = false;
        int  tpu_category         = -1;
        if (category_is_tpu) {
            for (int layer_id = 0; layer_id < int(m_plan.size()) && !band_has_tpu_ramming; ++layer_id) {
                for_each_layer_tc(m_plan[layer_id].local_z_tool_changes, m_plan[layer_id].tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
                    const int old_tool = int(tc.old_tool);
                    if (tc.ramming_depth > EPSILON && tool_has_ramming(size_t(old_tool)) &&
                        is_tpu_filament(old_tool) && get_block_key(old_tool, layer_id) == block.block_key) {
                        band_has_tpu_ramming = true;
                        tpu_category         = get_filament_category(old_tool);
                    }
                });
            }
        }
        const bool prefer_max_fill = category_is_tpu && ((block.block_key & 0xF) > 0 || band_has_tpu_ramming);
        const bool prefer_own_fill = band_has_tpu_ramming;

        const int skeleton_fil = get_skeleton_filament_for_block(block, wall_filament);
        const int skeleton_cat = (skeleton_fil >= 0) ? get_filament_category(skeleton_fil) : -1;
        std::vector<std::vector<int>> block_visitors(n);
        std::vector<std::vector<int>> full_bucket_visitors(n);
        for (int step = 0; step < n; ++step) {
            const int            layer_id = printed[step];
            const WipeTowerInfo &layer    = m_plan[layer_id];
            std::vector<int>     arrivals;
            auto add_arrival = [&](int fid) {
                if (same_block_bucket(fid, block.block_key) &&
                    std::find(arrivals.begin(), arrivals.end(), fid) == arrivals.end())
                    arrivals.push_back(fid);
            };
            if (layer.tool_changes.empty() && layer.local_z_tool_changes.empty()) {
                add_arrival(loaded_filament(layer_id));
            } else {
                add_arrival(int(layer.first_old_tool()));
                for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
                    add_arrival(int(tc.old_tool));
                    add_arrival(int(tc.new_tool));
                });
            }
            full_bucket_visitors[step] = arrivals;

            std::vector<int> own_material;
            if (skeleton_fil >= 0 && std::find(arrivals.begin(), arrivals.end(), skeleton_fil) != arrivals.end())
                own_material.push_back(skeleton_fil);
            for (int fid : arrivals) {
                if (fid != skeleton_fil && skeleton_cat >= 0 && get_filament_category(fid) == skeleton_cat && !is_tpu_filament(fid))
                    own_material.push_back(fid);
            }
            if (!own_material.empty()) {
                block_visitors[step] = std::move(own_material);
            } else {
                std::vector<int> rigid_arrivals;
                for (int fid : arrivals) {
                    if (!is_tpu_filament(fid))
                        rigid_arrivals.push_back(fid);
                }
                block_visitors[step] = !rigid_arrivals.empty() ? std::move(rigid_arrivals) : arrivals;
            }
        }

        std::vector<char> fixed(n, 0);
        for (int step = 0; step < n; ++step) {
            const int layer_id = printed[step];
            if (block.layer_reserved[layer_id] || m_block_slab_height[layer_id].count(block.block_key) ||
                block.layer_depths[layer_id] < block_line_width(block.block_key) - WT_EPSILON)
                fixed[step] = 1;
        }

        double band_top_z = tower_bed_z();
        for (int run_begin = 0; run_begin < n;) {
            if (fixed[run_begin]) {
                const int layer_id = printed[run_begin];
                if (m_block_slab_height[layer_id].count(block.block_key))
                    band_top_z = double(m_plan[layer_id].z);
                ++run_begin;
                continue;
            }
            const float run_depth = block.layer_depths[printed[run_begin]];
            int         run_end   = run_begin;
            while (run_end + 1 < n && !fixed[run_end + 1] &&
                   std::abs(block.layer_depths[printed[run_end + 1]] - run_depth) <= WT_EPSILON)
                ++run_end;
            const int next_run = run_end + 1;

            auto filaments_on_step = [&](int step, bool other_category_only) {
                std::vector<int> visitors;
                auto             add = [&](int filament) {
                    if (filament < 0)
                        return;
                    if (other_category_only && same_block_bucket(filament, block.block_key))
                        return;
                    if (std::find(visitors.begin(), visitors.end(), filament) == visitors.end())
                        visitors.push_back(filament);
                };
                const int            layer_id = printed[step];
                const WipeTowerInfo &layer    = m_plan[layer_id];
                if (layer.tool_changes.empty() && layer.local_z_tool_changes.empty())
                    add(loaded_filament(layer_id));
                else {
                    add(int(layer.first_old_tool()));
                    for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes,
                                      [&](const WipeTowerInfo::ToolChange &tc) { add(int(tc.new_tool)); });
                }
                return visitors;
            };
            auto apply_fill_groups = [&](const std::vector<MergeLadderGroup> &groups, bool foreign_support, bool keep_sparse = false) {
                double surface = band_top_z;
                for (const MergeLadderGroup &group : groups) {
                    const int top_layer = printed[group.top_step];
                    float     height    = group.height;
                    if (foreign_support && group.filament_id >= 0 &&
                        height + WT_EPSILON < preferred_height_for_filament(group.filament_id)) {
                        const float carrier = slab_height_for(group.filament_id, top_layer, height);
                        const float bottom  = m_plan[top_layer].z - carrier;
                        if (carrier > height + WT_EPSILON && double(bottom) + WT_EPSILON >= surface &&
                            (block_height_ceiling <= WT_EPSILON || carrier <= block_height_ceiling + WT_EPSILON))
                            height = carrier;
                    }
                    const float bottom_z = m_plan[top_layer].z - height;
                    for (int step = 0; step < n; ++step) {
                        const int   layer_id = printed[step];
                        const float z        = m_plan[layer_id].z;
                        if (z <= bottom_z + WT_EPSILON)
                            continue;
                        if (z > m_plan[top_layer].z + WT_EPSILON)
                            break;
                        if (layer_id == top_layer)
                            continue;
                        if (layer_id < int(m_block_slab_height.size()) && m_block_slab_height[layer_id].count(block.block_key))
                            continue;
                        block.layer_reserved[layer_id] = 1;
                        if (!keep_sparse && type_rank(block.layers_type[layer_id]) > type_rank(block.layers_type[top_layer]))
                            block.layers_type[top_layer] = block.layers_type[layer_id];
                    }
                    if (keep_sparse)
                        block.layers_type[top_layer] = WipeTowerLayerType::Normal;
                    if (top_layer < int(block.layer_fill_filament.size()) && group.filament_id >= 0)
                        block.layer_fill_filament[top_layer] = group.filament_id;
                    block.layer_heights[top_layer] = height;
                    if (height > m_plan[top_layer].height + WT_EPSILON)
                        m_merged_slabs_active = true;
                    surface = double(m_plan[top_layer].z);
                }
                if (!groups.empty())
                    band_top_z = surface;
            };
            auto plan_fill_span = [&](int begin, int end, const std::vector<std::vector<int>> &visitors,
                                      float preferred, bool foreign_support) {
                while (end >= begin && (end >= n || visitors[end].empty()))
                    --end;
                if (begin > end)
                    return;
                std::vector<MergeLadderGroup> groups;
                const float capped_preferred = block_height_ceiling > WT_EPSILON ?
                                               std::min(preferred, block_height_ceiling) : preferred;
                if (plan_band_merge_ladder(printed, begin, end, band_top_z, visitors, reservable, can_merge_top, groups,
                                           capped_preferred, prefer_max_fill, block_height_ceiling)) {
                    apply_fill_groups(groups, foreign_support);
                } else if (!foreign_support &&
                           plan_band_merge_ladder(printed, begin, end, band_top_z, full_bucket_visitors, reservable, can_merge_top,
                                                  groups, 0.f, prefer_max_fill, block_height_ceiling)) {
                    apply_fill_groups(groups, foreign_support);
                } else if (block_height_ceiling > WT_EPSILON) {
                    // When only coarser nozzles visit a fine-nozzle band (e.g. 0.6/0.8 mm filling a 0.2 mm band),
                    // the band's own nozzle ceiling can sit below every visiting nozzle's minimum layer height.
                    // Retry without the band ceiling using all eligible visiting filaments so each slab stays
                    // inside the extruding nozzle's legal layer-height window instead of falling back to 0.1 mm.
                    std::vector<std::vector<int>> relaxed_visitors = visitors;
                    for (int step = begin; step <= end; ++step) {
                        for (int fid : filaments_on_step(step, foreign_support)) {
                            if (!foreign_support && !same_block_bucket(fid, block.block_key))
                                continue;
                            if (std::find(relaxed_visitors[step].begin(), relaxed_visitors[step].end(), fid) ==
                                relaxed_visitors[step].end())
                                relaxed_visitors[step].push_back(fid);
                        }
                    }
                    if (plan_band_merge_ladder(printed, begin, end, band_top_z, relaxed_visitors, reservable, can_merge_top, groups,
                                               0.f, prefer_max_fill, 0.f))
                        apply_fill_groups(groups, foreign_support);
                    else
                        band_top_z = double(m_plan[printed[end]].z);
                } else
                    band_top_z = double(m_plan[printed[end]].z);
            };
            auto filaments_of = [&](int step, int category) {
                std::vector<int> out;
                for (int filament : filaments_on_step(step, false))
                    if (get_filament_category(filament) == category)
                        out.push_back(filament);
                return out;
            };
            if (prefer_max_fill) {
                int prev_category = -1;
                if (run_begin > 0) {
                    for (int step = run_begin - 1; step >= 0 && fixed[step]; --step) {
                        const int lid = printed[step];
                        if (m_block_slab_height[lid].count(block.block_key)) {
                            const int prev_f = block_fill_filament_base(m_plan[lid], lid, block, wall_filament);
                            if (prev_f >= 0)
                                prev_category = get_filament_category(prev_f);
                            break;
                        }
                    }
                }
                const bool meets_band = next_run < n && fixed[next_run] &&
                                        (block.layer_reserved[printed[next_run]] ||
                                         m_block_slab_height[printed[next_run]].count(block.block_key));
                int next_category = -1;
                if (meets_band) {
                    int band_step = next_run;
                    while (band_step + 1 < n && block.layer_reserved[printed[band_step]] &&
                           !m_block_slab_height[printed[band_step]].count(block.block_key))
                        ++band_step;
                    const int lid    = printed[band_step];
                    const int next_f = block_fill_filament_base(m_plan[lid], lid, block, wall_filament);
                    if (next_f >= 0)
                        next_category = get_filament_category(next_f);
                }
                auto mark_fill_interface_real = [&](const std::vector<MergeLadderGroup> &groups, int category, int prev_cat, bool meets) {
                    if (groups.empty())
                        return;
                    const int first_layer = printed[groups.front().top_step];
                    const int last_layer  = printed[groups.back().top_step];
                    if (prev_cat >= 0 && prev_cat != category)
                        block.layers_type[first_layer] = WipeTowerLayerType::Contact;
                    if (meets && next_category >= 0 && category != next_category)
                        block.layers_type[last_layer] = WipeTowerLayerType::Contact;
                };
                for (int cursor = run_begin; cursor <= run_end;) {
                    std::vector<int> categories;
                    for (int step = cursor; step <= run_end; ++step)
                        for (int filament : filaments_on_step(step, false)) {
                            const int category = get_filament_category(filament);
                            if (std::find(categories.begin(), categories.end(), category) == categories.end())
                                categories.push_back(category);
                        }
                    int   best_cat   = -1;
                    int   best_end   = cursor - 1;
                    float best_max_h = -1.f;
                    int   own_end    = cursor - 1;
                    for (int category : categories) {
                        float cat_max_h = 0.f;
                        for (int step = cursor; step <= run_end; ++step)
                            for (int filament : filaments_of(step, category))
                                cat_max_h = std::max(cat_max_h, max_layer_height_for_filament(filament));
                        if (block_height_ceiling > WT_EPSILON)
                            cat_max_h = std::min(cat_max_h, block_height_ceiling);
                        double surface = band_top_z;
                        int    next    = cursor;
                        int    end     = cursor - 1;
                        while (next <= run_end) {
                            int farthest = -1;
                            for (int step = next; step <= run_end; ++step) {
                                const std::vector<int> fils = filaments_of(step, category);
                                if (fils.empty())
                                    continue;
                                const double height = double(m_plan[printed[step]].z) - surface;
                                if (height > double(cat_max_h) + WT_EPSILON)
                                    break;
                                bool swallows = false;
                                for (int below = next; below < step; ++below)
                                    if (double(m_plan[printed[below]].z) > surface + WT_EPSILON)
                                        swallows = true;
                                if (swallows && !can_merge_top[step])
                                    continue;
                                const bool can_print = std::any_of(fils.begin(), fils.end(), [&](int filament) {
                                    return filament_can_print_height(filament, float(height));
                                });
                                if (!can_print)
                                    continue;
                                farthest = step;
                            }
                            if (farthest < 0)
                                break;
                            end     = farthest;
                            surface = double(m_plan[printed[farthest]].z);
                            next    = farthest + 1;
                        }
                        if (tpu_category >= 0 && category == tpu_category && end >= cursor)
                            own_end = end;
                        if (end > best_end || (end == best_end && cat_max_h > best_max_h + WT_EPSILON)) {
                            best_end   = end;
                            best_cat   = category;
                            best_max_h = cat_max_h;
                        }
                    }
                    if (prefer_own_fill && tpu_category >= 0 && own_end >= cursor) {
                        best_cat = tpu_category;
                        best_end = own_end;
                    }
                    if (best_cat < 0 || best_end < cursor) {
                        std::vector<std::vector<int>> foreign(n);
                        foreign[cursor] = filaments_on_step(cursor, false);
                        plan_fill_span(cursor, cursor, foreign, 0.f, true);
                        ++cursor;
                        prev_category = -1;
                        continue;
                    }
                    std::vector<std::vector<int>> visitors(n);
                    for (int step = cursor; step <= best_end; ++step)
                        visitors[step] = filaments_of(step, best_cat);
                    std::vector<MergeLadderGroup> groups;
                    if (plan_band_merge_ladder(printed, cursor, best_end, band_top_z, visitors, reservable, can_merge_top, groups,
                                               0.f, true, block_height_ceiling)) {
                        apply_fill_groups(groups, true, true);
                        mark_fill_interface_real(groups, best_cat, prev_category, best_end == run_end && meets_band);
                    } else {
                        band_top_z = double(m_plan[printed[best_end]].z);
                    }
                    prev_category = best_cat;
                    cursor        = best_end + 1;
                }
            } else {
                for (int cursor = run_begin; cursor <= run_end;) {
                    const bool own     = !block_visitors[cursor].empty();
                    int        seg_end = cursor;
                    while (seg_end + 1 <= run_end && block_visitors[seg_end + 1].empty() == !own)
                        ++seg_end;
                    if (own)
                        plan_fill_span(cursor, seg_end, block_visitors, preferred_block_height, false);
                    else {
                        std::vector<std::vector<int>> foreign(n);
                        for (int step = cursor; step <= seg_end; ++step)
                            foreign[step] = filaments_on_step(step, true);
                        plan_fill_span(cursor, seg_end, foreign, 0.f, true);
                    }
                    cursor = seg_end + 1;
                }
            }
            run_begin = next_run;
        }
    }

    if (m_semm) {
        for (WipeTowerBlock &block : m_wipe_tower_blocks) {
            struct PrintedSlab {
                int   layer_id;
                int   filament;
                float top_z;
                float bottom_z;
            };
            std::vector<PrintedSlab> slabs;
            std::set<int>            slab_cats;
            for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
                if (layer_is_skipped(layer_id))
                    continue;
                if (layer_id < int(block.layer_reserved.size()) && block.layer_reserved[layer_id])
                    continue;
                if (band_fill_depth(block, layer_id) < block_line_width(block.block_key) - WT_EPSILON)
                    continue;
                int filament = -1;
                if (layer_id < int(block.layer_fill_filament.size()) && block.layer_fill_filament[layer_id] >= 0)
                    filament = block.layer_fill_filament[layer_id];
                else
                    filament = block_fill_filament_base(m_plan[layer_id], layer_id, block, wall_filament);
                if (filament < 0)
                    continue;
                const float height = (layer_id < int(block.layer_heights.size()) && block.layer_heights[layer_id] > WT_EPSILON) ?
                                     block.layer_heights[layer_id] : m_plan[layer_id].height;
                if (height <= WT_EPSILON)
                    continue;
                const float top_z = m_plan[layer_id].z;
                slabs.push_back({layer_id, filament, top_z, top_z - height});
                slab_cats.insert(get_filament_category(filament));
            }
            if (slab_cats.size() >= 2 && !m_enable_tower_interface_features)
                continue;
            for (const PrintedSlab &upper : slabs) {
                const PrintedSlab *support = nullptr;
                for (const PrintedSlab &lower : slabs) {
                    if (lower.layer_id >= upper.layer_id || lower.top_z > upper.bottom_z + WT_EPSILON)
                        continue;
                    if (support == nullptr || lower.top_z > support->top_z)
                        support = &lower;
                }
                if (support == nullptr || support->top_z + WT_EPSILON < upper.bottom_z)
                    continue;
                if (get_filament_category(support->filament) == get_filament_category(upper.filament))
                    continue;
                block.layers_type[support->layer_id] = WipeTowerLayerType::Contact;
                block.layers_type[upper.layer_id]    = WipeTowerLayerType::Contact;
            }
        }
    }
}

void WipeTower2::plan_merged_outer_wall()
{
    const int layer_count = int(m_plan.size());
    m_wall_filament.assign(layer_count, -1);
    m_wall_slab_height.assign(layer_count, 0.f);
    m_wall_reserved.assign(layer_count, 0);

    if (!merged_fill_active())
        return;

    std::vector<int> printed;
    collect_printed_steps(printed);
    if (printed.empty())
        return;
    const int n = int(printed.size());

    const int wall_filament = get_wall_filament_for_all_layer();
    const int wall_category = (wall_filament >= 0) ? get_filament_category(wall_filament) : -1;
    int       initial       = int(m_current_tool);
    for (const WipeTowerInfo &info : m_plan) {
        if (!info.local_z_tool_changes.empty()) { initial = int(info.local_z_tool_changes.front().old_tool); break; }
        if (!info.tool_changes.empty()) { initial = int(info.tool_changes.front().old_tool); break; }
    }
    std::vector<std::vector<int>> visitors(n);
    for (int step = 0; step < n; ++step) {
        const WipeTowerInfo &layer = m_plan[printed[step]];
        std::vector<int>     arrivals;
        auto                 arrive = [&arrivals](int filament) {
            if (filament >= 0 && std::find(arrivals.begin(), arrivals.end(), filament) == arrivals.end())
                arrivals.push_back(filament);
        };
        if (layer.tool_changes.empty() && layer.local_z_tool_changes.empty()) {
            const int loaded = loaded_filament(printed[step]);
            arrive(loaded >= 0 ? loaded : initial);
        } else {
            arrive(int(layer.first_old_tool()));
            for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes,
                              [&](const WipeTowerInfo::ToolChange &tc) { arrive(int(tc.new_tool)); });
        }
        std::vector<int> own_material;
        if (std::find(arrivals.begin(), arrivals.end(), wall_filament) != arrivals.end())
            own_material.push_back(wall_filament);
        for (int filament : arrivals)
            if (filament != wall_filament && get_filament_category(filament) == wall_category)
                own_material.push_back(filament);
        visitors[step] = own_material.empty() ? std::move(arrivals) : std::move(own_material);
    }

    const std::vector<char>       reservable(n, 1);
    const std::vector<char>       can_merge_top(n, 1);
    const double                  bottom_z = tower_bed_z();
    std::vector<MergeLadderGroup> groups;
    if (!plan_band_merge_ladder(printed, 0, n - 1, bottom_z, visitors, reservable, can_merge_top, groups)) {
        BOOST_LOG_TRIVIAL(warning) << "WipeTower2: cannot lay out a wall ladder over printed layers "
                                   << printed.front() << ".." << printed.back();
        return;
    }

    for (const MergeLadderGroup &group : groups) {
        for (int step = group.begin_step; step < group.top_step; ++step)
            m_wall_reserved[printed[step]] = 1;
        m_wall_filament[printed[group.top_step]]    = group.filament_id;
        m_wall_slab_height[printed[group.top_step]] = group.height;
        if (group.begin_step < group.top_step)
            m_merged_slabs_active = true;
    }
}

void WipeTower2::audit_merged_slabs() const
{
    if (m_plan.empty() || !m_merged_slabs_active)
        return;

    auto band_prints = [this](const WipeTowerBlock &block, int layer_id) {
        if (layer_is_skipped(layer_id))
            return false;
        if (layer_id < int(m_block_slab_height.size()) && m_block_slab_height[layer_id].count(block.block_key))
            return true;
        return layer_id < int(block.layer_reserved.size()) && !block.layer_reserved[layer_id] &&
               band_fill_depth(block, layer_id) >= block_line_width(block.block_key) - WT_EPSILON;
    };

    int overlaps = 0;
    for (const WipeTowerBlock &block : m_wipe_tower_blocks) {
        float prev_top   = 0.f;
        int   prev_layer = -1;
        for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
            if (!band_prints(block, layer_id))
                continue;
            const float top    = m_plan[layer_id].z;
            const float height = (layer_id < int(block.layer_heights.size()) && block.layer_heights[layer_id] > 0.f) ?
                                 block.layer_heights[layer_id] : m_plan[layer_id].height;
            if (prev_layer >= 0 && top - height + WT_EPSILON < prev_top) {
                ++overlaps;
                BOOST_LOG_TRIVIAL(error)
                    << "[wt_audit] band " << block.block_key << " (cat=" << decode_block_category(block.block_key)
                    << " lane=" << (block.block_key & 0xF) << " y=" << block.start_depth << ") fills ("
                    << (top - height) << ".." << top << "] at layer " << layer_id << " h=" << height
                    << ", but layer " << prev_layer << " already reached " << prev_top << "; overlap "
                    << (prev_top - (top - height)) << " mm";
            }
            prev_top   = top;
            prev_layer = layer_id;
        }
    }

    float prev_wall_top   = 0.f;
    int   prev_wall_layer = -1;
    for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
        if (layer_is_skipped(layer_id) || (layer_id < int(m_wall_reserved.size()) && m_wall_reserved[layer_id]))
            continue;
        const float top    = m_plan[layer_id].z;
        const float height = (layer_id < int(m_wall_slab_height.size()) && m_wall_slab_height[layer_id] > 0.f) ?
                             m_wall_slab_height[layer_id] : layer_slab_height(layer_id, m_plan[layer_id].height);
        if (prev_wall_layer >= 0 && top - height + WT_EPSILON < prev_wall_top) {
            ++overlaps;
            BOOST_LOG_TRIVIAL(error)
                << "[wt_audit] outer wall draws (" << (top - height) << ".." << top << "] at layer " << layer_id
                << " h=" << height << ", but layer " << prev_wall_layer << " already reached " << prev_wall_top
                << "; overlap " << (prev_wall_top - (top - height)) << " mm";
        }
        prev_wall_top   = top;
        prev_wall_layer = layer_id;
    }

    if (overlaps)
        BOOST_LOG_TRIVIAL(error) << "[wt_audit] wipe tower slab plan has " << overlaps
                                 << " overlapping slab(s) over " << m_wipe_tower_blocks.size() << " band(s)";
    else
        BOOST_LOG_TRIVIAL(info) << "[wt_audit] wipe tower slab plan is free of overlapping slabs over "
                                << m_wipe_tower_blocks.size() << " band(s)";
}

bool WipeTower2::can_print_base_layers(int filament_id) const
{
    if (!m_merged_slabs_active)
        return true;
    for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id)
        if (!layer_is_skipped(layer_id) && !filament_can_print_height(filament_id, layer_slab_height(layer_id, m_plan[layer_id].height)))
            return false;
    return true;
}

int WipeTower2::get_wall_filament_for_all_layer() const
{
    std::map<int, int> category_counts;
    std::map<int, int> filament_counts;
    int current_tool = int(m_current_tool);
    for (const auto &layer : m_plan) {
        if (layer.tool_changes.empty() && layer.local_z_tool_changes.empty()) {
            filament_counts[current_tool]++;
            category_counts[get_filament_category(current_tool)]++;
            continue;
        }
        std::unordered_set<int> used_tools;
        std::unordered_set<int> used_category;
        bool first = true;
        for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            if (first) {
                first = false;
                if (used_tools.insert(int(tc.old_tool)).second)
                    filament_counts[int(tc.old_tool)]++;
                if (used_category.insert(get_filament_category(int(tc.old_tool))).second)
                    category_counts[get_filament_category(int(tc.old_tool))]++;
            }
            if (used_category.insert(get_filament_category(int(tc.new_tool))).second)
                category_counts[get_filament_category(int(tc.new_tool))]++;
            if (used_tools.insert(int(tc.new_tool)).second)
                filament_counts[int(tc.new_tool)]++;
            current_tool = int(tc.new_tool);
        });
    }

    if (std::any_of(filament_counts.begin(), filament_counts.end(),
                    [this](const std::pair<const int, int> &entry) { return can_print_base_layers(entry.first); })) {
        for (auto iter = filament_counts.begin(); iter != filament_counts.end();)
            iter = can_print_base_layers(iter->first) ? std::next(iter) : filament_counts.erase(iter);
        category_counts.clear();
        for (const auto &entry : filament_counts)
            category_counts[get_filament_category(entry.first)] += entry.second;
    }

    if (std::any_of(filament_counts.begin(), filament_counts.end(),
                    [this](const std::pair<const int, int> &entry) { return !is_tpu_filament(entry.first); })) {
        for (auto iter = filament_counts.begin(); iter != filament_counts.end();)
            iter = !is_tpu_filament(iter->first) ? std::next(iter) : filament_counts.erase(iter);
        category_counts.clear();
        for (const auto &entry : filament_counts)
            category_counts[get_filament_category(entry.first)] += entry.second;
    }

    int selected_category = -1;
    int selected_count    = 0;
    for (const auto &entry : category_counts) {
        if (entry.second > selected_count) {
            selected_category = entry.first;
            selected_count    = entry.second;
        }
    }

    int filament_id    = -1;
    int filament_count = 0;
    for (const auto &entry : filament_counts) {
        if (get_filament_category(entry.first) == selected_category && entry.second > filament_count) {
            filament_id    = entry.first;
            filament_count = entry.second;
        }
    }
    return filament_id;
}

int WipeTower2::get_wall_filament_for_layer(const WipeTowerInfo &layer, int layer_id, int wall_filament) const
{
    if (layer.tool_changes.empty() && layer.local_z_tool_changes.empty())
        return -1;

    if (layer_id >= 0 && size_t(layer_id) < m_wall_filament.size() && m_wall_filament[layer_id] >= 0)
        return m_wall_filament[layer_id];

    const bool enforce_height_window = merged_fill_active();
    auto fits_this_layer = [this, &layer, layer_id, enforce_height_window](int filament_id) {
        return !enforce_height_window ||
               filament_can_print_height(filament_id, layer_slab_height(layer_id, layer.height));
    };

    const int wall_cat = get_filament_category(wall_filament);
    int candidate_id   = -1;
    bool first         = true;
    int chosen         = -1;
    for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
        if (chosen >= 0)
            return;
        if (first) {
            first = false;
            if (int(tc.old_tool) == wall_filament && fits_this_layer(wall_filament)) {
                chosen = wall_filament;
                return;
            }
            if (get_filament_category(int(tc.old_tool)) == wall_cat && fits_this_layer(int(tc.old_tool)))
                candidate_id = int(tc.old_tool);
        }
        if (int(tc.new_tool) == wall_filament && fits_this_layer(wall_filament)) {
            chosen = wall_filament;
            return;
        }
        if (candidate_id == -1 && get_filament_category(int(tc.new_tool)) == wall_cat && fits_this_layer(int(tc.new_tool)))
            candidate_id = int(tc.new_tool);
    });
    if (chosen >= 0)
        return chosen;
    if (candidate_id != -1)
        return candidate_id;

    int fallback_id = int(layer.last_new_tool());
    for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
        if (chosen < 0 && fits_this_layer(int(tc.new_tool)))
            chosen = int(tc.new_tool);
        if (tool_nozzle_diameter(tc.new_tool) < tool_nozzle_diameter(size_t(std::max(0, fallback_id))))
            fallback_id = int(tc.new_tool);
    });
    return chosen >= 0 ? chosen : fallback_id;
}

int WipeTower2::get_skeleton_filament_for_block(const WipeTowerBlock &block, int wall_filament) const
{
    if (wall_filament >= 0 && same_block_bucket(wall_filament, block.block_key) && !is_tpu_filament(wall_filament))
        return wall_filament;

    std::map<int, int> counts;
    int                current_tool = int(m_current_tool);
    for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
        const auto             &layer = m_plan[layer_id];
        std::unordered_set<int> layer_tools;
        if (layer.tool_changes.empty() && layer.local_z_tool_changes.empty()) {
            if (same_block_bucket(current_tool, block.block_key))
                layer_tools.insert(current_tool);
        } else {
            for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
                if (same_block_bucket(int(tc.old_tool), block.block_key))
                    layer_tools.insert(int(tc.old_tool));
                if (same_block_bucket(int(tc.new_tool), block.block_key))
                    layer_tools.insert(int(tc.new_tool));
                current_tool = int(tc.new_tool);
            });
        }
        for (int fid : layer_tools)
            counts[fid]++;
    }

    const bool has_rigid = std::any_of(counts.begin(), counts.end(),
                                       [this](const auto &kv) { return !is_tpu_filament(kv.first); });
    int        best_fid  = -1;
    int        best_cnt  = -1;
    for (const auto &kv : counts) {
        if (has_rigid && is_tpu_filament(kv.first))
            continue;
        if (kv.second > best_cnt) {
            best_cnt = kv.second;
            best_fid = kv.first;
        }
    }
    if (best_fid >= 0)
        return best_fid;
    return (wall_filament >= 0 && same_block_bucket(wall_filament, block.block_key)) ? wall_filament : -1;
}

int WipeTower2::same_category_filler(const WipeTowerInfo &layer, int block_key) const
{
    const int group_key    = block_key & ~0xF;
    int       group_filler = -1;
    auto consider = [&](int filament) {
        if (filament >= 0 && get_gap_key(filament) == group_key)
            group_filler = filament;
    };
    for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
        consider(int(tc.old_tool));
        consider(int(tc.new_tool));
    });
    return group_filler;
}

int WipeTower2::block_fill_filament_base(const WipeTowerInfo &layer, int layer_id, const WipeTowerBlock &block, int wall_filament,
                                         int prev_fill_cat) const
{
    std::vector<int> candidates;
    auto             add_candidate = [&](int fid) {
        if (fid >= 0 && same_block_bucket(fid, block.block_key) &&
            std::find(candidates.begin(), candidates.end(), fid) == candidates.end())
            candidates.push_back(fid);
    };

    int last_fc = -1;
    int last_nc = -1;
    if (layer.tool_changes.empty() && layer.local_z_tool_changes.empty()) {
        add_candidate(loaded_filament(layer_id));
    } else {
        add_candidate(int(layer.first_old_tool()));
        for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            if (same_block_bucket(int(tc.new_tool), block.block_key)) {
                add_candidate(int(tc.new_tool));
                last_fc = int(tc.new_tool);
            }
            if (same_block_bucket(int(tc.old_tool), block.block_key)) {
                add_candidate(int(tc.old_tool));
                if (tc.ramming_depth > EPSILON && tool_has_ramming(tc.old_tool))
                    last_nc = int(tc.old_tool);
            }
        });
    }

    if (candidates.empty())
        return merged_fill_active() ? -1 : wall_filament;

    std::sort(candidates.begin(), candidates.end());
    const float block_height = (layer_id >= 0 && layer_id < int(block.layer_heights.size()) && block.layer_heights[layer_id] > WT_EPSILON)
        ? block.layer_heights[layer_id]
        : layer_slab_height(layer_id, layer.height);
    const int   skeleton_fil = get_skeleton_filament_for_block(block, wall_filament);
    const int   skeleton_cat = (skeleton_fil >= 0) ? get_filament_category(skeleton_fil) : -1;

    auto pick_candidate = [&](auto &&pred, bool require_height) -> int {
        for (int fid : candidates) {
            if ((!require_height || filament_can_print_height(fid, block_height)) && pred(fid))
                return fid;
        }
        return -1;
    };

    for (bool req_h : { true, false }) {
        if (skeleton_fil >= 0) {
            const int c = pick_candidate([&](int fid) { return fid == skeleton_fil; }, req_h);
            if (c >= 0)
                return c;
        }
        if (skeleton_cat >= 0) {
            const int c = pick_candidate([&](int fid) {
                return get_filament_category(fid) == skeleton_cat && !is_tpu_filament(fid);
            }, req_h);
            if (c >= 0)
                return c;
        }
        if (prev_fill_cat >= 0) {
            const int c = pick_candidate([&](int fid) {
                return get_filament_category(fid) == prev_fill_cat && !is_tpu_filament(fid);
            }, req_h);
            if (c >= 0)
                return c;
        }
        {
            const int c = pick_candidate([&](int fid) { return !is_tpu_filament(fid); }, req_h);
            if (c >= 0)
                return c;
        }
    }

    if (last_fc != -1)
        return last_fc;
    if (last_nc != -1)
        return last_nc;
    return candidates.front();
}

int WipeTower2::get_block_fill_filament(const WipeTowerInfo &layer, int layer_id, const WipeTowerBlock &block, int wall_filament,
                                        int prev_fill_cat) const
{
    if (layer_id >= 0 && layer_id < int(block.layer_fill_filament.size()) && block.layer_fill_filament[layer_id] >= 0) {
        const int   planned = block.layer_fill_filament[layer_id];
        const float height  = block.layer_heights[layer_id];
        if (filament_can_print_height(planned, height))
            return planned;
        const int category = get_filament_category(planned);
        int       chosen   = -1;
        for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            if (chosen >= 0)
                return;
            for (int f : { int(tc.new_tool), int(tc.old_tool) }) {
                if (get_filament_category(f) == category && filament_can_print_height(f, height)) {
                    chosen = f;
                    return;
                }
            }
        });
        return chosen >= 0 ? chosen : planned;
    }

    const int fill_filament = block_fill_filament_base(layer, layer_id, block, wall_filament, prev_fill_cat);
    if (fill_filament < 0)
        return -1;

    const float height = block.layer_heights[layer_id];
    if (!filament_can_print_height(fill_filament, height)) {
        const bool same_bucket_only = merged_fill_active();
        const int  skeleton_fil     = get_skeleton_filament_for_block(block, wall_filament);
        const int  skeleton_cat     = (skeleton_fil >= 0) ? get_filament_category(skeleton_fil) : -1;
        std::vector<int> takeovers;
        auto add_takeover = [&](int filament) {
            if (filament_can_print_height(filament, height) &&
                (!same_bucket_only || same_block_bucket(filament, block.block_key)) &&
                std::find(takeovers.begin(), takeovers.end(), filament) == takeovers.end())
                takeovers.push_back(filament);
        };
        for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            add_takeover(int(tc.new_tool));
            add_takeover(int(tc.old_tool));
        });
        if (!takeovers.empty()) {
            std::sort(takeovers.begin(), takeovers.end());
            for (int fid : takeovers)
                if (skeleton_cat >= 0 && get_filament_category(fid) == skeleton_cat && !is_tpu_filament(fid))
                    return fid;
            for (int fid : takeovers)
                if (prev_fill_cat >= 0 && get_filament_category(fid) == prev_fill_cat && !is_tpu_filament(fid))
                    return fid;
            for (int fid : takeovers)
                if (!is_tpu_filament(fid))
                    return fid;
            return takeovers.front();
        }
        if (!m_semm && (height <= max_layer_height_for_filament(fill_filament) + WT_EPSILON || same_bucket_only)) {
            BOOST_LOG_TRIVIAL(debug)
                << "WipeTower2: band " << block.block_key << " on layer " << layer_id << " is planned " << height
                << " mm high; deferring to layer fallback from filament " << fill_filament;
        } else {
            BOOST_LOG_TRIVIAL(error)
                << "WipeTower2: band " << block.block_key << " on layer " << layer_id << " is planned " << height
                << " mm high, which no filament visiting that layer can extrude; filament " << fill_filament;
        }
    }
    return fill_filament;
}

float WipeTower2::wipe_y_spacing_bambu(size_t tool, float layer_height, bool first_layer, bool solid_toolchange, float extra_spacing) const
{
    float dy = blocked_wipe_y_spacing(tool, layer_height, first_layer);
    if (solid_toolchange) {
        const float eff_w = bambu_wipe_eff_width(tool, first_layer);
        const float max_solid = (tool_nozzle_diameter(tool) >= 0.55f)
            ? std::max(0.55f * eff_w, extrusion_spacing_for(layer_height, eff_w))
            : eff_w;
        return std::min(dy, max_solid);
    }
    if (!first_layer && extra_spacing > 1.f + WT_EPSILON) {
        if (!m_semm) {
            // Keep stretched sparse priming lines within the 3.5 mm bridging envelope for 0.2 mm nozzles;
            // any remaining block depth is filled by finish_block_bambu()'s 2.5-3.5 mm orthogonal ribs.
            dy = std::min(dy * extra_spacing, std::max(dy, 3.5f));
        } else {
            dy *= extra_spacing;
        }
    }
    return dy;
}

WipeTower::box_coordinates WipeTower2::align_perimeter(const WipeTower::box_coordinates &perimeter_box) const
{
    WipeTower::box_coordinates aligned_box = perimeter_box;
    const float spacing = m_extra_spacing * m_perimeter_width;
    if (spacing <= WT_EPSILON)
        return aligned_box;

    float up = perimeter_box.lu(1) - m_perimeter_width - EPSILON;
    up       = align_ceil(up, spacing) + m_perimeter_width;
    up       = std::min(up, m_wipe_tower_depth);

    float down = perimeter_box.ld(1) - m_perimeter_width + EPSILON;
    down       = align_floor(down, spacing) + m_perimeter_width;
    down       = std::max(down, -m_y_shift);

    aligned_box.lu(1) = aligned_box.ru(1) = up;
    aligned_box.ld(1) = aligned_box.rd(1) = down;
    return aligned_box;
}

int WipeTower2::brim_chamfer_loops_num(float layer_height, bool first_layer, int dist_to_first, float line_width) const
{
    // Emit brim only on the bed-contact outer-wall layer (matching original Orca WipeTower2 and
    // avoiding mid-air chamfer loops reappearing when upper layers switch from a coarse to a fine nozzle).
    (void)dist_to_first;
    if (!first_layer)
        return 0;
    if (line_width <= 0.f)
        line_width = m_perimeter_width;
    const float spacing = extrusion_spacing_for(layer_height, line_width);
    if (spacing <= float(EPSILON))
        return 0;
    float brim_w = m_wipe_tower_brim_width;
    if (brim_w < 0.f)
        brim_w = WipeTower::get_auto_brim_by_height(m_wipe_tower_height);
    const int loops_num = int((brim_w + spacing / 2.f) / spacing);
    return std::max(0, loops_num);
}

float WipeTower2::calc_tower_feedrate_bambu(size_t tool, float flow, bool first_layer, bool is_wall) const
{
    const float base_speed = (is_wall ? m_perimeter_speed : m_infill_speed) * 60.f;
    float feedrate = first_layer
        ? m_first_layer_speed * 60.f
        : ((!m_semm && m_wipe_tower_max_purge_speed <= WT_EPSILON)
               ? base_speed
               : std::min(m_wipe_tower_max_purge_speed * 60.f, base_speed));
    if (flow > WT_EPSILON && tool < m_filpar.size())
        feedrate = std::min(feedrate, 60.f * m_filpar[tool].max_e_speed / flow);
    if (feedrate <= WT_EPSILON)
        feedrate = 2400.f;
    return feedrate;
}

std::pair<float, float> WipeTower2::block_front_back_offsets() const
{
    const float offset = outer_wall_half_width();
    return { offset, offset };
}

bool WipeTower2::is_dissimilar_material_tc(size_t old_tool, size_t new_tool) const
{
    if (old_tool == new_tool)
        return false;
    if (get_filament_category(int(old_tool)) != get_filament_category(int(new_tool)))
        return true;
    // Fallback: if filament_adhesiveness_category was not configured (all 0), compare material names case-insensitively.
    if (old_tool < m_filpar.size() && new_tool < m_filpar.size() &&
        !m_filpar[old_tool].material.empty() && !m_filpar[new_tool].material.empty() &&
        !boost::iequals(m_filpar[old_tool].material, m_filpar[new_tool].material))
        return true;
    return false;
}

float WipeTower2::outside_entry_pre_dist(size_t tool) const
{
    if (tool >= m_filpar.size())
        return 0.f;
    const float cfg_dist = m_filpar[tool].tower_interface_pre_extrusion_dist;
    if (m_semm)
        return (cfg_dist > WT_EPSILON) ? cfg_dist : 5.0f;
    // A multi-head printer has no waste bin under the entry point, and the star/rib wall already leaves a
    // ~3-4 mm cavity behind its corner guards, so the external run-up only has to reach that cavity. Cap
    // it at 2.5-3.5 mm: every extra millimetre is unsupported bead that can droop onto the wall.
    if (cfg_dist > WT_EPSILON)
        return std::clamp(cfg_dist, 2.5f, 3.5f);
    return 3.0f;
}

bool WipeTower2::should_use_outside_entry(size_t old_tool, size_t new_tool,
                                          bool solid_tc, bool first_layer) const
{
    if (first_layer)
        return false;
    if (!m_enable_tower_interface_features && !m_use_gap_wall)
        return false;
    if (is_dissimilar_material_tc(old_tool, new_tool))
        return true;
    return solid_tc && m_enable_tower_interface_features;
}

Vec2f WipeTower2::offset_pos_outside_tower(const Vec2f &pos, float pre_dist) const
{
    if (pre_dist <= WT_EPSILON)
        return pos;

    const bool  is_left = pos.x() < 0.5f * m_wipe_tower_width;
    const float dir_x   = is_left ? -1.f : 1.f;
    const Vec2f target(pos.x() + dir_x * pre_dist, pos.y());
    if (m_bed_polygon.points.size() < 3)
        return target;

    auto tower_to_bed = [this](const Vec2f &pt) -> Vec2d {
        Vec2f local = pt;
        local.x() -= 0.5f * m_wipe_tower_width;
        local.y() += m_y_shift - 0.5f * m_wipe_tower_depth;
        const double int_rad = double(m_internal_rotation) * (M_PI / 180.0);
        const double ic      = std::cos(int_rad);
        const double is      = std::sin(int_rad);
        const Vec2d  rotated_local(double(local.x()) * ic - double(local.y()) * is + 0.5 * double(m_wipe_tower_width),
                                   double(local.x()) * is + double(local.y()) * ic + 0.5 * double(m_wipe_tower_depth));
        const double ext_rad = double(m_wipe_tower_rotation_angle) * (M_PI / 180.0);
        const double ec      = std::cos(ext_rad);
        const double es      = std::sin(ext_rad);
        return Vec2d(rotated_local.x() * ec - rotated_local.y() * es + double(m_wipe_tower_pos.x()),
                     rotated_local.x() * es + rotated_local.y() * ec + double(m_wipe_tower_pos.y()));
    };

    const Vec2d  s       = tower_to_bed(pos);
    const Vec2d  e       = tower_to_bed(target);
    const Vec2d  d       = e - s;
    const double seg_len = d.norm();
    if (seg_len <= 1e-6)
        return pos;

    const Vec2d probe = s + std::min(1.0, 1e-3 / seg_len) * d;
    if (!m_bed_polygon.contains(Point::new_scale(probe)))
        return pos;

    double       t_min = std::numeric_limits<double>::infinity();
    const size_t n     = m_bed_polygon.points.size();
    for (size_t i = 0; i < n; ++i) {
        const Vec2d  a     = unscale(m_bed_polygon.points[i]);
        const Vec2d  b     = unscale(m_bed_polygon.points[(i + 1) % n]);
        const Vec2d  ab    = b - a;
        const double denom = cross2(d, ab);
        if (std::abs(denom) <= 1e-12)
            continue;
        const double t = cross2(a - s, ab) / denom;
        const double u = cross2(a - s, d) / denom;
        if (t > 1e-6 && t <= 1.0 + 1e-9 && u >= -1e-9 && u <= 1.0 + 1e-9)
            t_min = std::min(t_min, std::min(1.0, t));
    }

    if (t_min <= 1.0) {
        const double t_safe = std::max(0.0, t_min - 1e-4 / seg_len);
        return Vec2f(pos.x() + dir_x * float(t_safe) * pre_dist, pos.y());
    }
    if (m_bed_polygon.contains(Point::new_scale(e)))
        return target;
    return pos;
}

bool WipeTower2::compute_solid_block_grid(const WipeTowerBlock &block, int layer_id, int filament_id,
                                          float cur_depth, float planned_depth, float &out_extrusion_height,
                                          float &out_y_first, float &out_spacing, int &out_n,
                                          bool tight_interface_spacing) const
{
    const float fill_width = tool_line_width(size_t(filament_id));
    const float slab_height = (layer_id >= 0 && layer_id < int(block.layer_heights.size()) && block.layer_heights[layer_id] > WT_EPSILON)
        ? block.layer_heights[layer_id]
        : (layer_id >= 0 && layer_id < int(m_plan.size()) ? layer_slab_height(layer_id, m_plan[layer_id].height) : m_layer_height);
    float       extrusion_height = slab_height;
    const float e_flow           = extrusion_flow_for(size_t(filament_id), slab_height, fill_width);
    const float e_flow_02        = extrusion_flow_for(size_t(filament_id), 0.2f, fill_width);
    if (!m_merged_slabs_active && layer_id > 1 &&
        layer_id - 1 < int(block.layers_type.size()) &&
        block.layers_type[layer_id - 1] == WipeTowerLayerType::Normal && e_flow < e_flow_02) {
        extrusion_height = 0.2f;
    }

    const float avail_h = planned_depth - cur_depth;
    if (avail_h < fill_width - WT_EPSILON)
        return false;

    const float path_y0   = cur_depth + 0.5f * fill_width;
    const float path_y1   = planned_depth - 0.5f * fill_width;
    const float path_h    = std::max(0.f, path_y1 - path_y0);
    const float max_spacing = tight_interface_spacing ? fill_width : 1.15f * fill_width;
    const float base_step   = tight_interface_spacing
        ? std::max(0.5f * fill_width, extrusion_spacing_for(extrusion_height, fill_width))
        : max_spacing;
    int         n         = 1;
    float       spacing   = 0.f;
    float       y_first   = 0.5f * (path_y0 + path_y1);
    if (path_h >= 0.85f * base_step) {
        n       = std::max(2, int(std::floor(path_h / base_step + 0.15f)) + 1);
        spacing = std::min(max_spacing, path_h / float(n - 1));
        const float grid_depth = spacing * float(n - 1);
        y_first                = path_y0 + 0.5f * (path_h - grid_depth);
    }

    out_extrusion_height = extrusion_height;
    out_y_first          = y_first;
    out_spacing          = spacing;
    out_n                = n;
    return true;
}

void WipeTower2::build_wall_layer_mapping()
{
    const int layer_count = int(m_plan.size());
    m_wall_layer_step.assign(layer_count, -1);
    m_layer_to_wall_layer.assign(layer_count, -1);
    m_layer_printed_step.assign(layer_count, -1);

    std::vector<int> wall_layers;
    int              printed_step = 0;
    int              wall_step    = 0;
    for (int layer_id = 0; layer_id < layer_count; ++layer_id) {
        if (layer_is_skipped(layer_id))
            continue;
        m_layer_printed_step[layer_id] = printed_step++;
        if (size_t(layer_id) < m_wall_reserved.size() && m_wall_reserved[layer_id])
            continue;
        m_wall_layer_step[layer_id] = wall_step++;
        wall_layers.push_back(layer_id);
    }
    if (wall_layers.empty())
        return;

    // Map every plan layer to the unique wall-printing layer whose slab covers its top Z. Several grid
    // layers are swallowed by one merged wall slab, so the phase has to come from that wall layer, not
    // from the fine grid index.
    for (int layer_id = 0; layer_id < layer_count; ++layer_id) {
        const float z_top  = m_plan[layer_id].z;
        int         best   = -1;
        float       best_d = std::numeric_limits<float>::max();
        for (int w_lid : wall_layers) {
            const float w_top = m_plan[w_lid].z;
            const float w_h   = (size_t(w_lid) < m_wall_slab_height.size() && m_wall_slab_height[w_lid] > WT_EPSILON)
                ? m_wall_slab_height[w_lid]
                : layer_slab_height(w_lid, m_plan[w_lid].height);
            if (w_top - w_h < z_top - WT_EPSILON && z_top <= w_top + WT_EPSILON) {
                best = w_lid;
                break;
            }
            const float dz = std::abs(w_top - z_top);
            if (dz < best_d) {
                best_d = dz;
                best   = w_lid;
            }
        }
        m_layer_to_wall_layer[layer_id] = best;
    }
}

WipeTower2::WallEntryDir WipeTower2::get_wall_entry_dir(int layer_id) const
{
    int step = (layer_id >= 0 && layer_id < int(m_layer_printed_step.size())) ? m_layer_printed_step[layer_id] : -1;
    if (m_merged_slabs_active && layer_id >= 0 && layer_id < int(m_layer_to_wall_layer.size())) {
        const int w_lid = m_layer_to_wall_layer[layer_id];
        if (w_lid >= 0 && w_lid < int(m_wall_layer_step.size()) && m_wall_layer_step[w_lid] >= 0)
            step = m_wall_layer_step[w_lid];
    }
    if (step < 0)
        step = std::max(0, layer_id);

    // One open side per wall layer and alternating sides between adjacent layers, so every opened gap is
    // bridged by a complete wall on the layer above/below instead of leaving a floating cantilever.
    WallEntryDir dir;
    switch (step % 4) {
    case 0:  dir.is_left = true;  dir.from_top = false; break;
    case 1:  dir.is_left = false; dir.from_top = true;  break;
    case 2:  dir.is_left = true;  dir.from_top = true;  break;
    default: dir.is_left = false; dir.from_top = false; break;
    }
    return dir;
}

bool WipeTower2::has_active_wall_gap(int layer_id, float y, bool is_left) const
{
    if (layer_id < 0)
        return false;
    int w_lid = layer_id;
    if (m_merged_slabs_active && layer_id < int(m_layer_to_wall_layer.size()) && m_layer_to_wall_layer[layer_id] >= 0)
        w_lid = m_layer_to_wall_layer[layer_id];
    if (w_lid < 0 || w_lid >= int(m_wall_skip_points.size()))
        return false;
    for (const WallSkipPoint &point : m_wall_skip_points[w_lid]) {
        if (point.half_gap <= WT_EPSILON)
            continue;
        if ((std::abs(point.pos.x()) < 0.5f * m_wipe_tower_width) != is_left)
            continue;
        if (std::abs(point.pos.y() - y) <= point.half_gap + WT_EPSILON)
            return true;
    }
    return false;
}

void WipeTower2::build_toolchange_wall_timing(int wall_filament)
{
    m_tc_after_wall.assign(m_plan.size(), {});
    int cur_tool = int(m_current_tool);
    for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
        const WipeTowerInfo &layer = m_plan[layer_id];
        if (layer_is_skipped(layer_id) || layer.depth < m_perimeter_width - WT_EPSILON) {
            // generate_bambu() carries the loaded filament of printing-less layers forward.
            if (!layer.tool_changes.empty())
                cur_tool = int(layer.tool_changes.back().new_tool);
            else if (!layer.local_z_tool_changes.empty())
                cur_tool = int(layer.local_z_tool_changes.back().new_tool);
            continue;
        }

        std::vector<uint8_t> flags;
        flags.reserve(layer.local_z_tool_changes.size() + layer.tool_changes.size());

        // Same wall tool selection as generate_bambu().
        const bool wall_reserved = size_t(layer_id) < m_wall_reserved.size() && m_wall_reserved[layer_id] != 0;
        int        wall_idx      = -1;
        bool       wall_emitted  = false;
        if (!wall_reserved) {
            wall_idx = get_wall_filament_for_layer(layer, layer_id, wall_filament);
            if (wall_idx == -1) {
                const bool need_solid =
                    std::any_of(m_wipe_tower_blocks.begin(), m_wipe_tower_blocks.end(),
                                [&](const WipeTowerBlock &b) { return b.layers_type[layer_id] != WipeTowerLayerType::Normal; });
                if (need_solid)
                    wall_idx = cur_tool;
                else
                    wall_emitted = true; // finish_layer (including the wall) runs before this layer's toolchanges.
            }
        }

        // Mirrors the finish_layer_bambu() mounting order of generate_bambu(): a wall printed on the first
        // toolchange's old tool comes before it, a wall mounted on a switching toolchange comes after it.
        for (size_t j = 0; j < layer.local_z_tool_changes.size(); ++j) {
            const WipeTowerInfo::ToolChange &tc = layer.local_z_tool_changes[j];
            if (!wall_reserved && j == 0 && int(tc.old_tool) == wall_idx)
                wall_emitted = true;
            flags.push_back(wall_emitted ? 1 : 0);
            if (!wall_reserved && !(j == 0 && int(tc.old_tool) == wall_idx) && int(tc.new_tool) == wall_idx)
                wall_emitted = true;
        }
        for (size_t i = 0; i < layer.tool_changes.size(); ++i) {
            const WipeTowerInfo::ToolChange &tc = layer.tool_changes[i];
            if (!wall_reserved && i == 0 && int(tc.old_tool) == wall_idx)
                wall_emitted = true;
            flags.push_back(wall_emitted ? 1 : 0);
            if (!wall_reserved && !(i == 0 && int(tc.old_tool) == wall_idx) && int(tc.new_tool) == wall_idx)
                wall_emitted = true;
        }

        for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes,
                          [&cur_tool](const WipeTowerInfo::ToolChange &tc) { cur_tool = int(tc.new_tool); });
        m_tc_after_wall[layer_id] = std::move(flags);
    }
}

bool WipeTower2::can_use_gap_edge_entry(int layer_id, size_t tc_seq, float y, bool is_left) const
{
    if (!m_merged_slabs_active)
        return has_active_wall_gap(layer_id, y, is_left);
    if (layer_id < 0 || layer_id >= int(m_plan.size()))
        return false;
    if (layer_is_skipped(layer_id))
        return true;
    // The wall of this layer is merged into an upper layer: there is no wall entity at this Z, the top of
    // the previous slab is strictly below it.
    if (size_t(layer_id) < m_wall_reserved.size() && m_wall_reserved[layer_id] != 0)
        return true;
    // The wall has not been printed yet when this toolchange runs.
    if (!tc_after_wall(layer_id, tc_seq))
        return true;
    // The wall is already there: only cross it where a gap was really carved.
    if (layer_id >= int(m_wall_skip_points.size()))
        return false;
    for (const WallSkipPoint &point : m_wall_skip_points[layer_id]) {
        if ((std::abs(point.pos.x()) < 0.5f * m_wipe_tower_width) != is_left)
            continue;
        if (std::abs(point.pos.y() - y) <= 2.5f * plan_width() + WT_EPSILON)
            return true;
    }
    return false;
}

void WipeTower2::get_all_wall_skip_points(int wall_filament)
{
    m_wall_skip_points.assign(m_plan.size(), {});
    if (m_plan.empty())
        return;

    build_toolchange_wall_timing(wall_filament);

    const size_t saved_cur_layer_id = m_cur_layer_id;
    const float  saved_y_shift      = m_y_shift;
    const int    first_printed_lid  = first_printed_layer_idx();

    // The gap only has to clear the nozzle that crosses the wall, never the (possibly much wider) nozzle
    // that prints the wall itself.
    //
    // The half gap is a wall *arc length*, not a Y clearance: on the ~45 deg wtwRib slopes a 3.2 mm arc
    // collapses to ~2.17 mm of vertical opening, which a 0.8 mm nozzle scrapes on both sides. Scaling the
    // gap with the nozzle diameter (not only with the line width) keeps the Y channel proportional to the
    // nozzle that actually crosses the wall: 0.4 mm nozzles stay at the old 1.2 mm half width, 0.8 mm
    // nozzles get 2.0 mm (>= 4.0 mm vertical channel once remove_points_from_polygon() compensates the
    // slope).
    auto skip_half_gap = [&](size_t tool, bool contact_portal) {
        const float line_width = tool_line_width(tool);
        const float nozzle_d   = tool_nozzle_diameter(tool);
        if (contact_portal)
            return std::clamp(std::max(1.5f * line_width, 2.5f * nozzle_d), 1.2f, 2.8f);
        return std::clamp(std::max(1.25f * line_width, 1.8f * nozzle_d), 0.8f, 2.0f);
    };

    auto push_unique_skip = [&](int w_lid, const Vec2f &pt, float half_gap, bool contact_portal) {
        if (w_lid < 0 || w_lid >= int(m_wall_skip_points.size()) || half_gap <= WT_EPSILON)
            return;
        auto &vec = m_wall_skip_points[w_lid];
        for (WallSkipPoint &q : vec) {
            if ((q.pos - pt).squaredNorm() < 0.05f * 0.05f) {
                q.half_gap       = std::max(q.half_gap, half_gap);
                q.contact_portal = q.contact_portal || contact_portal;
                return;
            }
        }
        vec.push_back(WallSkipPoint{pt, half_gap, contact_portal});
    };

    auto wall_slab_height = [&](int w_lid) {
        return (size_t(w_lid) < m_wall_slab_height.size() && m_wall_slab_height[w_lid] > WT_EPSILON)
            ? m_wall_slab_height[w_lid]
            : layer_slab_height(w_lid, m_plan[w_lid].height);
    };
    auto y_shift_for_layer = [&](int lid) {
        if (lid < 0 || lid >= int(m_plan.size()))
            return 0.f;
        const float layer_total_depth = m_plan[lid].depth + 2.f * outer_wall_half_width();
        if (m_wipe_tower_blocks.size() == 1 && m_wall_type != (int)wtwRib && !m_merged_slabs_active &&
            layer_total_depth < m_wipe_tower_depth - WT_EPSILON)
            return 0.5f * (m_wipe_tower_depth - layer_total_depth);
        return 0.f;
    };

    auto add_wall_skip_point = [&](int layer_id, const Vec2f &pt, float slab_h, bool is_contact_portal, size_t tool,
                                   bool after_wall, int portal_layers) {
        const int   depth_layers = std::max(1, portal_layers);
        const float half_gap     = skip_half_gap(tool, is_contact_portal);
        if (is_contact_portal) {
            // An outside-in entry has to pass through *every* outer-wall layer that the incoming extrusion
            // covers, not just the layer that triggers the tool change. Open every wall layer overlapping the
            // real Z span the nozzle deposits into: a 0.8 mm nozzle printing a 0.4 mm slab at Z=0.8 must cut
            // both the Z=0.6 and the Z=0.8 wall, otherwise the coarse bead runs into the closed Z=0.6 wall.
            // In merged mode y_shift_for_layer() is always 0, so the shift below is a no-op there and still
            // preserves the per-layer Y offset of the non-merged layout.
            const float src_y_shift  = y_shift_for_layer(layer_id);
            const float z_top        = m_plan[layer_id].z;
            const float base_h       = (m_tower_grid_layer_height > WT_EPSILON) ? m_tower_grid_layer_height
                                                                                : std::max(0.05f, m_plan[layer_id].height);
            const float portal_h     = std::max(float(depth_layers) * base_h, slab_h);
            const float portal_z_bot = std::max(float(tower_bed_z()), z_top - portal_h);
            for (int w_lid = 0; w_lid < int(m_plan.size()); ++w_lid) {
                if (layer_is_skipped(w_lid) || (size_t(w_lid) < m_wall_reserved.size() && m_wall_reserved[w_lid]))
                    continue;
                if (!m_merged_slabs_active && w_lid == first_printed_lid)
                    continue;
                const float w_top = m_plan[w_lid].z;
                const float w_bot = w_top - wall_slab_height(w_lid);
                // Never punch the bed-contact wall layer, it grounds the tower footprint.
                if (std::abs(double(w_bot) - tower_bed_z()) <= double(WT_EPSILON))
                    continue;
                if (w_top > portal_z_bot + WT_EPSILON && w_bot < z_top - WT_EPSILON) {
                    const Vec2f shifted_pt(pt.x(), pt.y() + src_y_shift - y_shift_for_layer(w_lid));
                    push_unique_skip(w_lid, shifted_pt, half_gap, true);
                }
            }
            return;
        }
        if (!m_merged_slabs_active) {
            if (layer_id != first_printed_lid && !layer_is_skipped(layer_id) &&
                !(size_t(layer_id) < m_wall_reserved.size() && m_wall_reserved[layer_id]))
                push_unique_skip(layer_id, pt, half_gap, false);
        } else {
            // A merged-away wall layer prints no wall, and a wall that is only printed after this
            // toolchange cannot block it either: neither case needs a gap.
            if (size_t(layer_id) < m_wall_reserved.size() && m_wall_reserved[layer_id])
                return;
            if (!after_wall)
                return;
            if (layer_id == first_printed_lid || layer_is_skipped(layer_id))
                return;
            // Never punch the bed-contact wall layer.
            if (std::abs(double(m_plan[layer_id].z - wall_slab_height(layer_id)) - tower_bed_z()) <= double(WT_EPSILON))
                return;
            // A wall layer keeps one closed side: never open the side that is not this layer's entry side.
            const bool point_is_left = std::abs(pt.x()) < 0.5f * m_wipe_tower_width;
            if (get_wall_entry_dir(layer_id).is_left != point_is_left)
                return;
            push_unique_skip(layer_id, pt, half_gap, false);
        }
    };

    int cur_tool = int(m_current_tool);
    for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
        const WipeTowerInfo &layer = m_plan[layer_id];
        if (layer_is_skipped(layer_id) || layer.depth < m_perimeter_width - WT_EPSILON) {
            // generate_bambu() carries the loaded filament of printing-less layers forward.
            if (!layer.tool_changes.empty())
                cur_tool = int(layer.tool_changes.back().new_tool);
            else if (!layer.local_z_tool_changes.empty())
                cur_tool = int(layer.local_z_tool_changes.back().new_tool);
            continue;
        }

        m_cur_layer_id = size_t(layer_id);
        m_y_shift      = y_shift_for_layer(layer_id);
        const float layer_fallback_h = (layer_id == first_printed_lid)
            ? std::max(layer_slab_height(layer_id, layer.height), layer.z - float(tower_bed_z()))
            : layer_slab_height(layer_id, layer.height);

        std::unordered_map<int, float> cur_block_depth;
        for (const WipeTowerBlock &blk : m_wipe_tower_blocks)
            cur_block_depth[blk.block_key] = blk.start_depth;

        size_t tc_seq = 0;
        for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            const size_t seq = tc_seq++;
            cur_tool         = int(tc.new_tool);
            WipeTowerBlock *block = get_block_by_category(get_block_key(int(tc.new_tool), layer_id), false);
            if (!block)
                return;
            WipeTowerBlock *old_block  = get_block_by_category(get_block_key(int(tc.old_tool), layer_id), false);
            const bool      do_ramming = (tc.ramming_depth > WT_EPSILON) && tool_has_ramming(tc.old_tool) && (old_block != nullptr);

            const float new_tool_width = tool_line_width(tc.new_tool);
            const float slab_height    = slab_height_for(int(tc.new_tool), layer_id, layer_fallback_h);
            const bool  first_layer    = is_first_layer_for_slab(slab_height);
            const bool  solid_tc       = m_enable_tower_interface_features &&
                                         block->layers_type[layer_id] == WipeTowerLayerType::Contact;

            float wipe_volume = tc.wipe_volume;
            if (solid_tc && m_enable_tower_interface_features && !first_layer && tc.new_tool < m_filpar.size()) {
                const float extra_purge_length = m_filpar[tc.new_tool].tower_interface_purge_length;
                if (extra_purge_length > 0.f)
                    wipe_volume += extra_purge_length * m_filpar[tc.new_tool].filament_area;
            }
            const float wipe_len_new = volume_to_length(wipe_volume, new_tool_width, slab_height);
            const float wipe_box_y0  = cur_block_depth[block->block_key] + ((do_ramming && old_block == block) ? tc.ramming_depth : 0.f);
            const float wipe_eff_w   = bambu_wipe_eff_width(tc.new_tool, first_layer);
            const float wipe_wall_w  = outer_wall_width_for_z_span(layer.z - slab_height, layer.z);
            const float wipe_inset_x = inner_box_x_inset(wipe_eff_w, wipe_wall_w);
            const float wiping_depth = tc.required_depth - tc.ramming_depth;
            const float wipe_box_h   = std::max(wipe_eff_w, wiping_depth);
            WipeTower::box_coordinates cleaning_box(Vec2f(wipe_inset_x, wipe_box_y0),
                                                    std::max(1.f, m_wipe_tower_width - 2.f * wipe_inset_x),
                                                    wipe_box_h);

            m_cur_tc_seq                    = seq;
            const bool           want_outside = should_use_outside_entry(tc.old_tool, tc.new_tool, solid_tc, first_layer);
            const BambuWipeEntry entry        = resolve_bambu_wipe_entry(tc.new_tool, slab_height, cleaning_box, wipe_len_new, solid_tc, tc.old_tool);
            const bool           outside_entry = entry.use_outside_entry && entry.is_outside_tower;
            const Vec2f          res(entry.is_left ? 0.f : m_wipe_tower_width, entry.entry_y);
            const bool           semm_line_iron_gap = !want_outside && m_semm && m_use_gap_wall && m_line_ironing && !solid_tc;
            if (!first_layer && (outside_entry || semm_line_iron_gap)) {
                const int portal_layers = (solid_tc && m_enable_tower_interface_features) ? 4 : 1;
                add_wall_skip_point(layer_id, res, slab_height, outside_entry, tc.new_tool,
                                    tc_after_wall(layer_id, seq), portal_layers);
            }

            if (do_ramming)
                cur_block_depth[old_block->block_key] += tc.ramming_depth;
            cur_block_depth[block->block_key] += wipe_box_h;
        });

        if (!m_planned_block_fills.empty() && layer_id < int(m_planned_block_fills.size())) {
            for (const WipeTowerBlock &block : m_wipe_tower_blocks) {
                if (layer_id < int(block.layer_reserved.size()) && block.layer_reserved[layer_id])
                    continue;
                const auto it_pf = m_planned_block_fills[layer_id].find(block.block_key);
                if (it_pf == m_planned_block_fills[layer_id].end() || !it_pf->second.active || !it_pf->second.use_outside_entry)
                    continue;
                const PlannedBlockFill &pfill         = it_pf->second;
                const int               fil_id        = pfill.filament_id >= 0 ? pfill.filament_id : cur_tool;
                const float             cur_d         = cur_block_depth[block.block_key];
                const float             planned_depth = block.start_depth + band_fill_depth(block, layer_id);
                const float             slab_h        = (layer_id < int(block.layer_heights.size()) && block.layer_heights[layer_id] > WT_EPSILON)
                                                            ? block.layer_heights[layer_id]
                                                            : layer_fallback_h;
                if (is_first_layer_for_slab(slab_h))
                    continue;
                float ext_h = 0.f, y_first = 0.f, spacing = 0.f;
                int   n = 1;
                const WipeTowerLayerType ltype = (layer_id >= 0 && layer_id < int(block.layers_type.size()))
                    ? block.layers_type[layer_id] : WipeTowerLayerType::Normal;
                const bool tight_spacing = m_enable_tower_interface_features &&
                    (ltype == WipeTowerLayerType::Contact || ltype == WipeTowerLayerType::Contact_UP);
                if (!compute_solid_block_grid(block, layer_id, fil_id, cur_d, planned_depth, ext_h, y_first, spacing, n, tight_spacing))
                    continue;
                const float          grid_depth  = spacing * float(n - 1);
                const float          outer_w     = outer_wall_width_for_z_span(layer.z - ext_h, layer.z);
                const float          fill_inset  = inner_box_x_inset(tool_line_width(size_t(std::max(0, fil_id))), outer_w);
                const BambuWipeEntry solid_entry = resolve_bambu_solid_block_entry(
                    size_t(std::max(0, fil_id)), fill_inset, std::max(fill_inset, m_wipe_tower_width - fill_inset),
                    y_first, y_first + grid_depth, true);
                if (solid_entry.is_outside_tower) {
                    const Vec2f res(solid_entry.is_left ? 0.f : m_wipe_tower_width, solid_entry.entry_y);
                    add_wall_skip_point(layer_id, res, ext_h, true, size_t(std::max(0, fil_id)), true, pfill.portal_layers);
                }
            }
        } else if (m_enable_tower_interface_features) {
            int wall_idx = get_wall_filament_for_layer(layer, layer_id, wall_filament);
            if (wall_idx < 0)
                wall_idx = cur_tool;
            for (const WipeTowerBlock &block : m_wipe_tower_blocks) {
                if (layer_id < int(block.layer_reserved.size()) && block.layer_reserved[layer_id])
                    continue;
                const float cur_d         = cur_block_depth[block.block_key];
                const bool  is_full_block = std::abs(cur_d - block.start_depth) < EPSILON;
                if (!is_full_block || block.layers_type[layer_id] != WipeTowerLayerType::Contact)
                    continue;
                const float planned_depth = block.start_depth + band_fill_depth(block, layer_id);
                int         fil_id        = get_block_fill_filament(layer, layer_id, block, wall_idx);
                if (fil_id < 0)
                    fil_id = (wall_idx >= 0) ? wall_idx : 0;
                const float slab_h = block.layer_heights.empty() ? layer_fallback_h : block.layer_heights[layer_id];
                if (is_first_layer_for_slab(slab_h))
                    continue;
                float ext_h = 0.f, y_first = 0.f, spacing = 0.f;
                int   n = 1;
                if (!compute_solid_block_grid(block, layer_id, fil_id, cur_d, planned_depth, ext_h, y_first, spacing, n, true))
                    continue;
                const float          grid_depth  = spacing * float(n - 1);
                const float          outer_w     = outer_wall_width_for_z_span(layer.z - ext_h, layer.z);
                const float          fill_inset  = inner_box_x_inset(tool_line_width(size_t(std::max(0, fil_id))), outer_w);
                const BambuWipeEntry solid_entry = resolve_bambu_solid_block_entry(
                    size_t(std::max(0, fil_id)), fill_inset, std::max(fill_inset, m_wipe_tower_width - fill_inset),
                    y_first, y_first + grid_depth, true);
                if (solid_entry.is_outside_tower) {
                    const Vec2f res(solid_entry.is_left ? 0.f : m_wipe_tower_width, solid_entry.entry_y);
                    add_wall_skip_point(layer_id, res, ext_h, true, size_t(std::max(0, fil_id)), true, 4);
                }
            }
        }
    }

    // Safety cap: several tool changes projected into the same wall slab may merge their gaps into one
    // opening that eats half of a side. Keep a single gap when it fits on its own, otherwise close the
    // layer completely; a closed outer wall is always better than a wall with no bridging overlap.
    if (m_merged_slabs_active) {
        const float max_merged_gap = std::max(1.2f, std::min(4.5f, 0.40f * m_wipe_tower_depth));
        for (auto &points : m_wall_skip_points) {
            for (int side = 0; side < 2; ++side) {
                const bool          side_is_left = (side == 0);
                std::vector<size_t> order;
                for (size_t i = 0; i < points.size(); ++i) {
                    if (points[i].contact_portal)
                        continue;
                    if ((std::abs(points[i].pos.x()) < 0.5f * m_wipe_tower_width) == side_is_left)
                        order.push_back(i);
                }
                std::sort(order.begin(), order.end(), [&points](size_t lhs, size_t rhs) {
                    return points[lhs].pos.y() < points[rhs].pos.y();
                });
                size_t begin = 0;
                while (begin < order.size()) {
                    size_t end = begin;
                    while (end + 1 < order.size()) {
                        const WallSkipPoint &cur  = points[order[end]];
                        const WallSkipPoint &next = points[order[end + 1]];
                        if (next.pos.y() - cur.pos.y() > cur.half_gap + next.half_gap + WT_EPSILON)
                            break;
                        ++end;
                    }
                    const float merged_len = (points[order[end]].pos.y() + points[order[end]].half_gap) -
                                             (points[order[begin]].pos.y() - points[order[begin]].half_gap);
                    if (merged_len > max_merged_gap) {
                        const bool keep_first = 2.f * points[order[begin]].half_gap <= max_merged_gap;
                        for (size_t k = begin; k <= end; ++k) {
                            if (k == begin && keep_first)
                                continue;
                            points[order[k]].half_gap = 0.f;
                        }
                    }
                    begin = end + 1;
                }
            }
            points.erase(std::remove_if(points.begin(), points.end(), [](const WallSkipPoint &p) { return p.half_gap <= 0.f; }),
                         points.end());
        }
    }

    m_cur_layer_id = saved_cur_layer_id;
    m_y_shift      = saved_y_shift;
}

float WipeTower2::effective_wall_depth_for_layer(int layer_id) const
{
    if (m_wipe_tower_blocks.size() == 1 && m_wall_type != (int)wtwRib && !m_merged_slabs_active &&
        layer_id >= 0 && layer_id < int(m_plan.size())) {
        return std::max(2.f * outer_wall_half_width(), m_plan[layer_id].depth + 2.f * outer_wall_half_width());
    }
    return m_wipe_tower_depth;
}

Polygon WipeTower2::build_reference_outer_wall_polygon(float wipe_tower_depth) const
{
    const WipeTower::box_coordinates wt_box(Vec2f(0.f, 0.f), m_wipe_tower_width, wipe_tower_depth);
    const bool rib_wall = (m_wall_type == (int)wtwRib);
    Polygon wall_polygon = rib_wall ? generate_rib_polygon(wt_box) : generate_rectange_polygon(wt_box.ld, wt_box.ru);
    if (m_used_fillet) {
        if (!rib_wall && m_y_shift > EPSILON) {
            // Keep unfilleted when narrow single-block tower uses m_y_shift, matching generate_support_rib_wall().
        } else {
            wall_polygon           = rib_wall ? rounding_polygon(wall_polygon) : wall_polygon;
            Polygon wt_box_polygon = generate_rectange_polygon(wt_box.ld, wt_box.ru);
            Polygons united        = union_({wall_polygon, wt_box_polygon});
            if (!united.empty())
                wall_polygon = std::move(united.front());
            else if (wall_polygon.empty())
                wall_polygon = std::move(wt_box_polygon);
        }
    }
    return wall_polygon;
}

float WipeTower2::outer_wall_x_at_y(float y, bool is_left, float wipe_tower_depth) const
{
    const float fallback_x = is_left ? 0.f : m_wipe_tower_width;
    if (m_wall_type != (int)wtwRib)
        return fallback_x;

    const Polygon wall_poly = build_reference_outer_wall_polygon(wipe_tower_depth);
    const size_t  n         = wall_poly.points.size();
    if (n < 3)
        return fallback_x;

    const Vec2f origin(0.5f * m_wipe_tower_width, y);
    const Vec2f ray(is_left ? -1.f : 1.f, 0.f);
    bool        found  = false;
    float       best_x = fallback_x;
    for (size_t i = 0; i < n; ++i) {
        const Vec2f p1 = unscaled<float>(wall_poly.points[i]);
        const Vec2f p2 = unscaled<float>(wall_poly.points[(i + 1) % n]);
        const auto [hit, inter_pos] = ray_intersetion_line(origin, ray, p1, p2);
        if (!hit)
            continue;
        if (!found || (is_left ? (inter_pos.x() < best_x) : (inter_pos.x() > best_x))) {
            best_x = inter_pos.x();
            found  = true;
        }
    }
    return found ? best_x : fallback_x;
}

WipeTower2::BambuWipeEntry WipeTower2::resolve_bambu_wipe_entry(
    size_t tool, float slab_height, const WipeTower::box_coordinates &cleaning_box,
    float wipe_length, bool solid_toolchange, size_t old_tool) const
{
    const float xl             = cleaning_box.ld.x();
    const float xr             = cleaning_box.rd.x();
    const bool  first_lay      = is_first_layer_for_slab(slab_height);
    const float extra_space    = (m_cur_layer_id < m_plan.size()) ? m_plan[m_cur_layer_id].extra_spacing : 1.f;
    const float dy             = std::max(WT_EPSILON, wipe_y_spacing_bambu(tool, slab_height, first_lay, solid_toolchange, extra_space));
    const float eff_line_width = bambu_wipe_eff_width(tool, first_lay);
    float       y_min_c        = cleaning_box.ld.y() + 0.5f * eff_line_width;
    float       y_max_c        = cleaning_box.lu.y() - 0.5f * eff_line_width;
    if (y_min_c > y_max_c) {
        const float y_mid = 0.5f * (cleaning_box.ld.y() + cleaning_box.lu.y());
        y_min_c = y_mid;
        y_max_c = y_mid;
    }
    const float avail_c  = std::max(0.f, y_max_c - y_min_c);
    float       y_offset = 0.f;
    if (!solid_toolchange && xr > xl) {
        const int line_count = std::max(1, bambu_wipe_line_count(wipe_length, xr - xl));
        y_offset             = std::min(float(line_count - 1) * dy, avail_c);
    } else if (solid_toolchange) {
        const int line_count = std::max(1, int(std::floor(avail_c / dy + WT_EPSILON)) + 1);
        y_offset             = std::min(float(line_count - 1) * dy, avail_c);
    }

    const float        y_bottom     = y_min_c;
    const float        y_top        = std::min(y_max_c, y_bottom + y_offset);
    const WallEntryDir base_dir     = get_wall_entry_dir(int(m_cur_layer_id));
    const size_t       eff_old_tool = (old_tool == size_t(-1)) ? tool : old_tool;
    const float        pre_dist     = outside_entry_pre_dist(tool);
    const bool         want_outside = should_use_outside_entry(eff_old_tool, tool, solid_toolchange, first_lay) && pre_dist > WT_EPSILON;
    const float        tower_depth  = effective_wall_depth_for_layer(int(m_cur_layer_id));

    if (want_outside) {
        auto try_outside_side = [&](bool side_is_left, BambuWipeEntry &out) -> bool {
            const float rect_x = side_is_left ? 0.f : m_wipe_tower_width;
            bool        use_top = base_dir.from_top;
            float       wx      = outer_wall_x_at_y(use_top ? y_top : y_bottom, side_is_left, tower_depth);
            if (m_wall_type == (int)wtwRib && std::abs(y_top - y_bottom) > WT_EPSILON) {
                const float wx_b   = outer_wall_x_at_y(y_bottom, side_is_left, tower_depth);
                const float wx_t   = outer_wall_x_at_y(y_top, side_is_left, tower_depth);
                const float prot_b = std::abs(wx_b - rect_x);
                const float prot_t = std::abs(wx_t - rect_x);
                if (std::abs(prot_b - prot_t) > 0.05f) {
                    use_top = (prot_t < prot_b);
                    wx      = use_top ? wx_t : wx_b;
                } else {
                    const float mid_y  = 0.5f * tower_depth;
                    const float dist_b = std::abs(y_bottom - mid_y);
                    const float dist_t = std::abs(y_top - mid_y);
                    if (std::abs(dist_b - dist_t) > 0.05f) {
                        use_top = (dist_t < dist_b);
                        wx      = use_top ? wx_t : wx_b;
                    }
                }
            }
            const float chosen_y = use_top ? y_top : y_bottom;
            const Vec2f out_pt   = offset_pos_outside_tower(Vec2f(wx, chosen_y), pre_dist);
            const float actual_clearance = side_is_left ? (wx - out_pt.x()) : (out_pt.x() - wx);
            if (actual_clearance < 1.5f - WT_EPSILON)
                return false;

            out.start_pos         = out_pt;
            out.entry_y           = chosen_y;
            out.wall_x            = wx;
            out.is_left           = side_is_left;
            out.from_top          = use_top;
            out.use_outside_entry = true;
            out.is_outside_tower  = side_is_left ? (out_pt.x() < wx - WT_EPSILON) : (out_pt.x() > wx + WT_EPSILON);
            return true;
        };

        BambuWipeEntry entry;
        if (try_outside_side(base_dir.is_left, entry) || try_outside_side(!base_dir.is_left, entry))
            return entry;
    }

    const float chosen_y           = base_dir.from_top ? y_top : y_bottom;
    const bool  use_gap_edge_entry = !want_outside && m_semm && m_use_gap_wall && m_line_ironing && !first_lay && !solid_toolchange &&
                                     can_use_gap_edge_entry(int(m_cur_layer_id), m_cur_tc_seq, chosen_y, base_dir.is_left);
    const float x_left  = use_gap_edge_entry ? xl : std::clamp(xl + WT_BAMBU_WIPE_START_INSET, xl, xr);
    const float x_right = use_gap_edge_entry ? xr : std::clamp(xr - WT_BAMBU_WIPE_START_INSET, xl, xr);

    BambuWipeEntry inside;
    inside.start_pos         = Vec2f(base_dir.is_left ? x_left : x_right, chosen_y);
    inside.entry_y           = chosen_y;
    inside.wall_x            = outer_wall_x_at_y(chosen_y, base_dir.is_left, tower_depth);
    inside.is_left           = base_dir.is_left;
    inside.from_top          = base_dir.from_top;
    inside.use_outside_entry = false;
    inside.is_outside_tower  = false;
    return inside;
}

WipeTower2::BambuWipeEntry WipeTower2::resolve_bambu_solid_block_entry(
    size_t tool, float left_x, float right_x, float y_bot, float y_top, bool do_interface) const
{
    const WallEntryDir base_dir    = get_wall_entry_dir(int(m_cur_layer_id));
    const float        pre_dist    = outside_entry_pre_dist(tool);
    const float        tower_depth = effective_wall_depth_for_layer(int(m_cur_layer_id));

    if (do_interface && pre_dist > WT_EPSILON) {
        auto try_outside_side = [&](bool side_is_left, BambuWipeEntry &out) -> bool {
            const float rect_x  = side_is_left ? 0.f : m_wipe_tower_width;
            bool        use_top = base_dir.from_top;
            float       wx      = outer_wall_x_at_y(use_top ? y_top : y_bot, side_is_left, tower_depth);
            if (m_wall_type == (int)wtwRib && std::abs(y_top - y_bot) > WT_EPSILON) {
                const float wx_b   = outer_wall_x_at_y(y_bot, side_is_left, tower_depth);
                const float wx_t   = outer_wall_x_at_y(y_top, side_is_left, tower_depth);
                const float prot_b = std::abs(wx_b - rect_x);
                const float prot_t = std::abs(wx_t - rect_x);
                if (std::abs(prot_b - prot_t) > 0.05f) {
                    use_top = (prot_t < prot_b);
                    wx      = use_top ? wx_t : wx_b;
                } else {
                    const float mid_y  = 0.5f * tower_depth;
                    const float dist_b = std::abs(y_bot - mid_y);
                    const float dist_t = std::abs(y_top - mid_y);
                    if (std::abs(dist_b - dist_t) > 0.05f) {
                        use_top = (dist_t < dist_b);
                        wx      = use_top ? wx_t : wx_b;
                    }
                }
            }
            const float chosen_y         = use_top ? y_top : y_bot;
            const Vec2f out_pt           = offset_pos_outside_tower(Vec2f(wx, chosen_y), pre_dist);
            const float actual_clearance = side_is_left ? (wx - out_pt.x()) : (out_pt.x() - wx);
            if (actual_clearance < 1.5f - WT_EPSILON)
                return false;

            out.start_pos         = out_pt;
            out.entry_y           = chosen_y;
            out.wall_x            = wx;
            out.is_left           = side_is_left;
            out.from_top          = use_top;
            out.use_outside_entry = true;
            out.is_outside_tower  = side_is_left ? (out_pt.x() < wx - WT_EPSILON) : (out_pt.x() > wx + WT_EPSILON);
            return true;
        };

        BambuWipeEntry entry;
        if (try_outside_side(base_dir.is_left, entry) || try_outside_side(!base_dir.is_left, entry))
            return entry;
    }

    const float chosen_y = base_dir.from_top ? y_top : y_bot;
    BambuWipeEntry inside;
    inside.start_pos         = Vec2f(base_dir.is_left ? left_x : right_x, chosen_y);
    inside.entry_y           = chosen_y;
    inside.wall_x            = outer_wall_x_at_y(chosen_y, base_dir.is_left, tower_depth);
    inside.is_left           = base_dir.is_left;
    inside.from_top          = base_dir.from_top;
    inside.use_outside_entry = false;
    inside.is_outside_tower  = false;
    return inside;
}

Vec2f WipeTower2::get_next_pos_bambu(size_t tool, float slab_height, const WipeTower::box_coordinates &cleaning_box,
                                       float wipe_length, bool solid_toolchange, size_t old_tool) const
{
    return resolve_bambu_wipe_entry(tool, slab_height, cleaning_box, wipe_length, solid_toolchange, old_tool).start_pos;
}

void WipeTower2::toolchange_wipe_bambu(WipeTowerWriter2 &writer, const WipeTower::box_coordinates &cleaning_box,
                                       float wipe_length, bool solid_toolchange, bool interface_layer,
                                       float extra_extrusion_mm, const BambuWipeEntry *entry_ptr)
{
    const float tool_width  = tool_line_width(m_current_tool);
    const float slab_height = slab_height_for(int(m_current_tool), int(m_cur_layer_id), m_layer_height);
    const bool  first_layer = is_first_layer_for_slab(slab_height);
    const float line_width  = bambu_wipe_eff_width(m_current_tool, first_layer);
    const float eff_flow    = extrusion_flow_for(m_current_tool, slab_height, tool_width) * (first_layer ? m_first_layer_flow_ratio : 1.f);

    writer.set_line_width(line_width)
          .set_extrusion_flow(eff_flow)
          .change_analyzer_line_width(line_width)
          .append("; CP TOOLCHANGE WIPE\n");

    const float xl          = cleaning_box.ld.x();
    const float xr          = cleaning_box.rd.x();
    const float extra_space = (m_cur_layer_id < m_plan.size()) ? m_plan[m_cur_layer_id].extra_spacing : 1.f;
    const float dy          = wipe_y_spacing_bambu(m_current_tool, slab_height, first_layer, solid_toolchange, extra_space);
    float       x_to_wipe   = (solid_toolchange && interface_layer) ? std::numeric_limits<float>::max() : wipe_length;
    float       y_limit_bot = cleaning_box.ld.y() + 0.5f * line_width;
    float       y_limit_top = cleaning_box.lu.y() - 0.5f * line_width;
    if (y_limit_bot > y_limit_top) {
        const float y_mid = 0.5f * (cleaning_box.ld.y() + cleaning_box.lu.y());
        y_limit_bot = y_mid;
        y_limit_top = y_mid;
    }

    float target_speed = calc_tower_feedrate_bambu(m_current_tool, eff_flow, first_layer, false);
    if (solid_toolchange && interface_layer)
        target_speed = std::min(target_speed, 20.f * 60.f);
    float wipe_speed   = (m_semm ? 0.33f : 0.50f) * target_speed;

    const BambuWipeEntry entry = entry_ptr ? *entry_ptr :
        resolve_bambu_wipe_entry(m_current_tool, slab_height, cleaning_box, wipe_length, solid_toolchange);
    m_left_to_right                  = entry.is_left;
    const bool is_up                 = entry.from_top;
    const bool entering_from_outside = entry.is_left ? (writer.x() < entry.wall_x - WT_EPSILON)
                                                     : (writer.x() > entry.wall_x + WT_EPSILON);
    // Line ironing pulls the nozzle out through the wall: only allowed where nothing blocks the crossing.
    // Multi-head printers skip it entirely: the F600/F240 crawl back to the start costs far more than the
    // wipe of the first line saves, so the strip is extruded straight from the start position instead.
    const bool do_line_iron           = m_semm && m_use_gap_wall && m_line_ironing && !first_layer && !solid_toolchange &&
                                        can_use_gap_edge_entry(int(m_cur_layer_id), m_cur_tc_seq, writer.y(), entry.is_left) &&
                                        !entering_from_outside;
    const bool do_flat_iron = m_flat_ironing && (!interface_layer || !m_enable_tower_interface_features) && !solid_toolchange;
    const float iron_a      = (m_current_tool < m_filpar.size()) ? m_filpar[m_current_tool].tower_ironing_area : 0.f;
    const float retract_length = (m_current_tool < m_filpar.size() && m_filpar[m_current_tool].retract_length > WT_EPSILON)
        ? m_filpar[m_current_tool].retract_length : 0.4f;
    const float retract_speed = (m_current_tool < m_filpar.size() && m_filpar[m_current_tool].retract_speed > WT_EPSILON)
        ? m_filpar[m_current_tool].retract_speed * 60.f : 1800.f;

    for (int i = 0; true; ++i) {
        if (i != 0) {
            if (!m_semm) {
                // Bambu-style purge: build the pressure on the first line, then run every following line at
                // full tower feedrate (still bounded by calc_tower_feedrate_bambu / the flow limit).
                wipe_speed = target_speed;
            } else {
                if      (wipe_speed < 0.34f * target_speed) wipe_speed = 0.375f * target_speed;
                else if (wipe_speed < 0.377f * target_speed) wipe_speed = 0.458f * target_speed;
                else if (wipe_speed < 0.46f * target_speed) wipe_speed = 0.875f * target_speed;
                else wipe_speed = std::min(target_speed, wipe_speed + 50.f);
            }
        }

        // The first line starts inside the strip (or at the wall gap / outside tower); bill only the
        // distance actually extruded so the wipe length stays accurate.
        const float prev_x   = writer.x();
        const float entry_x  = m_left_to_right ? xl : xr;
        const float target_x = m_left_to_right ? xr : xl;
        if (i == 0 && entering_from_outside) {
            // Full 1.0x flow: starving the unsupported span (the old 0.78x) drew the bead into a thread that
            // never welded to the line below. Only a very thin end-of-print slab needs a floor, and then it
            // is half the nozzle bore (0.8 mm -> 0.251 mm^2) so the bead stays a bead instead of a hair.
            if (!m_semm) {
                const float nozzle_d     = tool_nozzle_diameter(m_current_tool);
                const float fil_area     = (m_current_tool < m_filpar.size() && m_filpar[m_current_tool].filament_area > WT_EPSILON)
                                               ? m_filpar[m_current_tool].filament_area
                                               : filament_area();
                const float min_air_area = 0.50f * float(M_PI * 0.25) * nozzle_d * nozzle_d;
                const float entry_flow   = std::max(eff_flow, (fil_area > WT_EPSILON) ? min_air_area / fil_area : 0.f);
                const float entry_speed  = std::min(target_speed, 18.f * 60.f);
                writer.extrude_explicit(entry_x, writer.y(), std::abs(entry_x - prev_x) * entry_flow, entry_speed, true, true);
            } else {
                // Slow entry (<= 20 mm/s) from outside through the outer-wall portal onto the tower edge.
                const float entry_speed = std::min(wipe_speed, 20.f * 60.f);
                writer.extrude(entry_x, writer.y(), entry_speed);
            }
            // Inside the tower keep the normal 100% eff_flow and wipe speed: no over-extrusion on the strip.
            const float inside_start_x = writer.x();
            writer.extrude(target_x, writer.y(), wipe_speed);
            x_to_wipe -= std::abs(writer.x() - inside_start_x);
        } else if (i == 0 && do_line_iron) {
            const float sign           = m_left_to_right ? 1.f : -1.f;
            const float ironing_length = std::min(3.f, std::abs(target_x - prev_x));
            if (ironing_length > WT_EPSILON) {
                const float iron_end_x = prev_x + sign * ironing_length;
                writer.extrude(iron_end_x, writer.y(), wipe_speed);
                writer.retract(retract_length, retract_speed);
                const Vec2f back_pt = offset_pos_outside_tower(Vec2f(prev_x, writer.y()), 0.5f * ironing_length);
                writer.travel(back_pt.x(), writer.y(), 600.f);
                if (do_flat_iron && iron_a > 0.f) {
                    writer.travel(prev_x, writer.y(), 240.f);
                    writer.spiral_flat_ironing(writer.pos(), iron_a, tool_width, flat_iron_speed);
                    writer.travel(iron_end_x, writer.y(), wipe_speed);
                } else {
                    writer.travel(iron_end_x, writer.y(), 240.f);
                }
                writer.retract(-retract_length, retract_speed);
            }
            writer.extrude(target_x, writer.y(), wipe_speed);
            x_to_wipe -= std::abs(writer.x() - prev_x);
        } else {
            writer.extrude(target_x, writer.y(), wipe_speed);
            x_to_wipe -= std::abs(writer.x() - prev_x);
        }

        if (i == 0 && extra_extrusion_mm > 0.f) {
            const Vec2f end  = writer.pos();
            const float dir  = m_left_to_right ? -1.f : 1.f;
            const float back = std::min(5.0f, std::abs(end.x() - (m_left_to_right ? xl : xr)));
            if (back > 0.1f) {
                writer.travel(end + Vec2f(dir * back, 0.f), 30000.f);
                writer.extrude_explicit(end.x(), end.y(), extra_extrusion_mm, wipe_speed, false, true);
            }
        }

        if (!is_up && (writer.y() + dy > y_limit_top + WT_EPSILON))
            break;
        if (is_up && (writer.y() - dy < y_limit_bot - WT_EPSILON))
            break;

        if (x_to_wipe < WT_EPSILON || (!solid_toolchange && !do_line_iron && !entering_from_outside && x_to_wipe <= WT_BAMBU_WIPE_START_INSET))
            break;

        writer.extrude(writer.x(), writer.y() + (is_up ? -dy : dy), wipe_speed);
        m_left_to_right = !m_left_to_right;
    }

    const float wy = std::clamp(writer.y(), y_limit_bot, y_limit_top);
    writer.add_wipe_point(writer.x(), writer.y())
          .add_wipe_point(!m_left_to_right ? xr : xl, wy);

    if (m_layer_info != m_plan.end() && m_current_tool != m_layer_info->last_new_tool())
        m_left_to_right = !m_left_to_right;

    writer.set_line_width(tool_width)
          .set_extrusion_flow(m_extrusion_flow)
          .change_analyzer_line_width(tool_width);
}

WipeTower::ToolChangeResult WipeTower2::tool_change_bambu(size_t new_tool, bool solid_tc, bool /*solid_ram*/,
                                                          const WipeTowerInfo::ToolChange *tc_ptr)
{
    const size_t old_tool = m_current_tool;
    if (new_tool == size_t(-1) || new_tool == size_t((unsigned int)(-1))) {
        // Final purge / unload over the tower at the end of the print is only needed for SEMM (MMU).
        // Multi-extruder printers unload via machine_end_gcode; filament_multitool_ramming only applies
        // during in-print toolchanges, never as a floating post-print strip above the finished tower.
        if (!m_semm) {
            WipeTower::ToolChangeResult res;
            res.priming               = false;
            res.initial_tool          = int(old_tool);
            res.new_tool              = int(old_tool);
            res.print_z               = m_z_pos;
            res.layer_height          = m_layer_height;
            res.elapsed_time          = 0.f;
            res.start_pos             = Vec2f(m_perimeter_width, m_perimeter_width);
            res.end_pos               = res.start_pos;
            res.tool_change_start_pos = res.start_pos;
            return res;
        }
        const float saved_width     = m_perimeter_width;
        const float saved_height    = m_layer_height;
        const float saved_flow      = m_extrusion_flow;
        const float saved_traversed = m_depth_traversed;
        const float old_w           = tool_line_width(old_tool);
        const float unload_h        = std::clamp(m_layer_height > WT_EPSILON ? m_layer_height : preferred_height_for_filament(int(old_tool)),
                                                 min_layer_height_for_filament(int(old_tool)),
                                                 max_layer_height_for_filament(int(old_tool)));
        const float flow_old        = extrusion_flow_for(old_tool, unload_h, old_w);
        m_perimeter_width = old_w;
        m_layer_height    = unload_h;
        m_extrusion_flow  = flow_old;
        m_depth_traversed = 0.f;

        WipeTowerBlock *old_block = get_block_by_category(get_block_key(int(old_tool), int(m_cur_layer_id)), false);
        const float     y0        = old_block ? old_block->cur_depth : outer_wall_half_width();
        const float     box_h     = old_block ? std::max(old_w, old_block->start_depth + old_block->depth - y0) : std::max(old_w, m_wipe_tower_depth - y0);
        const float     ram_w     = old_w * std::max(m_wipe_tower_ramming_width_ratio,
                                                     m_filpar[old_tool].ramming_line_width_multiplicator);
        const float     ram_pad   = std::max(0.f, inner_box_x_inset(ram_w) - old_w);
        WipeTower::box_coordinates cleaning_box_old(Vec2f(ram_pad, y0), std::max(1.f, m_wipe_tower_width - 2.f * ram_pad), box_h);
        WipeTowerWriter2 writer(unload_h, old_w, m_gcode_flavor, m_filpar, m_enable_arc_fitting);
        writer.set_extrusion_flow(flow_old)
              .set_z(m_z_pos + m_z_offset)
              .set_initial_tool(old_tool)
              .set_y_shift(m_y_shift)
              .append(";--------------------\n"
                      "; CP TOOLCHANGE START\n")
              .speed_override_backup()
              .speed_override(100)
              .set_initial_position(Vec2f(ram_pad + old_w, y0 + 0.5f * old_w), m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);
        if (m_set_extruder_trimpot)
            writer.set_extruder_trimpot(750);
        toolchange_Unload(writer, cleaning_box_old, m_filpar[old_tool].material,
                          m_filpar[old_tool].temperature, m_filpar[old_tool].temperature);
        if (m_set_extruder_trimpot)
            writer.set_extruder_trimpot(550);
        // Klipper / RRF multi-head machines must not stall in place right before the Z lift; only
        // Marlin and single extruder MMU need the planner queue drained with G4 S0.
        const bool need_planner_flush = m_semm || m_gcode_flavor == gcfMarlinLegacy || m_gcode_flavor == gcfMarlinFirmware;
        writer.speed_override_restore().feedrate(m_travel_speed * 60.f);
        if (need_planner_flush)
            writer.flush_planner_queue();
        writer.reset_extruder()
              .append("; CP TOOLCHANGE END\n"
                      ";------------------\n\n\n");
        if (old_tool < m_used_filament_length.size())
            m_used_filament_length[old_tool] += writer.get_and_reset_used_filament_length();
        WipeTower::ToolChangeResult res = construct_tcr(writer, false, old_tool, false, false);
        res.print_z      = m_z_pos;
        res.layer_height = unload_h;
        m_perimeter_width = saved_width;
        m_layer_height    = saved_height;
        m_extrusion_flow  = saved_flow;
        m_depth_traversed = saved_traversed;
        return res;
    }

    // Remember where this toolchange sits inside its layer (local-Z passes first). The outer wall may
    // already be printed when it runs, which decides whether it can cross the wall without a gap.
    m_cur_tc_seq = 0;
    if (m_cur_layer_id < m_plan.size()) {
        const WipeTowerInfo &layer = m_plan[m_cur_layer_id];
        if (m_active_local_z_tool_change != nullptr) {
            const auto it = std::find_if(layer.local_z_tool_changes.begin(), layer.local_z_tool_changes.end(),
                                         [this](const WipeTowerInfo::ToolChange &tc) { return &tc == m_active_local_z_tool_change; });
            if (it != layer.local_z_tool_changes.end())
                m_cur_tc_seq = size_t(it - layer.local_z_tool_changes.begin());
        } else if (tc_ptr != nullptr) {
            const auto it = std::find_if(layer.tool_changes.begin(), layer.tool_changes.end(),
                                         [tc_ptr](const WipeTowerInfo::ToolChange &tc) { return &tc == tc_ptr; });
            if (it != layer.tool_changes.end())
                m_cur_tc_seq = layer.local_z_tool_changes.size() + size_t(it - layer.tool_changes.begin());
        }
    }

    float wipe_volume   = 0.f;
    float ramming_depth = 0.f;
    float wiping_depth  = 0.f;
    if (tc_ptr != nullptr) {
        wipe_volume   = tc_ptr->wipe_volume;
        ramming_depth = tc_ptr->ramming_depth;
        wiping_depth  = tc_ptr->required_depth - tc_ptr->ramming_depth;
    } else if (m_layer_info != m_plan.end()) {
        for (const auto &b : m_layer_info->tool_changes) {
            if (b.new_tool == new_tool && b.old_tool == old_tool) {
                wipe_volume   = b.wipe_volume;
                ramming_depth = b.ramming_depth;
                wiping_depth  = b.required_depth - b.ramming_depth;
                break;
            }
        }
    }

    // First-appearance priming is handled by GCodeWriter::set_idle_extruders_retracted_for_toolchange
    // + gcodegen.unretract() (G1 E<retract_length_toolchange>), so skip first_wipe_extra here.
    if (new_tool < m_tool_appeared.size())
        m_tool_appeared[new_tool] = 1;
    const float first_wipe_extra = 0.f;

    const float saved_width     = m_perimeter_width;
    const float saved_height    = m_layer_height;
    const float saved_flow      = m_extrusion_flow;
    const float saved_traversed = m_depth_traversed;

    const float new_tool_width = tool_line_width(new_tool);
    const float slab_height    = slab_height_for(int(new_tool), int(m_cur_layer_id), m_layer_height);
    const bool  first_layer    = is_first_layer_for_slab(slab_height);
    const float flow_new       = extrusion_flow_for(new_tool, slab_height, new_tool_width);

    const bool interface_layer = solid_tc && m_enable_tower_interface_features && !first_layer;
    if (interface_layer && new_tool < m_filpar.size()) {
        const float extra_purge_length = m_filpar[new_tool].tower_interface_purge_length;
        if (extra_purge_length > 0.f)
            wipe_volume += extra_purge_length * m_filpar[new_tool].filament_area;
    }

    const int       block_key = get_block_key(int(new_tool), int(m_cur_layer_id));
    WipeTowerBlock *block     = get_block_by_category(block_key, false);
    if (!block) {
        std::ostringstream message;
        message << "WipeTower2: missing block for planned tool change, layer=" << m_cur_layer_id
                << ", planned=" << old_tool << "->" << new_tool << ", block_key=" << block_key;
        BOOST_LOG_TRIVIAL(error) << message.str();
        throw Slic3r::InvalidArgument(message.str());
    }

    WipeTowerBlock *old_block = get_block_by_category(get_block_key(int(old_tool), int(m_cur_layer_id)), false);
    const bool      do_ramming = (ramming_depth > WT_EPSILON) && tool_has_ramming(old_tool) && (old_block != nullptr);

    const float old_tool_width = tool_line_width(old_tool);
    const float old_slab_h     = slab_height_for(int(old_tool), int(m_cur_layer_id), m_layer_height);
    const float flow_old       = extrusion_flow_for(old_tool, old_slab_h, old_tool_width);

    const float wipe_len_new = volume_to_length(wipe_volume, new_tool_width, slab_height);
    // When old_tool rams inside the same block as new_tool, place new_tool's wipe strip directly after
    // old_tool's ramming zone so the two strips never overlap in Y.
    const float wipe_box_y0  = block->cur_depth + ((do_ramming && old_block == block) ? ramming_depth : 0.f);
    const float wipe_eff_w   = bambu_wipe_eff_width(new_tool, first_layer);
    const float wipe_wall_w  = outer_wall_width_for_z_span(m_z_pos - slab_height, m_z_pos);
    const float wipe_inset_x = inner_box_x_inset(wipe_eff_w, wipe_wall_w);
    const float wipe_box_h   = std::max(wipe_eff_w, wiping_depth);
    WipeTower::box_coordinates cleaning_box(Vec2f(wipe_inset_x, wipe_box_y0),
                                            std::max(1.f, m_wipe_tower_width - 2.f * wipe_inset_x),
                                            wipe_box_h);

    const BambuWipeEntry wipe_entry       = resolve_bambu_wipe_entry(new_tool, slab_height, cleaning_box, wipe_len_new, solid_tc, old_tool);
    const Vec2f          wipe_start_pos   = wipe_entry.start_pos;
    Vec2f                initial_position = wipe_start_pos;
    WipeTower::box_coordinates cleaning_box_old(Vec2f::Zero(), 0.f, 0.f);
    if (do_ramming) {
        // Must be identical to toolchange_Unload(): it rams with ramming_line_width(), i.e.
        // old_tool_width * m_wipe_tower_ramming_width_ratio, so the Y start and step below have to be
        // derived from that same line width. Otherwise the writer is parked at a different Y than
        // ramming_start_pos and the unload starts with a short non-extruding move.
        const float ram_line_w = old_tool_width * m_wipe_tower_ramming_width_ratio;
        const float ram_draw_w = ram_line_w;
        const float ram_wall_w = outer_wall_width_for_z_span(m_z_pos - old_slab_h, m_z_pos);
        const float ram_pad    = std::max(0.f, inner_box_x_inset(ram_draw_w, ram_wall_w) - old_tool_width);
        cleaning_box_old       = WipeTower::box_coordinates(Vec2f(ram_pad, old_block->cur_depth),
                                                            std::max(1.f, m_wipe_tower_width - 2.f * ram_pad), ramming_depth);
        initial_position       = Vec2f(ram_pad + old_tool_width, cleaning_box_old.ld.y() + 0.5f * ram_line_w);
    }

    const float init_h = do_ramming ? old_slab_h : slab_height;
    const float init_w = do_ramming ? old_tool_width : new_tool_width;
    const float init_f = do_ramming ? flow_old : flow_new;

    m_depth_traversed = 0.f;
    m_perimeter_width = init_w;
    m_layer_height    = init_h;
    m_extrusion_flow  = init_f;
    m_cur_block       = block;

    WipeTowerWriter2 writer(init_h, init_w, m_gcode_flavor, m_filpar, m_enable_arc_fitting);
    writer.set_extrusion_flow(init_f)
          .set_z(m_z_pos + m_z_offset)
          .set_initial_tool(old_tool)
          .set_y_shift(m_y_shift)
          .append(";--------------------\n"
                  "; CP TOOLCHANGE START\n")
          .comment_with_value(" toolchange #", m_num_tool_changes + 1)
          .append(std::string("; material : " + (old_tool < m_filpar.size() ? m_filpar[old_tool].material : "(NONE)")
                              + " -> " + m_filpar[new_tool].material + "\n").c_str())
          .append(";--------------------\n")
          .speed_override_backup()
          .speed_override(100)
          .set_initial_position(initial_position, m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);

    if (m_set_extruder_trimpot)
        writer.set_extruder_trimpot(750);

    writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_Start) + "\n");

    const int old_temp = first_layer ? m_filpar[old_tool].first_layer_temperature : m_filpar[old_tool].temperature;
    const int new_temp = first_layer ? m_filpar[new_tool].first_layer_temperature : m_filpar[new_tool].temperature;

    if (do_ramming) {
        toolchange_Unload(writer, cleaning_box_old, m_filpar[old_tool].material, old_temp, new_temp);
        old_block->cur_depth += ramming_depth;
        old_block->last_ramming_id = int(old_tool);
    } else if (m_semm) {
        toolchange_Unload(writer, cleaning_box, m_filpar[old_tool].material, old_temp, new_temp);
    } else {
        m_used_filament_length[old_tool] += writer.get_and_reset_used_filament_length();
    }

    toolchange_Change(writer, new_tool, m_filpar[new_tool].material, &wipe_start_pos);

    m_perimeter_width = new_tool_width;
    m_layer_height    = slab_height;
    m_extrusion_flow  = flow_new;
    writer.set_layer_height(slab_height)
          .set_line_width(new_tool_width)
          .set_extrusion_flow(flow_new)
          .change_analyzer_layer_height(slab_height)
          .change_analyzer_line_width(new_tool_width);

    const bool outside_entry    = wipe_entry.use_outside_entry;
    const bool is_outside_tower = wipe_entry.is_left ? (wipe_start_pos.x() < wipe_entry.wall_x - WT_EPSILON)
                                                     : (wipe_start_pos.x() > wipe_entry.wall_x + WT_EPSILON);
    if (m_semm && is_outside_tower) {
        // Complete SEMM loading stationary outside the tower so we never cross the closed outer wall.
        if (m_enable_filament_ramming && (m_parking_pos_retraction != 0.f || m_extra_loading_move != 0.f) &&
            m_current_tool < m_filpar.size()) {
            const float edist = m_parking_pos_retraction + m_extra_loading_move;
            writer.append("; CP TOOLCHANGE LOAD\n")
                  .suppress_preview()
                  .load(0.2f * edist, 60.f * m_filpar[m_current_tool].loading_speed_start)
                  .load(0.7f * edist, 60.f * m_filpar[m_current_tool].loading_speed)
                  .load(0.1f * edist, 6.f * m_filpar[m_current_tool].loading_speed)
                  .resume_preview();
            if (m_set_extruder_trimpot)
                writer.set_extruder_trimpot(550);
        }
    } else if (m_semm) {
        toolchange_Load(writer, cleaning_box);
    }
    writer.set_position(wipe_start_pos);
    m_left_to_right = wipe_entry.is_left;

    if (interface_layer && is_outside_tower) {
        const int interface_temp = m_filpar[new_tool].interface_print_temperature;
        if (interface_temp > 0 && interface_temp != new_temp)
            writer.set_extruder_temp(interface_temp, true);
        if (m_enable_tower_interface_cooldown_during_tower && interface_temp > 0 && interface_temp != new_temp)
            writer.set_extruder_temp(new_temp, false);
    }
    if (m_semm && outside_entry && is_outside_tower) {
        // SEMM only: a stationary G1 E... F100 outside the tower builds the melt pressure before the wipe.
        // Multi-head machines have no waste bin under that spot, so the same move just hangs a blob of
        // 0.8 mm PETG in mid air that the next travel drags across the tower.
        const float pre_len = m_filpar[new_tool].tower_interface_pre_extrusion_length;
        if (pre_len > 0.f)
            writer.retract(-pre_len, 100.f);
    }

    toolchange_wipe_bambu(writer, cleaning_box, wipe_len_new, solid_tc, interface_layer, first_wipe_extra, &wipe_entry);

    if (interface_layer && is_outside_tower) {
        const int interface_temp = m_filpar[new_tool].interface_print_temperature;
        if (!m_enable_tower_interface_cooldown_during_tower && interface_temp > 0 && interface_temp != new_temp)
            writer.set_extruder_temp(new_temp, false);
    }

    // Release the melt pressure and retract while still wiping inside the purge strip,
    // before the planner queue is flushed below (G4 S0 on Marlin / single extruder MMU only).
    const float end_retracted = retract_at_toolchange_end(writer, cleaning_box, new_tool);
    writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_End) + "\n");
    ++m_num_tool_changes;

    block->cur_depth               += wipe_box_h;
    block->last_filament_change_id  = int(new_tool);

    if (m_set_extruder_trimpot)
        writer.set_extruder_trimpot(550);
    // Klipper / RRF multi-head machines must not stall in place right before the Z lift; only
    // Marlin and single extruder MMU need the planner queue drained with G4 S0.
    const bool need_planner_flush = m_semm || m_gcode_flavor == gcfMarlinLegacy || m_gcode_flavor == gcfMarlinFirmware;
    writer.speed_override_restore().feedrate(m_travel_speed * 60.f);
    if (need_planner_flush)
        writer.flush_planner_queue();
    writer.reset_extruder()
          .append("; CP TOOLCHANGE END\n"
                  ";------------------\n\n\n");

    if (m_current_tool < m_used_filament_length.size())
        m_used_filament_length[m_current_tool] += writer.get_and_reset_used_filament_length();

    WipeTower::ToolChangeResult result = construct_tcr(writer, false, old_tool, false, solid_tc || interface_layer);
    result.is_tool_change        = true;
    result.is_bed_contact        = first_layer;
    result.purge_volume          = wipe_volume;
    result.print_z               = m_z_pos;
    result.layer_height          = slab_height;
    result.tool_change_start_pos = writer.rotate(wipe_start_pos);
    result.end_retracted         = end_retracted;

    m_perimeter_width = saved_width;
    m_layer_height    = saved_height;
    m_extrusion_flow  = saved_flow;
    m_depth_traversed = saved_traversed;
    return result;
}

void WipeTower2::emit_fill_box_grid_bambu(WipeTowerWriter2 &writer, const WipeTower::box_coordinates &path_box,
                                          float fill_width, float capped_width, float block_nozzle_diameter,
                                          float slab_height, float feedrate, bool first_layer,
                                          bool extrude_fill_wall, bool extrude_fill, bool solid_infill,
                                          float retract_length, float retract_speed, float travel_speed,
                                          std::vector<Vec2f> &finish_rect_wipe_path) const
{
    const bool  apply_cap   = !solid_infill && !first_layer && (capped_width + WT_EPSILON < fill_width);
    const float active_w    = apply_cap ? capped_width : fill_width;
    const float orig_flow   = extrusion_flow_for(m_current_tool, slab_height, fill_width);
    const float active_flow = apply_cap ? extrusion_flow_for(m_current_tool, slab_height, capped_width) : orig_flow;
    float       active_feed = feedrate;
    if (apply_cap) {
        writer.set_extrusion_flow(active_flow)
              .change_analyzer_line_width(capped_width);
        active_feed = calc_tower_feedrate_bambu(m_current_tool, active_flow, first_layer, false);
    }
    auto restore_writer = [&]() {
        if (apply_cap) {
            writer.set_extrusion_flow(orig_flow)
                  .change_analyzer_line_width(fill_width);
        }
    };

    if (extrude_fill_wall)
        writer.rectangle_fill_box(path_box, finish_rect_wipe_path, active_feed);

    if (!extrude_fill) {
        restore_writer();
        return;
    }

    if (solid_infill) {
        const float y_anchor = std::max(0.5f * fill_width, extrusion_spacing_for(slab_height, fill_width));
        const float inner_y0 = path_box.ld.y() + y_anchor;
        const float inner_y1 = path_box.lu.y() - y_anchor;
        if (inner_y1 < inner_y0 - WT_EPSILON) {
            restore_writer();
            return;
        }
        const float left  = path_box.lu.x() + y_anchor;
        const float right = path_box.ru.x() - y_anchor;
        if (right <= left + WT_EPSILON) {
            restore_writer();
            return;
        }
        writer.fast_travel(Vec2f(left, inner_y0), retract_length, retract_speed, travel_speed)
              .append(";--------------------\n"
                      "; CP EMPTY GRID START\n")
              .comment_with_value(" layer #", m_num_layer_changes + 1);

        const float span_y      = std::max(0.f, inner_y1 - inner_y0);
        const float target_step = first_layer ? y_anchor : fill_width * 1.5f;
        const int   n           = (span_y > WT_EPSILON) ? (std::max(1, int(std::round(span_y / std::max(WT_EPSILON, target_step)))) + 1) : 1;
        const float step_y      = (n > 1) ? (span_y / float(n - 1)) : 0.f;
        for (int k = 0; k < n; ++k) {
            const float y = (n > 1 && k == n - 1) ? inner_y1 : (inner_y0 + step_y * float(k));
            writer.extrude(writer.x(), y, active_feed)
                  .extrude((k % 2) ? left : right, y, active_feed);
        }
        finish_rect_wipe_path.clear();
        finish_rect_wipe_path.emplace_back(writer.pos());
        finish_rect_wipe_path.emplace_back(Vec2f(((n - 1) % 2) ? right : left, inner_y1));
        writer.append("; CP EMPTY GRID END\n"
                      ";------------------\n\n");
        restore_writer();
        return;
    }

    const float rib_y0  = !m_semm ? path_box.ld.y() : (path_box.ld.y() + 0.5f * fill_width);
    const float rib_y1  = !m_semm ? path_box.lu.y() : (path_box.lu.y() - 0.5f * fill_width);
    const float rib_len = rib_y1 - rib_y0;
    if (rib_len < std::max(1.0f, 1.5f * active_w)) {
        restore_writer();
        return;
    }
    const float box_left  = path_box.lu.x() + 2.f * active_w;
    const float box_right = path_box.ru.x() - 2.f * active_w;
    const float nozzle_d = block_nozzle_diameter > WT_EPSILON
        ? block_nozzle_diameter
        : tool_nozzle_diameter(m_current_tool);
    float left  = box_left;
    float right = box_right;
    if (!m_semm) {
        const float grid_ref_w = m_multi_diameter_print
            ? std::min(plan_width(), std::max(0.50f, nozzle_d))
            : plan_width();
        const float grid_inset = inner_box_x_inset(grid_ref_w, grid_ref_w) + 2.f * grid_ref_w;
        const float aligned_l  = std::max(box_left, grid_inset);
        const float aligned_r  = std::min(box_right, m_wipe_tower_width - grid_inset);
        if (aligned_r >= aligned_l - WT_EPSILON) {
            left  = aligned_l;
            right = aligned_r;
        }
    }
    if (right < left - WT_EPSILON) {
        restore_writer();
        return;
    }

    if (right - left < active_w) {
        const float x_mid = 0.5f * (left + right);
        writer.fast_travel(Vec2f(x_mid, rib_y0), retract_length, retract_speed, travel_speed)
              .append(";--------------------\n"
                      "; CP EMPTY GRID START\n")
              .comment_with_value(" layer #", m_num_layer_changes + 1);
        writer.extrude(x_mid, rib_y1, active_feed);
        finish_rect_wipe_path.clear();
        finish_rect_wipe_path.emplace_back(writer.pos());
        finish_rect_wipe_path.emplace_back(Vec2f(x_mid, rib_y0));
    } else {
        writer.fast_travel(Vec2f(left, rib_y0), retract_length, retract_speed, travel_speed)
              .append(";--------------------\n"
                      "; CP EMPTY GRID START\n")
              .comment_with_value(" layer #", m_num_layer_changes + 1);
        writer.extrude(left, rib_y1, active_feed);
        const float span  = right - left;
        const int   max_n = std::max(1, int(span / active_w));
        int         n     = 1;
        if (!m_semm) {
            if (nozzle_d <= 0.25f) {
                constexpr float min_pitch    = 5.0f;
                constexpr float max_pitch    = 6.0f;
                constexpr float target_pitch = 5.5f;
                const int   n_min            = std::max(1, int(std::ceil(span / max_pitch - WT_EPSILON)));
                const int   n_max            = std::max(n_min, int(std::floor(span / min_pitch + WT_EPSILON)));
                const int   n_target         = std::max(1, int(std::lround(span / target_pitch)));
                n = std::clamp(std::clamp(n_target, n_min, n_max), 1, max_n);
            } else {
                const float target_pitch = std::max(8.0f, m_bridging);
                n = std::clamp(1 + int(span / target_pitch), 1, max_n);
            }
        } else {
            n = std::clamp(1 + int(span / std::max(m_bridging, fill_width)), 1, max_n);
        }
        const float dx = span / float(n);
        for (int k = 1; k <= n; ++k) {
            const float x = left + dx * float(k);
            if (!m_semm) {
                writer.travel(x, writer.y(), travel_speed);
            } else if (std::abs(x - writer.x()) > 1.5f) {
                writer.fast_travel(Vec2f(x, writer.y()), retract_length, retract_speed, travel_speed);
            } else {
                writer.travel(x, writer.y(), travel_speed);
            }
            // travel()/load() overwrite the modal feedrate with the travel / retract speed,
            // so the vertical grid line has to pass feedrate again explicitly.
            writer.extrude(x, (k % 2) ? rib_y0 : rib_y1, active_feed);
        }
        finish_rect_wipe_path.clear();
        finish_rect_wipe_path.emplace_back(writer.pos());
        finish_rect_wipe_path.emplace_back(Vec2f(left + dx * float(n), (n % 2) ? rib_y1 : rib_y0));
    }
    writer.append("; CP EMPTY GRID END\n"
                  ";------------------\n\n");
    restore_writer();
}

WipeTower::ToolChangeResult WipeTower2::finish_layer_bambu(bool extrude_perimeter, bool extrude_fill, bool extrude_fill_wall,
                                                             float wall_height, bool wall_reserved)
{
    assert(!this->layer_finished());
    m_current_layer_finished = true;

    if (wall_height <= 0.f)
        wall_height = m_layer_height;
    const size_t saved_tool   = m_current_tool;
    const float  saved_width  = m_perimeter_width;
    const float  saved_height = m_layer_height;
    const float  saved_flow   = m_extrusion_flow;

    const float wall_width = tool_line_width(m_current_tool);
    const float wall_flow  = extrusion_flow_for(m_current_tool, m_layer_height, wall_width);

    m_perimeter_width = wall_width;
    m_extrusion_flow  = wall_flow;

    WipeTowerWriter2 writer(m_layer_height, wall_width, m_gcode_flavor, m_filpar, m_enable_arc_fitting);
    writer.set_extrusion_flow(wall_flow)
          .set_z(m_z_pos + m_z_offset)
          .set_initial_tool(m_current_tool)
          .set_y_shift(m_y_shift);

    writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_Start) + "\n");

    const bool first_layer = is_first_layer_for_slab(m_layer_height);
    float      feedrate    = calc_tower_feedrate_bambu(m_current_tool, wall_flow, first_layer, false);

    // Real retract / travel parameters of the extruder that fills this layer. The sparse grid hops
    // below must retract and run at the travel speed, otherwise the oozing nozzle drags strings
    // across the fill and leaves blobs on its border.
    const bool  has_filpar     = m_current_tool < m_filpar.size();
    const float retract_length = (has_filpar && m_filpar[m_current_tool].retract_length > WT_EPSILON) ? m_filpar[m_current_tool].retract_length : 0.4f;
    const float retract_speed  = (has_filpar && m_filpar[m_current_tool].retract_speed > WT_EPSILON) ? m_filpar[m_current_tool].retract_speed * 60.f : 1800.f;
    const float travel_speed   = (m_travel_speed > WT_EPSILON) ? m_travel_speed * 60.f : 30000.f;

    const bool toolchanges_on_layer = m_layer_info->toolchanges_depth() > WT_EPSILON;
    std::vector<Vec2f> finish_rect_wipe_path;

    struct BlockFillItem
    {
        WipeTower::box_coordinates path_box;
        float                      slab_h         = 0.f;
        float                      flow           = 0.f;
        float                      feedrate       = 0.f;
        float                      block_nozzle_d = 0.f;
        bool                       first_layer    = false;
        bool                       solid_infill   = false;
    };
    bool base_solid_infill = false;
    if (m_semm && m_layer_info + 1 != m_plan.end()) {
        for_each_layer_tc((m_layer_info + 1)->local_z_tool_changes, (m_layer_info + 1)->tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            if (m_filpar[tc.new_tool].is_soluble || m_filpar[tc.old_tool].is_soluble)
                base_solid_infill = true;
        });
    }
    const float capped_w = capped_wall_grid_width(m_current_tool);
    std::vector<BlockFillItem> fill_items;
    if (extrude_fill_wall || extrude_fill) {
        if (!m_wipe_tower_blocks.empty()) {
            for (const WipeTowerBlock &block : m_wipe_tower_blocks) {
                if (m_cur_layer_id < block.layer_reserved.size() && block.layer_reserved[m_cur_layer_id])
                    continue;
                const float avail_h = band_fill_depth(block, int(m_cur_layer_id));
                if (avail_h < wall_width - WT_EPSILON)
                    continue;
                const float block_h = (!block.layer_heights.empty() && block.layer_heights[m_cur_layer_id] > WT_EPSILON)
                    ? block.layer_heights[m_cur_layer_id]
                    : m_layer_height;
                const float block_flow  = extrusion_flow_for(m_current_tool, block_h, wall_width);
                const bool  block_first = is_first_layer_for_slab(block_h);
                const float block_feed  = calc_tower_feedrate_bambu(m_current_tool, block_flow, block_first, false);
                const bool  item_solid  = base_solid_infill || (block_first && m_adhesion);
                const float active_w    = (!item_solid && !block_first && capped_w + WT_EPSILON < wall_width) ? capped_w : wall_width;
                const float outer_w      = outer_wall_width_for_z_span(m_z_pos - block_h, m_z_pos);
                const float fill_inset_x = inner_box_x_inset(active_w, outer_w);
                const bool  block_is_fine = is_fine_block_nozzle(decode_block_nozzle(block.block_key));
                const float block_nozzle  = block_is_fine
                    ? 0.2f
                    : std::max(bucket_max_nozzle_diameter(block.block_key), tool_nozzle_diameter(m_current_tool));
                fill_items.push_back({
                    WipeTower::box_coordinates(Vec2f(fill_inset_x, block.start_depth + 0.5f * wall_width),
                                               std::max(1.f, m_wipe_tower_width - 2.f * fill_inset_x),
                                               std::max(0.f, avail_h - wall_width)),
                    block_h, block_flow, block_feed,
                    block_nozzle,
                    block_first, item_solid
                });
            }
        } else {
            const float r_wall  = outer_wall_half_width();
            const float avail_h = m_wipe_tower_depth - 2.f * r_wall;
            if (avail_h >= wall_width - WT_EPSILON) {
                const bool  item_solid   = base_solid_infill || (first_layer && m_adhesion);
                const float active_w     = (!item_solid && !first_layer && capped_w + WT_EPSILON < wall_width) ? capped_w : wall_width;
                const float outer_w      = outer_wall_width_for_z_span(m_z_pos - m_layer_height, m_z_pos);
                const float fill_inset_x = inner_box_x_inset(active_w, outer_w);
                fill_items.push_back({
                    WipeTower::box_coordinates(Vec2f(fill_inset_x, r_wall + 0.5f * wall_width),
                                               std::max(1.f, m_wipe_tower_width - 2.f * fill_inset_x),
                                               std::max(0.f, avail_h - wall_width)),
                    m_layer_height, wall_flow, feedrate, tool_nozzle_diameter(m_current_tool), first_layer, item_solid
                });
            }
        }
    }

    if (!fill_items.empty())
        writer.set_initial_position(m_left_to_right ? fill_items.front().path_box.ru : fill_items.front().path_box.lu,
                                    m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);
    else {
        const float init_inset = inner_box_x_inset(wall_width);
        writer.set_initial_position(Vec2f(init_inset, init_inset), m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);
    }

    float cur_writer_h = m_layer_height;
    for (size_t i = 0; i < fill_items.size(); ++i) {
        const BlockFillItem &item = fill_items[i];
        if (i > 0)
            writer.fast_travel(m_left_to_right ? item.path_box.ru : item.path_box.lu, retract_length, retract_speed, travel_speed);
        if (std::abs(item.slab_h - cur_writer_h) > WT_EPSILON) {
            m_layer_height = item.slab_h;
            cur_writer_h   = item.slab_h;
            writer.change_analyzer_layer_height(item.slab_h);
        }
        m_extrusion_flow = item.flow;
        writer.set_extrusion_flow(item.flow);
        emit_fill_box_grid_bambu(writer, item.path_box, wall_width, capped_w, item.block_nozzle_d, item.slab_h, item.feedrate, item.first_layer,
                                 extrude_fill_wall, extrude_fill, item.solid_infill,
                                 retract_length, retract_speed, travel_speed, finish_rect_wipe_path);
    }

    // Outer wall runs on its own ladder slab height (uniform per nozzle band).
    const float perimeter_flow   = extrusion_flow_for(m_current_tool, wall_height, wall_width);
    const bool  wall_first_layer = is_first_layer_for_slab(wall_height);
    if (extrude_perimeter && std::abs(wall_height - cur_writer_h) > WT_EPSILON) {
        m_layer_height = wall_height;
        cur_writer_h   = wall_height;
        writer.change_analyzer_layer_height(wall_height);
    }
    writer.set_extrusion_flow(perimeter_flow);
    feedrate = calc_tower_feedrate_bambu(m_current_tool, perimeter_flow, wall_first_layer, true);

    float wipe_tower_depth = m_wipe_tower_depth;
    // Keep rib-wall towers at full depth so the front/back walls stay vertically supported and never step
    // inward into mid-air arches between the corner ribs when upper layers have fewer toolchanges.
    if (m_wipe_tower_blocks.size() == 1 && m_wall_type != (int)wtwRib && !m_merged_slabs_active)
        wipe_tower_depth = std::max(2.f * outer_wall_half_width(), m_layer_info->depth + 2.f * outer_wall_half_width());

    WipeTower::box_coordinates wt_box(Vec2f(0.f, 0.f), m_wipe_tower_width, wipe_tower_depth);

    const bool  cap_outer_wall = extrude_perimeter && !wall_first_layer && (capped_w + WT_EPSILON < wall_width);
    float       wall_feedrate  = feedrate;
    if (cap_outer_wall) {
        const float capped_wall_flow = extrusion_flow_for(m_current_tool, wall_height, capped_w);
        writer.set_extrusion_flow(capped_wall_flow)
              .change_analyzer_line_width(capped_w);
        wall_feedrate = calc_tower_feedrate_bambu(m_current_tool, capped_wall_flow, wall_first_layer, true);
    }

    const bool snap_wall_start = writer.extrusions().empty();
    Polygon outer_wall;
    if (m_wall_type == (int)wtwCone) {
        if (extrude_perimeter) {
            const float wall_spacing = std::max(0.5f * wall_width, extrusion_spacing_for(wall_height, wall_width));
            const bool  infill_cone  = wall_first_layer && m_wipe_tower_width > 2.f * wall_spacing && wipe_tower_depth > 2.f * wall_spacing;
            outer_wall = generate_support_cone_wall(writer, wt_box, wall_feedrate, infill_cone, wall_spacing, snap_wall_start);
        } else {
            outer_wall = generate_rectange_polygon(wt_box.ld, wt_box.ru);
        }
    } else {
        outer_wall = generate_support_rib_wall(writer, wt_box, wall_feedrate, wall_first_layer,
                                               m_wall_type == (int)wtwRib, extrude_perimeter,
                                               (m_use_gap_wall || m_enable_tower_interface_features) && !wall_first_layer, snap_wall_start);
    }
    if (cap_outer_wall) {
        writer.set_extrusion_flow(perimeter_flow)
              .change_analyzer_line_width(wall_width);
    }

    const float spacing     = std::max(0.5f * wall_width, extrusion_spacing_for(wall_height, wall_width));
    const int   dist_to_1st = int(m_layer_info - m_plan.begin()) - first_printed_layer_idx();
    int         loops_num   = brim_chamfer_loops_num(wall_height, wall_first_layer, dist_to_1st, wall_width);
    if (wall_reserved || !extrude_perimeter)
        loops_num = 0;
    if (!wall_first_layer && std::abs(m_layer_info->depth - m_plan.front().depth) > WT_EPSILON)
        loops_num = 0;

    const float wipe_dist = m_current_tool < m_filpar.size() ? m_filpar[m_current_tool].wipe_dist : 0.f;

    if (loops_num > 0 && outer_wall.points.size() >= 3) {
        writer.append("; WIPE_TOWER_BRIM_START\n");
        BoundingBox brim_extents = get_extents(outer_wall);
        int         actual_loops = 0;
        for (int li = 0; li < loops_num; ++li) {
            Polygons expanded = offset(outer_wall, scale_(spacing));
            if (expanded.empty())
                break;
            size_t best_idx = 0;
            if (expanded.size() > 1) {
                double best_area = std::abs(expanded.front().area());
                for (size_t k = 1; k < expanded.size(); ++k) {
                    const double a = std::abs(expanded[k].area());
                    if (a > best_area) {
                        best_area = a;
                        best_idx  = k;
                    }
                }
            }
            outer_wall = std::move(expanded[best_idx]);
            if (outer_wall.points.size() < 3)
                continue;
            ++actual_loops;
            brim_extents.merge(get_extents(outer_wall));
            WipeTower::relocate_polygon_seam(outer_wall, writer.pos(), wipe_dist);
            writer.polygon(outer_wall, feedrate, wipe_dist);
        }
        writer.append("; WIPE_TOWER_BRIM_END\n");
        if (wall_first_layer) {
            m_wipe_tower_brim_width_real = float(actual_loops) * spacing;
            m_first_layer_bbx            = BoundingBoxf(unscale(brim_extents.min), unscale(brim_extents.max));
        }
    } else if (wall_first_layer && outer_wall.points.size() >= 3 && (!m_first_layer_bbx.defined || (extrude_perimeter && !wall_reserved))) {
        m_wipe_tower_brim_width_real = 0.f;
        const BoundingBox bb         = get_extents(outer_wall);
        m_first_layer_bbx            = BoundingBoxf(unscale(bb.min), unscale(bb.max));
    }

    if ((extrude_perimeter || loops_num > 0) && !outer_wall.points.empty()) {
        writer.add_wipe_path(outer_wall, std::max<double>(wipe_dist, 2.0));
    } else {
        Vec2f target = (writer.pos() == wt_box.ld ? wt_box.rd : (writer.pos() == wt_box.rd ? wt_box.ru : (writer.pos() == wt_box.ru ? wt_box.lu : wt_box.ld)));
        if (finish_rect_wipe_path.size() == 2 && finish_rect_wipe_path[0] == writer.pos())
            target = finish_rect_wipe_path[1];
        writer.add_wipe_point(writer.pos()).add_wipe_point(target);
    }

    writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_End) + "\n");

    if (!m_no_sparse_layers || toolchanges_on_layer || wall_first_layer) {
        if (m_current_tool < m_used_filament_length.size())
            m_used_filament_length[m_current_tool] += writer.get_and_reset_used_filament_length();
    }

    WipeTower::ToolChangeResult result = construct_tcr(writer, false, saved_tool, true, false);
    result.layer_height   = wall_height;
    result.is_bed_contact = wall_first_layer;
    result.end_retracted  = result.extrusions.empty() ? -1.f : 0.f;

    m_perimeter_width = saved_width;
    m_layer_height    = saved_height;
    m_extrusion_flow  = saved_flow;
    return result;
}

WipeTower::ToolChangeResult WipeTower2::finish_block_bambu(const WipeTowerBlock &block, int filament_id, bool extrude_fill,
                                                             float fill_height_override)
{
    const float fill_width      = tool_line_width(size_t(filament_id));
    const float slab_height     = (fill_height_override > WT_EPSILON)
        ? fill_height_override
        : (block.layer_heights.empty() ? m_layer_height : block.layer_heights[m_cur_layer_id]);
    const float filament_e_flow = extrusion_flow_for(size_t(filament_id), slab_height, fill_width);
    const bool  first_layer     = is_first_layer_for_slab(slab_height);

    const float  saved_width  = m_perimeter_width;
    const float  saved_height = m_layer_height;
    const float  saved_flow   = m_extrusion_flow;
    const size_t saved_tool   = m_current_tool;

    m_current_tool    = size_t(filament_id);
    m_perimeter_width = fill_width;
    m_layer_height    = slab_height;
    m_extrusion_flow  = filament_e_flow;

    WipeTowerWriter2 writer(slab_height, fill_width, m_gcode_flavor, m_filpar, m_enable_arc_fitting);
    writer.set_extrusion_flow(filament_e_flow)
          .set_z(m_z_pos + m_z_offset)
          .set_initial_tool(size_t(filament_id))
          .set_y_shift(m_y_shift);

    writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_Start) + "\n");
    const float feedrate = calc_tower_feedrate_bambu(size_t(filament_id), filament_e_flow, first_layer, false);

    // Real retract / travel parameters of this block's extruder for the sparse grid hops.
    const bool  has_filpar     = m_current_tool < m_filpar.size();
    const float retract_length = (has_filpar && m_filpar[m_current_tool].retract_length > WT_EPSILON) ? m_filpar[m_current_tool].retract_length : 0.4f;
    const float retract_speed  = (has_filpar && m_filpar[m_current_tool].retract_speed > WT_EPSILON) ? m_filpar[m_current_tool].retract_speed * 60.f : 1800.f;
    const float travel_speed   = (m_travel_speed > WT_EPSILON) ? m_travel_speed * 60.f : 30000.f;

    const float env_y0  = block.cur_depth;
    const float env_y1  = block.start_depth + band_fill_depth(block, int(m_cur_layer_id));
    const float avail_h = env_y1 - env_y0;
    if (avail_h < fill_width - WT_EPSILON) {
        WipeTower::ToolChangeResult empty_res = construct_tcr(writer, false, size_t(filament_id), true, false);
        empty_res.layer_height   = slab_height;
        empty_res.is_bed_contact = first_layer;
        empty_res.end_retracted  = -1.f;
        m_current_tool    = saved_tool;
        m_perimeter_width = saved_width;
        m_layer_height    = saved_height;
        m_extrusion_flow  = saved_flow;
        return empty_res;
    }

    bool solid_infill = false;
    if (m_semm && m_layer_info + 1 != m_plan.end()) {
        for_each_layer_tc((m_layer_info + 1)->local_z_tool_changes, (m_layer_info + 1)->tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            if (m_filpar[tc.new_tool].is_soluble || m_filpar[tc.old_tool].is_soluble)
                solid_infill = true;
        });
    }
    solid_infill |= (first_layer && m_adhesion);

    const float capped_width  = capped_wall_grid_width(size_t(filament_id));
    const float active_fill_w = (!solid_infill && !first_layer && capped_width + WT_EPSILON < fill_width) ? capped_width : fill_width;
    const float outer_w       = outer_wall_width_for_z_span(m_z_pos - slab_height, m_z_pos);
    const float fill_inset_x  = inner_box_x_inset(active_fill_w, outer_w);
    WipeTower::box_coordinates fill_box(
        Vec2f(fill_inset_x, env_y0 + 0.5f * fill_width),
        std::max(1.f, m_wipe_tower_width - 2.f * fill_inset_x),
        std::max(0.f, avail_h - fill_width));

    writer.set_initial_position(m_left_to_right ? fill_box.ru : fill_box.lu, m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);

    const bool toolchanges_on_layer = m_layer_info->toolchanges_depth() > WT_EPSILON;
    std::vector<Vec2f> finish_rect_wipe_path;

    const bool  block_is_fine  = is_fine_block_nozzle(decode_block_nozzle(block.block_key));
    const float block_nozzle_d = block_is_fine
        ? 0.2f
        : std::max(bucket_max_nozzle_diameter(block.block_key), tool_nozzle_diameter(size_t(filament_id)));
    emit_fill_box_grid_bambu(writer, fill_box, fill_width, capped_width, block_nozzle_d, slab_height, feedrate, first_layer,
                             true, extrude_fill, solid_infill,
                             retract_length, retract_speed, travel_speed, finish_rect_wipe_path);

    WipeTower::box_coordinates wt_box(Vec2f(0.f, 0.f), m_wipe_tower_width, m_layer_info->depth + 2.f * outer_wall_half_width());
    Vec2f target = (writer.pos() == wt_box.ld ? wt_box.rd : (writer.pos() == wt_box.rd ? wt_box.ru : (writer.pos() == wt_box.ru ? wt_box.lu : wt_box.ld)));
    if (finish_rect_wipe_path.size() == 2 && finish_rect_wipe_path[0] == writer.pos())
        target = finish_rect_wipe_path[1];
    writer.add_wipe_point(writer.pos()).add_wipe_point(target);
    writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_End) + "\n");

    if (!m_no_sparse_layers || toolchanges_on_layer || first_layer) {
        if (size_t(filament_id) < m_used_filament_length.size())
            m_used_filament_length[filament_id] += writer.get_and_reset_used_filament_length();
    }

    WipeTower::ToolChangeResult result = construct_tcr(writer, false, size_t(filament_id), true, false);
    result.layer_height   = slab_height;
    result.is_bed_contact = first_layer;
    result.end_retracted  = result.extrusions.empty() ? -1.f : 0.f;

    m_current_tool    = saved_tool;
    m_perimeter_width = saved_width;
    m_layer_height    = saved_height;
    m_extrusion_flow  = saved_flow;
    return result;
}

WipeTower::ToolChangeResult WipeTower2::finish_block_solid_bambu(const WipeTowerBlock &block, int filament_id,
                                                                   bool /*extrude_fill*/, WipeTowerLayerType layer_type,
                                                                   bool force_outside_entry, bool force_slow)
{
    const float fill_width  = tool_line_width(size_t(filament_id));
    const float slab_height = block.layer_heights.empty() ? m_layer_height : block.layer_heights[m_cur_layer_id];
    const float env_y0      = block.cur_depth;
    const float env_y1      = block.start_depth + band_fill_depth(block, int(m_cur_layer_id));
    float       extrusion_height = slab_height;
    float       y_first          = 0.f;
    float       spacing          = 0.f;
    int         n                = 1;
    const bool  first_layer_grid = is_first_layer_for_slab(slab_height);
    const bool  tight_spacing    = first_layer_grid ||
        (m_enable_tower_interface_features &&
         (layer_type == WipeTowerLayerType::Contact || layer_type == WipeTowerLayerType::Contact_UP));
    const bool  has_grid         = compute_solid_block_grid(block, int(m_cur_layer_id), filament_id, env_y0, env_y1,
                                                            extrusion_height, y_first, spacing, n, tight_spacing);
    const float e_flow           = extrusion_flow_for(size_t(filament_id), extrusion_height, fill_width);

    const float  saved_width  = m_perimeter_width;
    const float  saved_height = m_layer_height;
    const float  saved_flow   = m_extrusion_flow;
    const size_t saved_tool   = m_current_tool;

    m_current_tool    = size_t(filament_id);
    m_perimeter_width = fill_width;
    m_layer_height    = extrusion_height;
    m_extrusion_flow  = e_flow;

    WipeTowerWriter2 writer(extrusion_height, fill_width, m_gcode_flavor, m_filpar, m_enable_arc_fitting);
    writer.set_extrusion_flow(e_flow)
          .set_z(m_z_pos + m_z_offset)
          .set_initial_tool(size_t(filament_id))
          .set_y_shift(m_y_shift);

    const bool first_layer = first_layer_grid;
    writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_Start) + "\n");

    float feedrate = calc_tower_feedrate_bambu(size_t(filament_id), e_flow, first_layer, false);
    if (force_slow ||
        (m_enable_tower_interface_features &&
         (layer_type == WipeTowerLayerType::Contact || layer_type == WipeTowerLayerType::Contact_UP)))
        feedrate = std::min(feedrate, 20.f * 60.f);

    const float avail_h = env_y1 - env_y0;
    if (!has_grid || avail_h < fill_width - WT_EPSILON) {
        WipeTower::ToolChangeResult empty_res = construct_tcr(writer, false, size_t(filament_id), true,
                                                              layer_type == WipeTowerLayerType::Contact);
        empty_res.layer_height   = extrusion_height;
        empty_res.is_bed_contact = first_layer;
        empty_res.end_retracted  = -1.f;
        m_current_tool    = saved_tool;
        m_perimeter_width = saved_width;
        m_layer_height    = saved_height;
        m_extrusion_flow  = saved_flow;
        return empty_res;
    }

    const float outer_w      = outer_wall_width_for_z_span(m_z_pos - extrusion_height, m_z_pos);
    const float fill_inset_x = inner_box_x_inset(fill_width, outer_w);
    WipeTower::box_coordinates fill_box(
        Vec2f(fill_inset_x, env_y0 + 0.5f * fill_width),
        std::max(1.f, m_wipe_tower_width - 2.f * fill_inset_x),
        std::max(0.f, avail_h - fill_width));

    const bool  toolchanges_on_layer = m_layer_info->toolchanges_depth() > WT_EPSILON;
    const float grid_depth           = spacing * float(n - 1);
    const float left                 = fill_box.lu.x();
    const float right                = fill_box.ru.x();
    writer.append(";--------------------\n"
                  "; CP EMPTY GRID START\n")
          .comment_with_value(" layer #", m_num_layer_changes + 1);

    const bool do_outside_entry = !first_layer &&
        (force_outside_entry || (layer_type == WipeTowerLayerType::Contact && m_enable_tower_interface_features));
    const bool do_interface_temp = !first_layer && m_enable_tower_interface_features &&
        layer_type == WipeTowerLayerType::Contact;
    const BambuWipeEntry solid_entry = resolve_bambu_solid_block_entry(
        m_current_tool, left, right, y_first, y_first + grid_depth, do_outside_entry);
    Vec2f initial_pos = solid_entry.start_pos;
    m_left_to_right   = solid_entry.is_left;
    bool up_to_down   = solid_entry.from_top;

    // Position the nozzle outside the tower before M109 and suspended pre-extrusion so we never drool onto the tower.
    writer.set_initial_position(initial_pos, m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);

    const bool is_outside_tower = solid_entry.is_left ? (initial_pos.x() < solid_entry.wall_x - WT_EPSILON)
                                                      : (initial_pos.x() > solid_entry.wall_x + WT_EPSILON);
    const int  base_temp        = first_layer ? m_filpar[m_current_tool].first_layer_temperature
                                              : m_filpar[m_current_tool].temperature;
    const int  interface_temp   = m_filpar[m_current_tool].interface_print_temperature;
    if (do_interface_temp && is_outside_tower) {
        if (interface_temp > 0 && interface_temp != base_temp) {
            writer.set_extruder_temp(interface_temp, true);
            if (m_enable_tower_interface_cooldown_during_tower)
                writer.set_extruder_temp(base_temp, false);
        }
    }
    if (m_semm && do_outside_entry && is_outside_tower && m_current_tool < m_filpar.size()) {
        // Same SEMM-only stationary pre-extrusion as tool_change_bambu(): multi-head machines must never
        // emit an E-only move outside the tower.
        const float pre_len = m_filpar[m_current_tool].tower_interface_pre_extrusion_length;
        if (pre_len > 0.f)
            writer.retract(-pre_len, 100.f);
    }

    for (int i = 0; i < n; ++i) {
        const float entry_edge_x = m_left_to_right ? left : right;
        const float target_x     = m_left_to_right ? right : left;
        if (i == 0 && is_outside_tower) {
            if (!m_semm) {
                // Full 1.0x flow with the same half-bore floor as toolchange_wipe_bambu(): the unsupported
                // entry must stay a solid bead, not be pulled into a hair by a reduced flow ratio.
                const float nozzle_d     = tool_nozzle_diameter(m_current_tool);
                const float fil_area     = (m_current_tool < m_filpar.size() && m_filpar[m_current_tool].filament_area > WT_EPSILON)
                                               ? m_filpar[m_current_tool].filament_area
                                               : filament_area();
                const float min_air_area = 0.50f * float(M_PI * 0.25) * nozzle_d * nozzle_d;
                const float entry_flow   = std::max(e_flow, (fil_area > WT_EPSILON) ? min_air_area / fil_area : 0.f);
                const float entry_speed  = std::min(feedrate, 18.f * 60.f);
                const float prev_entry_x = writer.x();
                writer.extrude_explicit(entry_edge_x, writer.y(), std::abs(entry_edge_x - prev_entry_x) * entry_flow,
                                        entry_speed, true, true);
            } else {
                const float entry_speed = std::min(feedrate, 20.f * 60.f);
                writer.extrude(entry_edge_x, writer.y(), entry_speed);
            }
        }
        writer.extrude(target_x, writer.y(), feedrate);
        if (i == n - 1) {
            writer.add_wipe_point(writer.pos()).add_wipe_point(Vec2f(entry_edge_x, writer.y()));
            break;
        }
        m_left_to_right = !m_left_to_right;
        writer.extrude(writer.x(), writer.y() + spacing * (up_to_down ? -1.f : 1.f), feedrate);
    }
    if (do_interface_temp && is_outside_tower && !m_enable_tower_interface_cooldown_during_tower &&
        interface_temp > 0 && interface_temp != base_temp) {
        writer.set_extruder_temp(base_temp, false);
    }
    writer.append("; CP EMPTY GRID END\n"
                  ";------------------\n\n");
    writer.append(";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Wipe_Tower_End) + "\n");

    if (!m_no_sparse_layers || toolchanges_on_layer || first_layer) {
        if (size_t(filament_id) < m_used_filament_length.size())
            m_used_filament_length[filament_id] += writer.get_and_reset_used_filament_length();
    }

    WipeTower::ToolChangeResult result = construct_tcr(writer, false, size_t(filament_id), true,
                                                       layer_type == WipeTowerLayerType::Contact);
    result.layer_height   = extrusion_height;
    result.is_bed_contact = first_layer;
    result.end_retracted  = result.extrusions.empty() ? -1.f : 0.f;

    m_current_tool    = saved_tool;
    m_perimeter_width = saved_width;
    m_layer_height    = saved_height;
    m_extrusion_flow  = saved_flow;
    return result;
}

void WipeTower2::plan_bambu_block_fills(int wall_filament)
{
    m_planned_block_fills.assign(m_plan.size(), {});
    if (m_plan.empty())
        return;

    const size_t saved_cur_layer_id = m_cur_layer_id;
    const int    first_printed_lid  = first_printed_layer_idx();

    auto is_dissimilar_fill = [&](int prev_cat, int prev_tool, int cur_fid) {
        if (cur_fid < 0)
            return false;
        if (prev_cat >= 0 && get_filament_category(cur_fid) != prev_cat)
            return true;
        if (prev_tool >= 0 && prev_tool != cur_fid &&
            size_t(prev_tool) < m_filpar.size() && size_t(cur_fid) < m_filpar.size() &&
            !m_filpar[prev_tool].material.empty() && !m_filpar[cur_fid].material.empty() &&
            !boost::iequals(m_filpar[prev_tool].material, m_filpar[cur_fid].material))
            return true;
        return false;
    };

    struct LayerSim
    {
        bool                           active = false;
        float                          layer_fallback_h = 0.f;
        int                            cur_tool_end = 0;
        int                            wall_idx_base = -1;
        std::unordered_map<int, float> cur_block_depth;
        std::unordered_map<int, char>  block_had_tc;
        std::unordered_map<int, int>   last_tc_tool_in_block;
        std::unordered_map<int, int>   cur_layer_block_cat;
    };

    std::vector<LayerSim> sims(m_plan.size());
    int cur_tool_scan = int(m_current_tool);
    for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
        const WipeTowerInfo &layer = m_plan[layer_id];
        LayerSim            &sim   = sims[layer_id];
        if (layer_is_skipped(layer_id) || layer.depth < m_perimeter_width - WT_EPSILON) {
            if (!layer.tool_changes.empty())
                cur_tool_scan = int(layer.tool_changes.back().new_tool);
            else if (!layer.local_z_tool_changes.empty())
                cur_tool_scan = int(layer.local_z_tool_changes.back().new_tool);
            sim.cur_tool_end = cur_tool_scan;
            continue;
        }

        sim.active           = true;
        m_cur_layer_id       = size_t(layer_id);
        sim.layer_fallback_h = (layer_id == first_printed_lid)
            ? std::max(layer_slab_height(layer_id, layer.height), layer.z - float(tower_bed_z()))
            : layer_slab_height(layer_id, layer.height);
        for (const WipeTowerBlock &blk : m_wipe_tower_blocks)
            sim.cur_block_depth[blk.block_key] = blk.start_depth;

        for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
            cur_tool_scan = int(tc.new_tool);
            WipeTowerBlock *block = get_block_by_category(get_block_key(int(tc.new_tool), layer_id), false);
            if (!block)
                return;
            WipeTowerBlock *old_block    = get_block_by_category(get_block_key(int(tc.old_tool), layer_id), false);
            const bool      do_ramming   = (tc.ramming_depth > WT_EPSILON) && tool_has_ramming(tc.old_tool) && (old_block != nullptr);
            const float     slab_height  = slab_height_for(int(tc.new_tool), layer_id, sim.layer_fallback_h);
            const bool      first_layer  = is_first_layer_for_slab(slab_height);
            const float     wipe_eff_w   = bambu_wipe_eff_width(tc.new_tool, first_layer);
            const float     wiping_depth = tc.required_depth - tc.ramming_depth;
            const float     wipe_box_h   = std::max(wipe_eff_w, wiping_depth);
            if (do_ramming)
                sim.cur_block_depth[old_block->block_key] += tc.ramming_depth;
            sim.cur_block_depth[block->block_key]      += wipe_box_h;
            sim.block_had_tc[block->block_key]          = 1;
            sim.last_tc_tool_in_block[block->block_key] = int(tc.new_tool);
            sim.cur_layer_block_cat[block->block_key]   = get_filament_category(int(tc.new_tool));
        });
        sim.cur_tool_end  = cur_tool_scan;
        sim.wall_idx_base = get_wall_filament_for_layer(layer, layer_id, wall_filament);
    }

    std::unordered_map<int, int>   block_last_printed_cat;
    std::unordered_map<int, int>   block_last_fill_cat;
    std::unordered_map<int, int>   block_last_fill_tool;
    std::unordered_map<int, float> block_last_fill_z;
    for (const WipeTowerBlock &blk : m_wipe_tower_blocks)
        block_last_fill_z[blk.block_key] = float(tower_bed_z());

    for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
        const WipeTowerInfo &layer = m_plan[layer_id];
        const LayerSim      &sim   = sims[layer_id];
        if (!sim.active)
            continue;

        m_cur_layer_id = size_t(layer_id);
        const int   cur_tool         = sim.cur_tool_end;
        const float layer_fallback_h = sim.layer_fallback_h;
        int         wall_idx         = sim.wall_idx_base;

        if (wall_idx == -1) {
            bool need_solid = std::any_of(m_wipe_tower_blocks.begin(), m_wipe_tower_blocks.end(),
                                          [layer_id](const WipeTowerBlock &b) {
                                              return b.layers_type[layer_id] != WipeTowerLayerType::Normal;
                                          });
            if (!need_solid) {
                for (const WipeTowerBlock &block : m_wipe_tower_blocks) {
                    if (layer_id < int(block.layer_reserved.size()) && block.layer_reserved[layer_id])
                        continue;
                    const float slab_h      = block.layer_heights.empty() ? layer_fallback_h : block.layer_heights[layer_id];
                    const bool  first_layer = is_first_layer_for_slab(slab_h);
                    const float planned_d   = block.start_depth + band_fill_depth(block, layer_id);
                    const auto  it_cd       = sim.cur_block_depth.find(block.block_key);
                    const float cur_d       = (it_cd != sim.cur_block_depth.end()) ? it_cd->second : block.start_depth;
                    if (planned_d - cur_d < tool_line_width(size_t(std::max(0, cur_tool))) - WT_EPSILON)
                        continue;
                    const auto it_prev_cat  = block_last_fill_cat.find(block.block_key);
                    const auto it_prev_tool = block_last_fill_tool.find(block.block_key);
                    const int  prev_cat     = (it_prev_cat != block_last_fill_cat.end()) ? it_prev_cat->second : -1;
                    const int  prev_tool    = (it_prev_tool != block_last_fill_tool.end()) ? it_prev_tool->second : -1;
                    if (!first_layer && (prev_cat >= 0 || prev_tool >= 0) && is_dissimilar_fill(prev_cat, prev_tool, cur_tool)) {
                        need_solid = true;
                        break;
                    }
                }
            }
            if (need_solid) {
                wall_idx = cur_tool;
            } else {
                for (const WipeTowerBlock &block : m_wipe_tower_blocks) {
                    if (layer_id < int(block.layer_reserved.size()) && block.layer_reserved[layer_id])
                        continue;
                    const int cur_cat = get_filament_category(cur_tool);
                    block_last_printed_cat[block.block_key] = cur_cat;
                    block_last_fill_cat[block.block_key]    = cur_cat;
                    block_last_fill_tool[block.block_key]   = cur_tool;
                    block_last_fill_z[block.block_key]      = layer.z;
                }
                continue;
            }
        }

        auto can_carry_band = [&](int filament_id, const WipeTowerBlock &blk, int probe_lid, int probe_wall_idx) {
            if (filament_id < 0)
                return false;
            const auto &psim       = sims[probe_lid];
            const auto &player     = m_plan[probe_lid];
            const bool  own_bucket = same_block_bucket(filament_id, blk.block_key);
            const bool  had_tc     = psim.block_had_tc.count(blk.block_key) != 0;
            bool        found      = false;
            for_each_layer_tc(player.local_z_tool_changes, player.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
                if (int(tc.new_tool) == filament_id)
                    found = true;
                else if ((!had_tc || own_bucket) && int(tc.old_tool) == filament_id)
                    found = true;
            });
            if (found)
                return true;
            return filament_id == probe_wall_idx;
        };

        auto can_defer_rear_fill = [&](const WipeTowerBlock &block, float cur_d, int prev_cat, int prev_tool, float last_z) -> bool {
            if (cur_d <= block.start_depth + WT_EPSILON || (prev_cat < 0 && prev_tool < 0))
                return false;
            float max_cur_d_along_span = cur_d;
            for (int next_lid = layer_id + 1; next_lid < int(m_plan.size()) && next_lid <= layer_id + 4; ++next_lid) {
                const LayerSim &nsim = sims[next_lid];
                if (!nsim.active)
                    continue;
                if (next_lid < int(block.layer_reserved.size()) && block.layer_reserved[next_lid])
                    continue;
                const auto  it_ncd       = nsim.cur_block_depth.find(block.block_key);
                const float n_cur_d      = (it_ncd != nsim.cur_block_depth.end()) ? it_ncd->second : block.start_depth;
                const float n_planned_d  = block.start_depth + band_fill_depth(block, next_lid);
                if (n_planned_d - n_cur_d < m_perimeter_width - WT_EPSILON)
                    return false;
                if (max_cur_d_along_span > n_cur_d + WT_EPSILON)
                    return false;

                const float span_h = m_plan[next_lid].z - last_z;
                if (span_h <= WT_EPSILON)
                    return false;

                const auto &nlayer = m_plan[next_lid];
                int         n_wall = (nsim.wall_idx_base != -1) ? nsim.wall_idx_base : nsim.cur_tool_end;
                std::vector<int> ncands;
                auto add_ncand = [&](int fid) {
                    if (fid >= 0 && same_block_bucket(fid, block.block_key) &&
                        std::find(ncands.begin(), ncands.end(), fid) == ncands.end())
                        ncands.push_back(fid);
                };
                if (nlayer.tool_changes.empty() && nlayer.local_z_tool_changes.empty()) {
                    add_ncand(nsim.cur_tool_end);
                } else {
                    add_ncand(int(nlayer.first_old_tool()));
                    for_each_layer_tc(nlayer.local_z_tool_changes, nlayer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
                        add_ncand(int(tc.old_tool));
                        add_ncand(int(tc.new_tool));
                    });
                }
                for (int cid : ncands) {
                    if (is_tpu_filament(cid) || is_dissimilar_fill(prev_cat, prev_tool, cid))
                        continue;
                    if (!can_carry_band(cid, block, next_lid, n_wall))
                        continue;
                    if (!filament_can_print_height(cid, span_h))
                        continue;
                    if (n_planned_d - n_cur_d < tool_line_width(size_t(cid)) - WT_EPSILON)
                        continue;
                    return true;
                }
                max_cur_d_along_span = std::max(max_cur_d_along_span, n_cur_d);
            }
            return false;
        };

        for (const WipeTowerBlock &block : m_wipe_tower_blocks) {
            if (layer_id < int(block.layer_reserved.size()) && block.layer_reserved[layer_id])
                continue;
            const auto  it_cd         = sim.cur_block_depth.find(block.block_key);
            const float cur_d         = (it_cd != sim.cur_block_depth.end()) ? it_cd->second : block.start_depth;
            const float planned_depth = block.start_depth + band_fill_depth(block, layer_id);
            if (planned_depth - cur_d < m_perimeter_width - WT_EPSILON) {
                if (const auto it_tc = sim.last_tc_tool_in_block.find(block.block_key); it_tc != sim.last_tc_tool_in_block.end()) {
                    block_last_fill_cat[block.block_key]  = get_filament_category(it_tc->second);
                    block_last_fill_tool[block.block_key] = it_tc->second;
                }
                block_last_fill_z[block.block_key] = layer.z;
                continue;
            }

            const auto it_prev_cat  = block_last_fill_cat.find(block.block_key);
            const auto it_prev_tool = block_last_fill_tool.find(block.block_key);
            const int  prev_cat     = (it_prev_cat != block_last_fill_cat.end()) ? it_prev_cat->second : -1;
            const int  prev_tool    = (it_prev_tool != block_last_fill_tool.end()) ? it_prev_tool->second : -1;

            bool block_solid = block.layers_type[layer_id] == WipeTowerLayerType::Contact ||
                               block.layers_type[layer_id] == WipeTowerLayerType::Contact_UP ||
                               block.layers_type[layer_id] == WipeTowerLayerType::Solid;
            int finish_layer_filament = get_block_fill_filament(layer, layer_id, block, wall_idx, prev_cat);
            const float blk_h = (layer_id < int(block.layer_heights.size()) && block.layer_heights[layer_id] > WT_EPSILON)
                ? block.layer_heights[layer_id] : layer_fallback_h;
            if (finish_layer_filament < 0) {
                for_each_layer_tc(layer.local_z_tool_changes, layer.tool_changes, [&](const WipeTowerInfo::ToolChange &tc) {
                    if (finish_layer_filament < 0 && filament_can_print_height(int(tc.new_tool), blk_h))
                        finish_layer_filament = int(tc.new_tool);
                });
                if (finish_layer_filament < 0 && wall_idx >= 0)
                    finish_layer_filament = wall_idx;
            }
            if (finish_layer_filament < 0)
                continue;

            if (!can_carry_band(finish_layer_filament, block, layer_id, wall_idx)) {
                const bool same_bucket_only = merged_fill_active();
                auto       may_fill         = [&](int fid) {
                    return !same_bucket_only || same_block_bucket(fid, block.block_key);
                };
                int fallback = -1;
                for (const auto &tc : layer.tool_changes)
                    if (filament_can_print_height(int(tc.new_tool), blk_h) && may_fill(int(tc.new_tool))) {
                        fallback = int(tc.new_tool);
                        break;
                    }
                if (fallback < 0) {
                    for (const auto &tc : layer.local_z_tool_changes)
                        if (filament_can_print_height(int(tc.new_tool), blk_h) && may_fill(int(tc.new_tool))) {
                            fallback = int(tc.new_tool);
                            break;
                        }
                }
                if (fallback < 0 && can_carry_band(wall_idx, block, layer_id, wall_idx) && may_fill(wall_idx))
                    fallback = wall_idx;
                if (fallback < 0 && !layer.tool_changes.empty() && may_fill(int(layer.tool_changes.back().new_tool)))
                    fallback = int(layer.tool_changes.back().new_tool);
                if (fallback < 0 && !layer.local_z_tool_changes.empty() && may_fill(int(layer.local_z_tool_changes.back().new_tool)))
                    fallback = int(layer.local_z_tool_changes.back().new_tool);
                if (fallback < 0) {
                    for (const auto &tc : layer.tool_changes)
                        if (filament_can_print_height(int(tc.new_tool), blk_h)) {
                            fallback = int(tc.new_tool);
                            break;
                        }
                    if (fallback < 0) {
                        for (const auto &tc : layer.local_z_tool_changes)
                            if (filament_can_print_height(int(tc.new_tool), blk_h)) {
                                fallback = int(tc.new_tool);
                                break;
                            }
                    }
                    if (fallback < 0 && can_carry_band(wall_idx, block, layer_id, wall_idx))
                        fallback = wall_idx;
                    if (fallback < 0 && !layer.tool_changes.empty())
                        fallback = int(layer.tool_changes.back().new_tool);
                    if (fallback < 0 && !layer.local_z_tool_changes.empty())
                        fallback = int(layer.local_z_tool_changes.back().new_tool);
                    if (fallback >= 0) {
                        const auto it_support_cat     = block_last_printed_cat.find(block.block_key);
                        const bool dissimilar_support = (it_support_cat != block_last_printed_cat.end())
                            ? (get_filament_category(fallback) != it_support_cat->second)
                            : !same_block_bucket(fallback, block.block_key);
                        if (m_semm || dissimilar_support)
                            block_solid = true;
                    }
                }
                if (fallback < 0)
                    continue;
                finish_layer_filament = fallback;
            }

            if (planned_depth - cur_d < tool_line_width(size_t(finish_layer_filament)) - WT_EPSILON) {
                if (const auto it_tc = sim.last_tc_tool_in_block.find(block.block_key); it_tc != sim.last_tc_tool_in_block.end()) {
                    block_last_fill_cat[block.block_key]  = get_filament_category(it_tc->second);
                    block_last_fill_tool[block.block_key] = it_tc->second;
                }
                block_last_fill_z[block.block_key] = layer.z;
                continue;
            }

            const bool first_layer          = is_first_layer_for_slab(blk_h);
            const bool dissimilar_rear_fill = !first_layer && (prev_cat >= 0 || prev_tool >= 0) &&
                                              is_dissimilar_fill(prev_cat, prev_tool, finish_layer_filament);
            if (dissimilar_rear_fill &&
                can_defer_rear_fill(block, cur_d, prev_cat, prev_tool, block_last_fill_z[block.block_key])) {
                PlannedBlockFill deferred_fill;
                deferred_fill.active   = false;
                deferred_fill.deferred = true;
                m_planned_block_fills[layer_id][block.block_key] = deferred_fill;
                continue;
            }

            if (dissimilar_rear_fill)
                block_solid = true;

            const bool allow_portals = (m_use_gap_wall || m_enable_tower_interface_features);
            const bool is_contact    = (block.layers_type[layer_id] == WipeTowerLayerType::Contact);
            bool       use_outside   = false;
            int        portal_layers = 1;
            if (!first_layer && allow_portals) {
                if (is_contact && m_enable_tower_interface_features) {
                    use_outside   = true;
                    portal_layers = 4;
                } else if (dissimilar_rear_fill) {
                    use_outside   = true;
                    portal_layers = 1;
                }
            }

            float fill_h_override = 0.f;
            if (!first_layer) {
                const float span_h = layer.z - block_last_fill_z[block.block_key];
                if (span_h > blk_h + WT_EPSILON && filament_can_print_height(finish_layer_filament, span_h))
                    fill_h_override = span_h;
            }

            PlannedBlockFill pfill;
            pfill.filament_id       = finish_layer_filament;
            pfill.active            = true;
            pfill.use_solid         = block_solid;
            pfill.slow_solid        = m_enable_tower_interface_features &&
                                      (is_contact || block.layers_type[layer_id] == WipeTowerLayerType::Contact_UP);
            pfill.use_outside_entry = use_outside;
            pfill.portal_layers     = portal_layers;
            pfill.fill_height       = fill_h_override;
            m_planned_block_fills[layer_id][block.block_key] = pfill;

            block_last_fill_cat[block.block_key]  = get_filament_category(finish_layer_filament);
            block_last_fill_tool[block.block_key] = finish_layer_filament;
            block_last_fill_z[block.block_key]    = layer.z;
        }

        for (const auto &kv : sim.cur_layer_block_cat)
            block_last_printed_cat[kv.first] = kv.second;
        for (const auto &kv : m_planned_block_fills[layer_id]) {
            if (kv.second.active && sim.cur_layer_block_cat.find(kv.first) == sim.cur_layer_block_cat.end())
                block_last_printed_cat[kv.first] = get_filament_category(kv.second.filament_id);
        }
    }

    m_cur_layer_id = saved_cur_layer_id;
}

void WipeTower2::plan_tower_bambu()
{
    m_internal_rotation = 0.f;
    m_y_shift           = 0.f;
    m_extra_spacing     = 1.f;
    m_wipe_tower_height = m_plan.empty() ? 0.f : m_plan.back().z;
    build_effective_filament_categories();

    // Recompute active nozzle extremes and planning perimeter width strictly from tools actually used
    // in m_plan (so an unused 0.8 mm extruder slot never over-insets usable wipe width).
    {
        std::vector<unsigned char> used_tools(m_filpar.size(), 0);
        auto mark_tool = [&](unsigned int t) {
            if (size_t(t) < used_tools.size())
                used_tools[t] = 1;
        };
        mark_tool(static_cast<unsigned int>(m_current_tool));
        for (const auto &layer : m_plan) {
            for (const auto &tc : layer.local_z_tool_changes) {
                mark_tool(tc.old_tool);
                mark_tool(tc.new_tool);
            }
            for (const auto &tc : layer.tool_changes) {
                mark_tool(tc.old_tool);
                mark_tool(tc.new_tool);
            }
        }
        float used_min_d = 0.f;
        float used_max_d = 0.f;
        float used_max_w = 0.f;
        for (size_t t = 0; t < used_tools.size(); ++t) {
            if (!used_tools[t])
                continue;
            const float d = m_filpar[t].nozzle_diameter;
            if (d <= WT_EPSILON)
                continue;
            used_min_d = used_min_d <= WT_EPSILON ? d : std::min(used_min_d, d);
            used_max_d = std::max(used_max_d, d);
            used_max_w = std::max(used_max_w, tower_line_width_for_diameter(d));
        }
        if (used_max_d > WT_EPSILON) {
            m_min_nozzle_diameter  = used_min_d;
            m_max_nozzle_diameter  = used_max_d;
            m_plan_perimeter_width = used_max_w;
            m_mixed_diameter       = used_max_d > used_min_d + WT_EPSILON;
        }
        m_used_tools_in_plan = std::move(used_tools);
    }

    if (m_min_nozzle_diameter > 0.f)
        m_perimeter_width = tower_line_width_for_diameter(m_min_nozzle_diameter);

    if (m_wipe_tower_brim_width < 0.f)
        m_wipe_tower_brim_width = WipeTower::get_auto_brim_by_height(m_wipe_tower_height);

    plan_tower_ladder();
    plan_merged_slabs();

    const int foundation_layer = first_printed_layer_idx();

    // Update each toolchange depth using the planned slab heights before building blocks.
    for (int idx = 0; idx < int(m_plan.size()); ++idx) {
        for (auto &tc : m_plan[idx].local_z_tool_changes)
            tc = make_toolchange_bambu(tc.old_tool, tc.new_tool, m_plan[idx].height, tc.wipe_volume, idx);
        for (auto &tc : m_plan[idx].tool_changes)
            tc = make_toolchange_bambu(tc.old_tool, tc.new_tool, m_plan[idx].height, tc.wipe_volume, idx);
    }

    if (m_wall_type == (int)wtwRib) {
        generate_wipe_tower_blocks(false);
        const float raw_depth = std::accumulate(m_wipe_tower_blocks.begin(), m_wipe_tower_blocks.end(), 0.f,
                                                [](float a, const WipeTowerBlock &t) { return a + t.depth; }) + 2.f * outer_wall_half_width();
        float square_width = align_ceil(std::sqrt(std::max(1.f, raw_depth) * m_wipe_tower_width), m_perimeter_width);
        square_width       = std::max(square_width, std::max(10.f, 6.f * plan_width()));
        m_wipe_tower_width = square_width;
        for (int idx = 0; idx < int(m_plan.size()); ++idx) {
            for (auto &tc : m_plan[idx].local_z_tool_changes)
                tc = make_toolchange_bambu(tc.old_tool, tc.new_tool, m_plan[idx].height, tc.wipe_volume, idx);
            for (auto &tc : m_plan[idx].tool_changes)
                tc = make_toolchange_bambu(tc.old_tool, tc.new_tool, m_plan[idx].height, tc.wipe_volume, idx);
        }
    }

    generate_wipe_tower_blocks(true);

    float max_depth = 0.f;
    for (const auto &block : m_wipe_tower_blocks)
        max_depth += block.depth;

    const float min_wipe_tower_depth = WipeTower::get_limit_depth_by_height(m_wipe_tower_height);

    if (max_depth + EPSILON < min_wipe_tower_depth) {
        if (m_wall_type == (int)wtwRib)
            m_rib_length = std::max(m_rib_length, min_wipe_tower_depth * float(std::sqrt(2.0)));
        else if (max_depth > WT_EPSILON)
            m_extra_spacing = std::max(min_wipe_tower_depth / max_depth, m_extra_spacing);
    }

    for (int idx = 0; idx < int(m_plan.size()); ++idx) {
        auto &info = m_plan[idx];
        info.extra_spacing = (idx == foundation_layer) ? 1.f : m_extra_spacing;
        if (!m_semm) {
            if (idx != foundation_layer && info.extra_spacing > 1.f + WT_EPSILON) {
                for (auto &tc : info.local_z_tool_changes)
                    tc = make_toolchange_bambu(tc.old_tool, tc.new_tool, info.height, tc.wipe_volume, idx, info.extra_spacing);
                for (auto &tc : info.tool_changes)
                    tc = make_toolchange_bambu(tc.old_tool, tc.new_tool, info.height, tc.wipe_volume, idx, info.extra_spacing);
            }
        } else {
            auto scale_tc = [&](WipeTowerInfo::ToolChange &tc) {
                const float factor  = info.extra_spacing;
                const float wipe_d  = std::max(0.f, tc.required_depth - tc.ramming_depth) * factor;
                const float ram_d   = tc.ramming_depth * factor;
                tc.required_depth   = wipe_d + ram_d;
                tc.ramming_depth    = ram_d;
                tc.wiping_depth     = wipe_d;
            };
            for (auto &tc : info.local_z_tool_changes)
                scale_tc(tc);
            for (auto &tc : info.tool_changes)
                scale_tc(tc);
        }
    }

    update_all_layer_depth(max_depth);
    plan_merged_block_fill();
    plan_merged_outer_wall();
    build_wall_layer_mapping();
    audit_merged_slabs();

    const float diagonal = std::sqrt(m_wipe_tower_depth * m_wipe_tower_depth + m_wipe_tower_width * m_wipe_tower_width);
    m_rib_length         = std::max(diagonal, std::max(m_rib_length, diagonal) + m_extra_rib_length);
    m_rib_width          = std::min(m_rib_width, std::min(m_wipe_tower_depth, m_wipe_tower_width) / 2.f);
}

void WipeTower2::generate_bambu(std::vector<std::vector<WipeTower::ToolChangeResult>> &result,
                                std::vector<std::vector<WipeTower::ToolChangeResult>> &local_z_result)
{
    if (m_plan.empty())
        return;

    m_wipe_tower_height = m_plan.back().z;
    std::fill(m_tool_appeared.begin(), m_tool_appeared.end(), 0);

    for (const auto &layer : m_plan) {
        if (!layer.local_z_tool_changes.empty() || !layer.tool_changes.empty()) {
            m_current_tool = layer.first_old_tool();
            break;
        }
    }
    if (m_current_tool < m_tool_appeared.size())
        m_tool_appeared[m_current_tool] = 1;

    plan_tower_bambu();
    std::fill(m_tool_appeared.begin(), m_tool_appeared.end(), 0);
    if (m_current_tool < m_tool_appeared.size())
        m_tool_appeared[m_current_tool] = 1;

    m_layer_info        = m_plan.begin();
    m_current_height    = 0.f;
    m_first_tower_layer = true;
    m_num_layer_changes = 0;
    m_num_tool_changes  = 0;

    m_used_filament_length.assign(m_used_filament_length.size(), 0.f);
    assert(m_used_filament_length_until_layer.empty());
    m_used_filament_length_until_layer.emplace_back(0.f, m_used_filament_length);
    m_old_temperature = -1;

    const int wall_filament = get_wall_filament_for_all_layer();
    plan_bambu_block_fills(wall_filament);
    m_wall_skip_points.clear();
    if (m_use_gap_wall || m_enable_tower_interface_features)
        get_all_wall_skip_points(wall_filament);

    std::unordered_map<int, int> block_last_printed_cat;
    for (int layer_id = 0; layer_id < int(m_plan.size()); ++layer_id) {
        std::unordered_map<int, int> cur_layer_block_cat;
        m_layer_info = m_plan.begin() + ptrdiff_t(layer_id);
        const WipeTowerInfo &layer = m_plan[layer_id];
        reset_block_status();
        m_cur_layer_id = size_t(layer_id);
        set_layer(layer.z, layer_slab_height(layer_id, layer.height), 0, false, layer.z == m_plan.back().z);
        m_internal_rotation = 0.f;
        m_y_shift           = 0.f;

        if (layer_is_skipped(layer_id)) {
            if (!layer.tool_changes.empty())
                m_current_tool = layer.tool_changes.back().new_tool;
            else if (!layer.local_z_tool_changes.empty())
                m_current_tool = layer.local_z_tool_changes.back().new_tool;
            for (WipeTowerBlock &block : m_wipe_tower_blocks)
                block.finish_depth[m_cur_layer_id] = m_cur_layer_id > 0 ? block.finish_depth[m_cur_layer_id - 1] :
                                                                          block.start_depth + block.depth;
            result.emplace_back();
            local_z_result.emplace_back();
            continue;
        }

        if (m_layer_info->depth < m_perimeter_width - WT_EPSILON) {
            if (!layer.tool_changes.empty())
                m_current_tool = layer.tool_changes.back().new_tool;
            else if (!layer.local_z_tool_changes.empty())
                m_current_tool = layer.local_z_tool_changes.back().new_tool;
            result.emplace_back();
            local_z_result.emplace_back();
            continue;
        }

        const float layer_total_depth = m_layer_info->depth + 2.f * outer_wall_half_width();
        if (m_wipe_tower_blocks.size() == 1 && m_wall_type != (int)wtwRib && !m_merged_slabs_active &&
            layer_total_depth < m_wipe_tower_depth - WT_EPSILON) {
            m_y_shift = 0.5f * (m_wipe_tower_depth - layer_total_depth);
        }

        std::vector<WipeTower::ToolChangeResult> layer_result;
        std::vector<WipeTower::ToolChangeResult> local_z_layer_result;

        WipeTower::ToolChangeResult finish_layer_tcr;
        int        wall_idx          = get_wall_filament_for_layer(layer, layer_id, wall_filament);
        const bool wall_reserved     = size_t(layer_id) < m_wall_reserved.size() && m_wall_reserved[layer_id] != 0;
        const bool extrude_outer_wall = !wall_reserved;
        const float wall_height       = (size_t(layer_id) < m_wall_slab_height.size() && m_wall_slab_height[layer_id] > 0.f) ?
                                        m_wall_slab_height[layer_id] : m_layer_height;

        if (wall_idx == -1) {
            bool need_solid = std::any_of(m_wipe_tower_blocks.begin(), m_wipe_tower_blocks.end(),
                                          [&](const WipeTowerBlock &b) { return b.layers_type[m_cur_layer_id] != WipeTowerLayerType::Normal; });
            if (!need_solid && m_cur_layer_id < m_planned_block_fills.size()) {
                need_solid = std::any_of(m_planned_block_fills[m_cur_layer_id].begin(),
                                         m_planned_block_fills[m_cur_layer_id].end(),
                                         [](const auto &kv) { return kv.second.active && kv.second.use_solid; });
            }
            if (need_solid) {
                wall_idx = int(m_current_tool);
            } else {
                finish_layer_tcr = finish_layer_bambu(extrude_outer_wall, layer.extruder_fill, true, wall_height, wall_reserved);
                const bool dense_fill = m_merged_slabs_active && layer.extruder_fill && m_adhesion && is_first_layer_for_slab(m_layer_height);
                for (WipeTowerBlock &block : m_wipe_tower_blocks) {
                    block.finish_depth[m_cur_layer_id] = (!dense_fill || block.layer_reserved[m_cur_layer_id])
                        ? block.start_depth : block.start_depth + band_fill_depth(block, int(m_cur_layer_id));
                    if (!block.layer_reserved[m_cur_layer_id])
                        cur_layer_block_cat[block.block_key] = get_filament_category(int(m_current_tool));
                }
            }
        }

        int insert_local_z_finish_layer_idx = -1;
        for (int j = 0; j < int(layer.local_z_tool_changes.size()); ++j) {
            const WipeTowerInfo::ToolChange &local_z_tc = layer.local_z_tool_changes[j];
            if (m_current_tool != local_z_tc.old_tool)
                m_current_tool = local_z_tc.old_tool;
            if (j == 0 && int(local_z_tc.old_tool) == wall_idx && !this->layer_finished())
                finish_layer_tcr = finish_layer_bambu(extrude_outer_wall, false, false, wall_height, wall_reserved);

            const auto *blk      = get_block_by_category(get_block_key(int(local_z_tc.new_tool), int(m_cur_layer_id)), false);
            const bool  solid_tc = m_enable_tower_interface_features && blk &&
                                   blk->layers_type[m_cur_layer_id] == WipeTowerLayerType::Contact;
            m_active_local_z_tool_change = &local_z_tc;
            local_z_layer_result.emplace_back(tool_change_bambu(local_z_tc.new_tool, solid_tc, false, &local_z_tc));
            m_active_local_z_tool_change = nullptr;
            if (blk)
                cur_layer_block_cat[blk->block_key] = get_filament_category(int(local_z_tc.new_tool));
            if (!(j == 0 && int(local_z_tc.old_tool) == wall_idx) && wall_idx != -1 && !this->layer_finished() &&
                int(local_z_tc.new_tool) == wall_idx) {
                finish_layer_tcr                = finish_layer_bambu(extrude_outer_wall, false, false, wall_height, wall_reserved);
                insert_local_z_finish_layer_idx = j;
            }
        }

        int insert_finish_layer_idx = -1;
        for (int i = 0; i < int(layer.tool_changes.size()); ++i) {
            const auto &tc = layer.tool_changes[i];
            if (m_current_tool != tc.old_tool)
                m_current_tool = tc.old_tool;
            if (i == 0 && int(tc.old_tool) == wall_idx && !this->layer_finished())
                finish_layer_tcr = finish_layer_bambu(extrude_outer_wall, false, false, wall_height, wall_reserved);

            const auto *blk      = get_block_by_category(get_block_key(int(tc.new_tool), int(m_cur_layer_id)), false);
            const bool  solid_tc = m_enable_tower_interface_features && blk &&
                                   blk->layers_type[m_cur_layer_id] == WipeTowerLayerType::Contact;
            layer_result.emplace_back(tool_change_bambu(tc.new_tool, solid_tc, false, &tc));
            if (blk)
                cur_layer_block_cat[blk->block_key] = get_filament_category(int(tc.new_tool));

            if (!(i == 0 && int(tc.old_tool) == wall_idx) && !this->layer_finished() && int(tc.new_tool) == wall_idx) {
                finish_layer_tcr        = finish_layer_bambu(extrude_outer_wall, false, false, wall_height, wall_reserved);
                insert_finish_layer_idx = i;
            }
        }

        if (wall_idx != -1) {
            if (!this->layer_finished()) {
                // Attach finish_layer to wall_idx when no TC switched to it.
                const size_t prev_tool = m_current_tool;
                m_current_tool         = size_t(wall_idx);
                finish_layer_tcr       = finish_layer_bambu(extrude_outer_wall, false, false, wall_height, wall_reserved);
                m_current_tool         = prev_tool;
            }

            for (WipeTowerBlock &block : m_wipe_tower_blocks) {
                if (block.layer_reserved[m_cur_layer_id]) {
                    block.finish_depth[m_cur_layer_id] = block.start_depth;
                    continue;
                }
                const float planned_depth = block.start_depth + band_fill_depth(block, int(m_cur_layer_id));
                block.finish_depth[m_cur_layer_id] = m_merged_slabs_active ? std::min(block.cur_depth, planned_depth) :
                                                                             block.start_depth + block.depth;
                if (planned_depth - block.cur_depth < m_perimeter_width - WT_EPSILON)
                    continue;

                bool block_solid = block.layers_type[m_cur_layer_id] == WipeTowerLayerType::Contact ||
                                   block.layers_type[m_cur_layer_id] == WipeTowerLayerType::Contact_UP ||
                                   block.layers_type[m_cur_layer_id] == WipeTowerLayerType::Solid;
                bool  block_force_outside = false;
                bool  block_force_slow    = false;
                float block_fill_height   = 0.f;
                int   finish_layer_filament = -1;
                if (m_cur_layer_id < m_planned_block_fills.size()) {
                    const auto it_pf = m_planned_block_fills[m_cur_layer_id].find(block.block_key);
                    if (it_pf != m_planned_block_fills[m_cur_layer_id].end()) {
                        if (it_pf->second.deferred)
                            continue;
                        if (it_pf->second.active) {
                            finish_layer_filament = it_pf->second.filament_id;
                            block_solid           = it_pf->second.use_solid;
                            block_force_outside   = it_pf->second.use_outside_entry;
                            block_force_slow      = it_pf->second.slow_solid;
                            block_fill_height     = it_pf->second.fill_height;
                        }
                    }
                }
                if (finish_layer_filament < 0)
                    finish_layer_filament = get_block_fill_filament(layer, int(m_cur_layer_id), block, wall_idx);
                if (finish_layer_filament < 0) {
                    for (const auto &tcr : layer_result)
                        if (filament_can_print_height(tcr.new_tool, block.layer_heights[m_cur_layer_id])) {
                            finish_layer_filament = tcr.new_tool;
                            break;
                        }
                    if (finish_layer_filament < 0) {
                        for (const auto &tcr : local_z_layer_result)
                            if (filament_can_print_height(tcr.new_tool, block.layer_heights[m_cur_layer_id])) {
                                finish_layer_filament = tcr.new_tool;
                                break;
                            }
                    }
                    if (finish_layer_filament < 0 && wall_idx >= 0)
                        finish_layer_filament = wall_idx;
                }
                if (finish_layer_filament < 0)
                    continue;

                auto can_carry_band = [&](int filament_id) {
                    if (filament_id < 0)
                        return false;
                    if (std::any_of(layer_result.begin(), layer_result.end(),
                                    [filament_id](const WipeTower::ToolChangeResult &tcr) { return tcr.new_tool == filament_id; }))
                        return true;
                    const bool own_bucket = same_block_bucket(filament_id, block.block_key);
                    if ((block.last_filament_change_id == -1 || own_bucket) &&
                        std::any_of(layer_result.begin(), layer_result.end(),
                                    [filament_id](const WipeTower::ToolChangeResult &tcr) { return tcr.initial_tool == filament_id; }))
                        return true;
                    if (std::any_of(local_z_layer_result.begin(), local_z_layer_result.end(),
                                    [filament_id](const WipeTower::ToolChangeResult &tcr) { return tcr.new_tool == filament_id; }))
                        return true;
                    if ((block.last_filament_change_id == -1 || own_bucket) &&
                        std::any_of(local_z_layer_result.begin(), local_z_layer_result.end(),
                                    [filament_id](const WipeTower::ToolChangeResult &tcr) { return tcr.initial_tool == filament_id; }))
                        return true;
                    return this->layer_finished() && finish_layer_tcr.new_tool == filament_id;
                };
                if (!can_carry_band(finish_layer_filament)) {
                    const bool same_bucket_only = merged_fill_active();
                    auto       may_fill         = [&](int fid) {
                        return !same_bucket_only || same_block_bucket(fid, block.block_key);
                    };
                    int fallback = -1;
                    for (const auto &tcr : layer_result)
                        if (filament_can_print_height(tcr.new_tool, block.layer_heights[m_cur_layer_id]) && may_fill(tcr.new_tool)) {
                            fallback = tcr.new_tool;
                            break;
                        }
                    if (fallback < 0) {
                        for (const auto &tcr : local_z_layer_result)
                            if (filament_can_print_height(tcr.new_tool, block.layer_heights[m_cur_layer_id]) && may_fill(tcr.new_tool)) {
                                fallback = tcr.new_tool;
                                break;
                            }
                    }
                    if (fallback < 0 && can_carry_band(wall_idx) && may_fill(wall_idx))
                        fallback = wall_idx;
                    if (fallback < 0 && !layer_result.empty() && may_fill(layer_result.back().new_tool))
                        fallback = layer_result.back().new_tool;
                    if (fallback < 0 && !local_z_layer_result.empty() && may_fill(local_z_layer_result.back().new_tool))
                        fallback = local_z_layer_result.back().new_tool;
                    if (fallback < 0) {
                        for (const auto &tcr : layer_result)
                            if (filament_can_print_height(tcr.new_tool, block.layer_heights[m_cur_layer_id])) {
                                fallback = tcr.new_tool;
                                break;
                            }
                        if (fallback < 0) {
                            for (const auto &tcr : local_z_layer_result)
                                if (filament_can_print_height(tcr.new_tool, block.layer_heights[m_cur_layer_id])) {
                                    fallback = tcr.new_tool;
                                    break;
                                }
                        }
                        if (fallback < 0 && can_carry_band(wall_idx))
                            fallback = wall_idx;
                        if (fallback < 0 && !layer_result.empty())
                            fallback = layer_result.back().new_tool;
                        if (fallback < 0 && !local_z_layer_result.empty())
                            fallback = local_z_layer_result.back().new_tool;
                        if (fallback >= 0) {
                            const auto it_support_cat = block_last_printed_cat.find(block.block_key);
                            const bool dissimilar_support = (it_support_cat != block_last_printed_cat.end())
                                ? (get_filament_category(fallback) != it_support_cat->second)
                                : !same_block_bucket(fallback, block.block_key);
                            if (m_semm || dissimilar_support)
                                block_solid = true;
                        }
                    }
                    if (fallback < 0)
                        continue;
                    finish_layer_filament = fallback;
                }

                if (planned_depth - block.cur_depth < tool_line_width(size_t(finish_layer_filament)) - WT_EPSILON)
                    continue;

                WipeTower::ToolChangeResult finish_block_tcr = block_solid
                    ? finish_block_solid_bambu(block, finish_layer_filament, layer.extruder_fill, block.layers_type[m_cur_layer_id],
                                               block_force_outside, block_force_slow)
                    : finish_block_bambu(block, finish_layer_filament, layer.extruder_fill, block_fill_height);
                if (cur_layer_block_cat.find(block.block_key) == cur_layer_block_cat.end())
                    cur_layer_block_cat[block.block_key] = get_filament_category(finish_layer_filament);

                if (m_merged_slabs_active) {
                    const bool dense_fill = block_solid || (m_adhesion && is_first_layer_for_slab(block.layer_heights[m_cur_layer_id]));
                    block.finish_depth[m_cur_layer_id] = dense_fill ? planned_depth : std::min(block.cur_depth, planned_depth);
                } else {
                    block.finish_depth[m_cur_layer_id] = block_solid ? (block.start_depth + block.depth) : block.cur_depth;
                }

                bool has_inserted = false;
                {
                    auto fc_iter = std::find_if(layer_result.begin(), layer_result.end(),
                                                [&](const WipeTower::ToolChangeResult &item) { return item.new_tool == finish_layer_filament; });
                    if (fc_iter != layer_result.end()) {
                        *fc_iter     = merge_tcr_bambu(*fc_iter, finish_block_tcr);
                        has_inserted = true;
                    }
                }
                const bool own_bucket_fill = same_block_bucket(finish_layer_filament, block.block_key);
                if ((block.last_filament_change_id == -1 || own_bucket_fill) && !has_inserted) {
                    auto nc_iter = std::find_if(layer_result.begin(), layer_result.end(),
                                                [&](const WipeTower::ToolChangeResult &item) { return item.initial_tool == finish_layer_filament; });
                    if (nc_iter != layer_result.end()) {
                        *nc_iter       = merge_tcr_bambu(finish_block_tcr, *nc_iter);
                        nc_iter->force_travel = true;
                        has_inserted   = true;
                    }
                }
                if (!has_inserted) {
                    auto lz_iter = std::find_if(local_z_layer_result.begin(), local_z_layer_result.end(),
                                                [&](const WipeTower::ToolChangeResult &item) { return item.new_tool == finish_layer_filament; });
                    if (lz_iter != local_z_layer_result.end()) {
                        *lz_iter     = merge_tcr_bambu(*lz_iter, finish_block_tcr);
                        has_inserted = true;
                    }
                }
                if ((block.last_filament_change_id == -1 || own_bucket_fill) && !has_inserted) {
                    auto lz_nc_iter = std::find_if(local_z_layer_result.begin(), local_z_layer_result.end(),
                                                   [&](const WipeTower::ToolChangeResult &item) {
                                                       return item.initial_tool == finish_layer_filament;
                                                   });
                    if (lz_nc_iter != local_z_layer_result.end()) {
                        *lz_nc_iter              = merge_tcr_bambu(finish_block_tcr, *lz_nc_iter);
                        lz_nc_iter->force_travel = true;
                        has_inserted             = true;
                    }
                }
                if (!has_inserted && is_valid_gcode(finish_block_tcr.gcode)) {
                    if (this->layer_finished() && finish_layer_tcr.new_tool == finish_layer_filament) {
                        if (finish_layer_tcr.extrusions.empty())
                            finish_layer_tcr = std::move(finish_block_tcr);
                        else
                            finish_layer_tcr = merge_tcr_bambu(finish_layer_tcr, finish_block_tcr);
                    } else {
                        BOOST_LOG_TRIVIAL(error) << "WipeTower2: no visit on layer " << m_cur_layer_id
                                                 << " can carry band " << block.block_key << " of filament " << finish_layer_filament;
                    }
                }
            }
        }

        if (is_valid_gcode(finish_layer_tcr.gcode) && !finish_layer_tcr.extrusions.empty()) {
            if (insert_finish_layer_idx >= 0 && insert_finish_layer_idx < int(layer_result.size())) {
                layer_result[insert_finish_layer_idx] = merge_tcr_bambu(layer_result[insert_finish_layer_idx], finish_layer_tcr, true);
            } else if (insert_local_z_finish_layer_idx >= 0 && insert_local_z_finish_layer_idx < int(local_z_layer_result.size())) {
                local_z_layer_result[insert_local_z_finish_layer_idx] =
                    merge_tcr_bambu(local_z_layer_result[insert_local_z_finish_layer_idx], finish_layer_tcr, true);
            } else if (layer_result.empty() && local_z_layer_result.empty()) {
                layer_result.emplace_back(std::move(finish_layer_tcr));
            } else if (!local_z_layer_result.empty() && local_z_layer_result[0].initial_tool == finish_layer_tcr.new_tool) {
                local_z_layer_result[0]              = merge_tcr_bambu(finish_layer_tcr, local_z_layer_result[0]);
                local_z_layer_result[0].force_travel = true;
            } else if (!layer_result.empty() && layer_result[0].initial_tool == finish_layer_tcr.new_tool) {
                layer_result[0]              = merge_tcr_bambu(finish_layer_tcr, layer_result[0]);
                layer_result[0].force_travel = true;
            } else {
                auto it_tc = std::find_if(layer_result.begin(), layer_result.end(),
                                          [&](const WipeTower::ToolChangeResult &item) { return item.new_tool == finish_layer_tcr.new_tool; });
                if (it_tc != layer_result.end()) {
                    *it_tc = merge_tcr_bambu(*it_tc, finish_layer_tcr, true);
                } else {
                    auto it_lz = std::find_if(local_z_layer_result.begin(), local_z_layer_result.end(),
                                              [&](const WipeTower::ToolChangeResult &item) {
                                                  return item.new_tool == finish_layer_tcr.new_tool;
                                              });
                    if (it_lz != local_z_layer_result.end()) {
                        *it_lz = merge_tcr_bambu(*it_lz, finish_layer_tcr, true);
                    } else if (layer_result.empty() && finish_layer_tcr.new_tool == int(m_current_tool)) {
                        layer_result.emplace_back(std::move(finish_layer_tcr));
                    } else {
                        BOOST_LOG_TRIVIAL(error) << "WipeTower2: no visit on layer " << m_cur_layer_id
                                                 << " matches outer wall tool " << finish_layer_tcr.new_tool;
                    }
                }
            }
        }

        if (!layer_result.empty() || !local_z_layer_result.empty())
            m_first_tower_layer = false;

        for (const auto &kv : cur_layer_block_cat)
            block_last_printed_cat[kv.first] = kv.second;

        result.emplace_back(std::move(layer_result));
        local_z_result.emplace_back(std::move(local_z_layer_result));

        if (m_used_filament_length_until_layer.empty() || m_used_filament_length_until_layer.back().first != layer.z)
            m_used_filament_length_until_layer.emplace_back();
        m_used_filament_length_until_layer.back() = std::make_pair(layer.z, m_used_filament_length);
    }
}


// Processes vector m_plan and calls respective functions to generate G-code for the wipe tower
// Resulting ToolChangeResults are appended into vector "result"
void WipeTower2::generate(std::vector<std::vector<WipeTower::ToolChangeResult>> &result,
                          std::vector<std::vector<WipeTower::ToolChangeResult>> &local_z_result)
{
	if (m_plan.empty())
        return;

    if (m_use_bambu_blocks) {
        generate_bambu(result, local_z_result);
        return;
    }

    // The depth post-pass below simulates toolchanges; do not let it consume the "first appearance" flags
    // that drive the first-wipe extrusion compensation in the real generation.
    std::fill(m_tool_appeared.begin(), m_tool_appeared.end(), 0);

	plan_tower();
#if 1
    // The depth post-pass measures a single full-height layer; with mixed nozzle diameters the generation
    // runs sub-passes, so its measurement would be k times too large. The per-tool depth planned by
    // make_toolchange() is already correct, so skip the post-pass in that case.
    if (!m_mixed_diameter) {
        for (int i=0;i<5;++i) {
            save_on_last_wipe();
            plan_tower();
        }
    }
#endif

    // save_on_last_wipe() above simulates toolchanges; reset the flags so the real generation still
    // applies the first-appearance compensation.
    std::fill(m_tool_appeared.begin(), m_tool_appeared.end(), 0);

    m_rib_length = std::max({m_rib_length, sqrt(m_wipe_tower_depth * m_wipe_tower_depth + m_wipe_tower_width * m_wipe_tower_width)});
    m_rib_length += m_extra_rib_length;
    m_rib_length = std::max(0.f, m_rib_length);
    m_rib_width  = std::min(m_rib_width, std::min(m_wipe_tower_depth, m_wipe_tower_width) /
                                             2.f); // Ensure that the rib wall of the wipetower are attached to the infill.

    m_layer_info = m_plan.begin();
    m_current_height = 0.f;
    m_first_tower_layer = true;

    // we don't know which extruder to start with - we'll set it according to the first toolchange
    for (const auto& layer : m_plan) {
        if (!layer.tool_changes.empty() || !layer.local_z_tool_changes.empty()) {
            m_current_tool = layer.first_old_tool();
            break;
        }
    }

    // The initial tool already printed on this plate (it was primed by the start G-code), so its first
    // re-selection in the tower is not a "first appearance". Without this, the toolchange that switches
    // back to the starting tool adds the ooze compensation on a nozzle that is already primed.
    if (m_current_tool < m_tool_appeared.size())
        m_tool_appeared[m_current_tool] = 1;

    m_used_filament_length.assign(m_used_filament_length.size(), 0.f); // reset used filament stats
    assert(m_used_filament_length_until_layer.empty());
    m_used_filament_length_until_layer.emplace_back(0.f, m_used_filament_length);

    m_old_temperature = -1; // reset last temperature written in the gcode

	for (const WipeTower2::WipeTowerInfo& layer : m_plan)
	{
        std::vector<WipeTower::ToolChangeResult> layer_result;
        std::vector<WipeTower::ToolChangeResult> local_z_layer_result;
        set_layer(layer.z, layer.height, 0, false/*layer.z == m_plan.front().z*/, layer.z == m_plan.back().z);
        m_internal_rotation += 180.f;

        if (m_wall_type == (int)wtwRib)
            m_y_shift = 0.f;
        else if (m_layer_info->depth < m_wipe_tower_depth - m_perimeter_width)
            m_y_shift = (m_wipe_tower_depth - m_layer_info->depth - m_perimeter_width) / 2.f;

        // Orca: generate Local-Z pass toolchanges first. They occupy the
        // bottom part of this nominal tower layer and keep the normal layer
        // sequence untouched.
        for (const WipeTowerInfo::ToolChange &local_z_tc : layer.local_z_tool_changes) {
            m_active_local_z_tool_change = &local_z_tc;
            local_z_layer_result.emplace_back(tool_change(local_z_tc.new_tool));
            m_active_local_z_tool_change = nullptr;
        }

        int idx = first_toolchange_to_nonsoluble(layer.tool_changes);
        WipeTower::ToolChangeResult finish_layer_tcr;

        if (idx == -1) {
            // if there is no toolchange switching to non-soluble, finish layer
            // will be called at the very beginning. That's the last possibility
            // where a nonsoluble tool can be.
            finish_layer_tcr = finish_layer();
        }

        for (int i=0; i<int(layer.tool_changes.size()); ++i) {
            layer_result.emplace_back(tool_change(layer.tool_changes[i].new_tool));
            if (i == idx) // finish_layer will be called after this toolchange
                finish_layer_tcr = finish_layer();
        }

        if (layer_result.empty()) {
            // there is nothing to merge finish_layer with
            layer_result.emplace_back(std::move(finish_layer_tcr));
        }
        else {
            if (idx == -1) {
                layer_result[0] = merge_tcr(finish_layer_tcr, layer_result[0]);
                layer_result[0].force_travel = true;
            }
            else
                layer_result[idx] = merge_tcr(layer_result[idx], finish_layer_tcr);
        }

		result.emplace_back(std::move(layer_result));
        local_z_result.emplace_back(std::move(local_z_layer_result));

        if (m_used_filament_length_until_layer.empty() || m_used_filament_length_until_layer.back().first != layer.z)
            m_used_filament_length_until_layer.emplace_back();
        m_used_filament_length_until_layer.back() = std::make_pair(layer.z, m_used_filament_length);
	}
}



std::vector<std::pair<float, float>> WipeTower2::get_z_and_depth_pairs() const
{
    std::vector<std::pair<float, float>> out = {{0.f, m_wipe_tower_depth}};
    for (const WipeTowerInfo& wti : m_plan) {
        assert(wti.depth < wti.depth + WT_EPSILON);
        if (wti.depth < out.back().second - WT_EPSILON)
            out.emplace_back(wti.z, wti.depth);
    }
    if (out.back().first < m_wipe_tower_height - WT_EPSILON)
        out.emplace_back(m_wipe_tower_height, 0.f);
    return out;
}


Polygon WipeTower2::generate_rib_polygon(const WipeTower::box_coordinates& wt_box) const
{
    coord_t diagonal_width = scaled(m_rib_width) / 2;
    float   a = this->m_wipe_tower_width, b = this->m_wipe_tower_depth;
    Line    line_1(Point::new_scale(Vec2f{0, 0}), Point::new_scale(Vec2f{a, b}));
    Line    line_2(Point::new_scale(Vec2f{a, 0}), Point::new_scale(Vec2f{0, b}));
    float   diagonal_extra_length = std::max(0.f, m_rib_length - (float) unscaled(line_1.length())) / 2.f;
    diagonal_extra_length         = scaled(diagonal_extra_length);
    Point y_shift{0, scaled(this->m_y_shift)};

    line_1.extend(double(diagonal_extra_length));
    line_2.extend(double(diagonal_extra_length));
    line_1.translate(-y_shift);
    line_2.translate(-y_shift);

    Polygon poly_1 = generate_rectange(line_1, diagonal_width);
    Polygon poly_2 = generate_rectange(line_2, diagonal_width);
    Polygon poly;
    poly.points.push_back(Point::new_scale(wt_box.ld));
    poly.points.push_back(Point::new_scale(wt_box.rd));
    poly.points.push_back(Point::new_scale(wt_box.ru));
    poly.points.push_back(Point::new_scale(wt_box.lu));

    Polygons p_1_2 = union_({poly_1, poly_2, poly});
    if (p_1_2.empty())
        return poly;
    return p_1_2.front();
};

Polygon WipeTower2::generate_support_rib_wall(WipeTowerWriter2&                 writer,
                                              const WipeTower::box_coordinates& wt_box,
                                             double                 feedrate,
                                             bool                   first_layer,
                                             bool                   rib_wall,
                                             bool                   extrude_perimeter,
                                             bool                   skip_points,
                                             bool                   snap_initial_pos)
{

    float     retract_length = m_filpar[m_current_tool].retract_length;
    float     retract_speed  = m_filpar[m_current_tool].retract_speed * 60;
    Polygon   wall_polygon   = rib_wall ? generate_rib_polygon(wt_box) : generate_rectange_polygon(wt_box.ld, wt_box.ru);
    Polylines result_wall;
    Polygon   insert_skip_polygon;
    if (m_used_fillet) {
        if (!rib_wall && m_y_shift > EPSILON) // do nothing because the fillet will cause it to be suspended.
        {
        } else {
            wall_polygon           = rib_wall ? rounding_polygon(wall_polygon) : wall_polygon; // rectangle_wall do nothing
            Polygon wt_box_polygon = generate_rectange_polygon(wt_box.ld, wt_box.ru);
            Polygons united        = union_({wall_polygon, wt_box_polygon});
            if (!united.empty())
                wall_polygon = std::move(united.front());
            else if (wall_polygon.empty())
                wall_polygon = std::move(wt_box_polygon);
        }
    }
    if (!extrude_perimeter)
        return wall_polygon;

    const float wipe_dist = m_current_tool < m_filpar.size() ? m_filpar[m_current_tool].wipe_dist : 0.f;
    const bool  has_skip_points = skip_points && m_cur_layer_id < m_wall_skip_points.size() && !m_wall_skip_points[m_cur_layer_id].empty();
    if (has_skip_points) {
        result_wall = contrust_gap_for_skip_points(wall_polygon, m_wall_skip_points[m_cur_layer_id], m_wipe_tower_width, insert_skip_polygon);
    } else {
        WipeTower::relocate_polygon_seam(wall_polygon, writer.pos(), wipe_dist);
        result_wall.push_back(to_polyline(wall_polygon));
        insert_skip_polygon = wall_polygon;
    }
    writer.generate_path(result_wall, feedrate, retract_length, retract_speed, m_used_fillet, snap_initial_pos, wipe_dist);
    //if (m_cur_layer_id == 0) {
    //    BoundingBox bbox = get_extents(result_wall);
    //    m_rib_offset     = Vec2f(-unscaled<float>(bbox.min.x()), -unscaled<float>(bbox.min.y()));
    //}

    return insert_skip_polygon;
}


// This block creates the stabilization cone.
// First define a lambda to draw the rectangle with stabilization.
Polygon WipeTower2::generate_support_cone_wall(
    WipeTowerWriter2& writer, const WipeTower::box_coordinates& wt_box, double feedrate, bool infill_cone, float spacing, bool snap_initial_pos){

    const auto [R, support_scale] = get_wipe_tower_cone_base(m_wipe_tower_width, m_wipe_tower_height, m_wipe_tower_depth,
                                                             m_wipe_tower_cone_angle);

    double z = m_use_bambu_blocks ?
                   double(m_z_pos) :
                   (m_no_sparse_layers ?
                        (m_current_height + m_layer_info->height) :
                        m_layer_info->z); // the former should actually work in both cases, but let's stay on the safe side (the 2.6.0 is close)

    double r      = std::tan(Geometry::deg2rad(m_wipe_tower_cone_angle / 2.f)) * (m_wipe_tower_height - z);
    Vec2f  center = (wt_box.lu + wt_box.rd) / 2.;
    double w      = wt_box.lu.y() - wt_box.ld.y();
    enum Type { Arc, Corner, ArcStart, ArcEnd, StraightMid };

    // First generate vector of annotated point which form the boundary.
    std::vector<std::pair<Vec2f, Type>> pts = {{wt_box.ru, Corner}};
    if (double alpha_start = std::asin((0.5 * w) / r);
        !std::isnan(alpha_start) && r > 0.5 * w + 0.01 &&
        (r * std::cos(alpha_start) / support_scale < 0.5 * double(m_wipe_tower_width) - double(WT_EPSILON))) {
        for (double alpha = alpha_start; alpha < M_PI - alpha_start + 0.001; alpha += (M_PI - 2 * alpha_start) / 40.)
            pts.emplace_back(Vec2f(center.x() + r * std::cos(alpha) / support_scale, center.y() + r * std::sin(alpha)),
                             alpha == alpha_start ? ArcStart : Arc);
        pts.back().second = ArcEnd;
    }
    const size_t lu_idx = pts.size();
    pts.emplace_back(wt_box.lu, Corner);
    pts.emplace_back(wt_box.ld, Corner);
    for (int i = int(pts.size()) - 3; i > 0; --i)
        pts.emplace_back(Vec2f(pts[i].first.x(), 2 * center.y() - pts[i].first.y()), i == int(pts.size()) - 3 ? ArcStart :
                                                                                     i == 1                   ? ArcEnd :
                                                                                                                Arc);
    pts.emplace_back(wt_box.rd, Corner);

    const float wipe_dist        = m_current_tool < m_filpar.size() ? m_filpar[m_current_tool].wipe_dist : 0.f;
    const bool  has_straight_mid = w >= 2.0 * std::max<double>(wipe_dist, 3.0);
    if (has_straight_mid) {
        pts.insert(pts.begin() + lu_idx + 1, {0.5f * (wt_box.lu + wt_box.ld), StraightMid});
        pts.emplace_back(0.5f * (wt_box.rd + wt_box.ru), StraightMid);
    }

    // Create a Polygon from the points.
    Polygon poly;
    for (const auto& [pt, tag] : pts)
        poly.points.push_back(Point::new_scale(pt));

    // Prepare polygons to be filled by infill.
    Polylines polylines;
    if (infill_cone && m_wipe_tower_width > 2 * spacing && w > 2. * spacing) {
        ExPolygons infill_areas;
        ExPolygon  wt_contour(poly);
        Polygon    wt_rectangle(
            Points{Point::new_scale(wt_box.ld), Point::new_scale(wt_box.rd), Point::new_scale(wt_box.ru), Point::new_scale(wt_box.lu)});
        Polygons shrunk_rect = offset(wt_rectangle, scale_(-spacing / 2.));
        ExPolygons shrunk_cont = offset_ex(wt_contour, scale_(-spacing / 2.));
        if (!shrunk_rect.empty() && !shrunk_cont.empty()) {
            wt_rectangle = std::move(shrunk_rect.front());
            wt_contour   = std::move(shrunk_cont.front());
            infill_areas = diff_ex(wt_contour, wt_rectangle);
        }
        if (infill_areas.size() == 2) {
            ExPolygon& bottom_expoly = infill_areas.front().contour.points.front().y() < infill_areas.back().contour.points.front().y() ?
                                           infill_areas[0] :
                                           infill_areas[1];
            std::unique_ptr<Fill> filler(Fill::new_from_type(ipMonotonicLine));
            filler->angle   = Geometry::deg2rad(45.f);
            filler->spacing = spacing;
            FillParams params;
            params.density = 1.f;
            Surface surface(stBottom, bottom_expoly);
            filler->bounding_box = get_extents(bottom_expoly);
            polylines            = filler->fill_surface(&surface, params);
            if (!polylines.empty()) {
                if (polylines.front().points.front().x() > polylines.back().points.back().x()) {
                    std::reverse(polylines.begin(), polylines.end());
                    for (Polyline& p : polylines)
                        p.reverse();
                }
            }
        }
    }

    // Place the seam on a vertical straight segment midpoint when long enough, otherwise at a straight-ending corner.
    int    start_i  = -1;
    double min_dist = std::numeric_limits<double>::max();
    for (int i = 0; i < int(pts.size()); ++i) {
        const bool is_candidate = has_straight_mid
                                      ? (pts[i].second == StraightMid)
                                      : (pts[i].second == Corner && pts[i == 0 ? int(pts.size()) - 1 : i - 1].second == Corner);
        if (is_candidate) {
            double dist = (pts[i].first - Vec2f(writer.x(), writer.y())).squaredNorm();
            if (dist < min_dist) {
                min_dist = dist;
                start_i  = i;
            }
        }
    }
    if (start_i < 0) {
        start_i = 0;
        for (int i = 0; i < int(pts.size()); ++i) {
            if (pts[i].second == Corner) {
                double dist = (pts[i].first - Vec2f(writer.x(), writer.y())).squaredNorm();
                if (dist < min_dist) {
                    min_dist = dist;
                    start_i  = i;
                }
            }
        }
    }
    if (snap_initial_pos && writer.extrusions().empty())
        writer.set_initial_position(pts[start_i].first, m_wipe_tower_width, m_wipe_tower_depth, m_internal_rotation);
    else
        writer.travel(pts[start_i].first);

    // Now actually extrude the boundary (and possibly infill):
    int i = start_i + 1 == int(pts.size()) ? 0 : start_i + 1;
    while (i != start_i) {
        writer.extrude(pts[i].first, feedrate);
        if (pts[i].second == ArcEnd) {
            // Extrude the infill.
            if (!polylines.empty()) {
                // Extrude the infill and travel back to where we were.
                bool mirror = ((pts[i].first.y() - center.y()) * (unscale(polylines.front().points.front()).y() - center.y())) < 0.;
                for (const Polyline& line : polylines) {
                    writer.travel(center - (mirror ? 1.f : -1.f) * (unscale(line.points.front()).cast<float>() - center));
                    for (size_t i = 0; i < line.points.size(); ++i)
                        writer.extrude(center - (mirror ? 1.f : -1.f) * (unscale(line.points[i]).cast<float>() - center));
                }
                writer.travel(pts[i].first);
            }
        }
        if (++i == int(pts.size()))
            i = 0;
    }
    writer.extrude(pts[start_i].first, feedrate);
    return poly;
}
} // namespace Slic3r
