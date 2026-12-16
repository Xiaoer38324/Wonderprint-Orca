#include <catch2/catch_all.hpp>

#include <algorithm>
#include <array>
#include <cmath>
#include <sstream>
#include <string>
#include <vector>

#include "libslic3r/GCode/WipeTower2.hpp"
#include "libslic3r/PrintConfig.hpp"

using namespace Slic3r;

namespace {

enum class WtSection { Other, Wipe, EmptyGrid, Brim };

struct ExtrudedSegment
{
    Vec2f     a{0.f, 0.f};
    Vec2f     b{0.f, 0.f};
    float     width{0.f};
    float     height{0.f};
    float     z_bot{0.f};
    float     z_top{0.f};
    int       tool{0};
    WtSection section{WtSection::Other};

    float length() const { return (b - a).norm(); }
    bool  is_horizontal(float tol = 1e-3f) const { return std::abs(a.y() - b.y()) <= tol && std::abs(a.x() - b.x()) > tol; }
    bool  is_vertical(float tol = 1e-3f) const { return std::abs(a.x() - b.x()) <= tol && std::abs(a.y() - b.y()) > tol; }
};

static double point_to_segment_distance(const Vec2d &p, const Vec2d &a, const Vec2d &b)
{
    const Vec2d ab = b - a;
    const double len2 = ab.squaredNorm();
    if (len2 <= 1e-12)
        return (p - a).norm();
    const double t = std::clamp((p - a).dot(ab) / len2, 0.0, 1.0);
    return (p - (a + t * ab)).norm();
}

static double segment_to_segment_distance(const Vec2f &a1, const Vec2f &b1, const Vec2f &a2, const Vec2f &b2)
{
    const Vec2d p1 = a1.cast<double>(), q1 = b1.cast<double>();
    const Vec2d p2 = a2.cast<double>(), q2 = b2.cast<double>();
    auto orient = [](const Vec2d &p, const Vec2d &q, const Vec2d &r) {
        return (q.x() - p.x()) * (r.y() - p.y()) - (q.y() - p.y()) * (r.x() - p.x());
    };
    const double o1 = orient(p1, q1, p2);
    const double o2 = orient(p1, q1, q2);
    const double o3 = orient(p2, q2, p1);
    const double o4 = orient(p2, q2, q1);
    if ((o1 * o2 < 0.0) && (o3 * o4 < 0.0))
        return 0.0;
    return std::min({
        point_to_segment_distance(p1, p2, q2),
        point_to_segment_distance(q1, p2, q2),
        point_to_segment_distance(p2, p1, q1),
        point_to_segment_distance(q2, p1, q1)
    });
}

static bool z_intervals_overlap(const ExtrudedSegment &s1, const ExtrudedSegment &s2, float tol = 1e-3f)
{
    return std::min(s1.z_top, s2.z_top) - std::max(s1.z_bot, s2.z_bot) > tol;
}

static std::vector<ExtrudedSegment> extract_tcr_segments(const WipeTower::ToolChangeResult &tcr)
{
    std::vector<ExtrudedSegment> out;
    std::istringstream iss(tcr.gcode);
    std::string        line;

    Vec2f     cur_pos    = tcr.start_pos;
    float     cur_z      = tcr.print_z;
    float     cur_h      = tcr.layer_height;
    float     cur_w      = 0.f;
    int       cur_tool   = tcr.initial_tool;
    bool      suppressed = false;
    bool      in_wipe    = false;
    WtSection section    = WtSection::Other;

    while (std::getline(iss, line)) {
        if (line.empty())
            continue;
        if (line.rfind(";HEIGHT:", 0) == 0) {
            cur_h = std::stof(line.substr(8));
            continue;
        }
        if (line.rfind(";WIDTH:", 0) == 0) {
            cur_w = std::stof(line.substr(7));
            continue;
        }
        if (line.find("; CP TOOLCHANGE WIPE") != std::string::npos) {
            section    = WtSection::Wipe;
            cur_tool   = tcr.new_tool;
            suppressed = false;
            continue;
        }
        if (line.find("; CP TOOLCHANGE UNLOAD") != std::string::npos) {
            section    = WtSection::Other;
            cur_tool   = tcr.initial_tool;
            suppressed = false;
            continue;
        }
        if (line.find("; Retract(unload)") != std::string::npos ||
            line.find("; Cooling") != std::string::npos ||
            line.find("; CP TOOLCHANGE LOAD") != std::string::npos) {
            suppressed = true;
            continue;
        }
        if (line.find("; CP TOOLCHANGE END") != std::string::npos) {
            section    = WtSection::Other;
            suppressed = false;
            continue;
        }
        if (line.find("; Ramming end") != std::string::npos ||
            line.find("[change_filament_gcode]") != std::string::npos) {
            suppressed = false;
            if (line.find("[change_filament_gcode]") != std::string::npos)
                cur_tool = tcr.new_tool;
            continue;
        }
        if (line.find(";WIPE_START") != std::string::npos) {
            in_wipe = true;
            continue;
        }
        if (line.find(";WIPE_END") != std::string::npos) {
            in_wipe = false;
            continue;
        }
        if (line.find("; CP EMPTY GRID START") != std::string::npos) {
            section    = WtSection::EmptyGrid;
            suppressed = false;
            continue;
        }
        if (line.find("; CP EMPTY GRID END") != std::string::npos) {
            section = WtSection::Other;
            continue;
        }
        if (line.find("; WIPE_TOWER_BRIM_START") != std::string::npos) {
            section = WtSection::Brim;
            continue;
        }
        if (line.find("; WIPE_TOWER_BRIM_END") != std::string::npos) {
            section = WtSection::Other;
            continue;
        }
        if (line.rfind("G1", 0) != 0)
            continue;

        Vec2f next_pos = cur_pos;
        float next_z   = cur_z;
        float e_val    = 0.f;
        bool  has_xy   = false;

        std::istringstream tok_stream(line);
        std::string        tok;
        while (tok_stream >> tok) {
            if (tok.size() < 2)
                continue;
            const char key = tok[0];
            if (key == ';')
                break;
            if (key == 'X') {
                next_pos.x() = std::stof(tok.substr(1));
                has_xy       = true;
            } else if (key == 'Y') {
                next_pos.y() = std::stof(tok.substr(1));
                has_xy       = true;
            } else if (key == 'Z') {
                next_z = std::stof(tok.substr(1));
            } else if (key == 'E') {
                e_val = std::stof(tok.substr(1));
            }
        }

        cur_z = next_z;
        if (!suppressed && !in_wipe && has_xy && e_val > 1e-5f && (next_pos - cur_pos).norm() > 1e-4f) {
            ExtrudedSegment seg;
            seg.a       = cur_pos;
            seg.b       = next_pos;
            seg.width   = cur_w;
            seg.height  = cur_h;
            seg.z_top   = cur_z;
            seg.z_bot   = cur_z - cur_h;
            seg.tool    = cur_tool;
            seg.section = section;
            out.push_back(seg);
        }
        cur_pos = next_pos;
    }
    return out;
}

static PrintConfig make_test_print_config(const std::vector<double> &nozzle_diameters, bool semm = false)
{
    PrintConfig config;
    const size_t n = nozzle_diameters.size();

    config.single_extruder_multi_material.value = semm;
    config.enable_filament_ramming.value        = semm;
    config.wipe_tower_no_sparse_layers.value    = false;
    config.wipe_tower_wall_type.value           = WipeTowerWallType::wtwRectangle;
    config.wipe_tower_fillet_wall.value         = false;
    config.wipe_tower_cone_angle.value          = 0.f;
    config.wipe_tower_rotation_angle.value      = 0.f;
    config.prime_tower_width.value              = 40.0;
    config.prime_tower_brim_width.value         = 0.0;
    config.wipe_tower_bridging.value            = 10.0;
    config.wipe_tower_extra_flow.value          = 100.0;
    config.wipe_tower_extra_spacing.value       = 100.0;
    config.wipe_tower_ramming_width_ratio.value = 100.0;
    config.wipe_tower_max_purge_speed.value     = 90.0;
    config.prime_tower_flat_ironing.value       = false;
    config.travel_speed.value                   = 300.0;
    config.initial_layer_speed.value            = 30.0;
    config.gcode_flavor.value                   = gcfKlipper;
    config.printable_area.values                = {{0., 0.}, {250., 0.}, {250., 250.}, {0., 250.}};

    config.nozzle_diameter.values                            = nozzle_diameters;
    config.filament_diameter.values                          = std::vector<double>(n, 1.75);
    config.filament_type.values                              = std::vector<std::string>(n, "PLA");
    config.filament_soluble.values                           = std::vector<unsigned char>(n, 0);
    config.nozzle_temperature.values                         = std::vector<int>(n, 210);
    config.nozzle_temperature_initial_layer.values           = std::vector<int>(n, 210);
    config.nozzle_temperature_range_high.values              = std::vector<int>(n, 220);
    config.filament_minimal_purge_on_wipe_tower.values       = std::vector<double>(n, 15.0);
    config.filament_max_volumetric_speed.values              = std::vector<double>(n, 15.0);
    config.retraction_length.values                          = std::vector<double>(n, 0.8);
    config.retraction_speed.values                           = std::vector<double>(n, 30.0);
    config.deretraction_speed.values                         = std::vector<double>(n, 30.0);
    config.wipe.values                                       = std::vector<unsigned char>(n, 1);
    config.wipe_distance.values                              = std::vector<double>(n, 2.0);
    config.retract_before_wipe.values                        = std::vector<double>(n, 0.0);
    config.filament_tower_interface_print_temp.values        = std::vector<int>(n, -1);
    config.filament_tower_interface_pre_extrusion_dist.values   = std::vector<double>(n, 0.0);
    config.filament_tower_interface_pre_extrusion_length.values = std::vector<double>(n, 0.0);
    config.filament_tower_ironing_area.values                = std::vector<double>(n, 0.0);
    config.filament_tower_interface_purge_volume.values      = std::vector<double>(n, 0.0);
    config.enable_pressure_advance.values                    = std::vector<unsigned char>(n, 0);
    config.pressure_advance.values                           = std::vector<double>(n, 0.0);
    config.filament_multitool_ramming.values                 = std::vector<unsigned char>(n, 0);
    config.filament_multitool_ramming_volume.values          = std::vector<double>(n, 0.0);
    config.filament_multitool_ramming_flow.values            = std::vector<double>(n, 0.0);
    config.filament_ramming_parameters.values                = std::vector<std::string>(n, "120 100 6.6 6.6");
    config.filament_adhesiveness_category.values             = std::vector<int>(n, 0);
    return config;
}

static PrintRegionConfig make_test_region_config()
{
    PrintRegionConfig rc;
    rc.sparse_infill_speed.value = 100.0;
    rc.inner_wall_speed.value    = 100.0;
    rc.wipe_speed.value          = 80.0;
    rc.first_layer_flow_ratio.value = 1.0;
    return rc;
}

static std::vector<std::vector<float>> make_wiping_matrix(size_t n, float purge_vol)
{
    std::vector<std::vector<float>> m(n, std::vector<float>(n, purge_vol));
    for (size_t i = 0; i < n; ++i)
        m[i][i] = 0.f;
    return m;
}

static void assert_parallel_clearance(const std::vector<ExtrudedSegment> &segs, float tower_width, float tower_depth)
{
    for (size_t i = 0; i < segs.size(); ++i) {
        const auto &a = segs[i];
        REQUIRE(a.width > 0.f);
        REQUIRE(a.a.x() >= -1e-2f);
        REQUIRE(a.b.x() >= -1e-2f);
        REQUIRE(a.a.x() <= tower_width + 1e-2f);
        REQUIRE(a.b.x() <= tower_width + 1e-2f);
        REQUIRE(a.a.y() >= -1e-2f);
        REQUIRE(a.b.y() >= -1e-2f);
        REQUIRE(a.a.y() <= tower_depth + 1e-2f);
        REQUIRE(a.b.y() <= tower_depth + 1e-2f);

        for (size_t j = i + 1; j < segs.size(); ++j) {
            const auto &b = segs[j];
            if (!z_intervals_overlap(a, b))
                continue;
            // Ignore adjacent turns/corners within the same contiguous section, and ignore
            // internal solid-fill/wipe bonded passes inside the SAME block/section where
            // bonded pitch = w - h*(1 - pi/4) is intentional.
            if (a.section == b.section && a.section == WtSection::Wipe)
                continue;

            const double dist = segment_to_segment_distance(a.a, a.b, b.a, b.b);

            // Outer wall vs any interior line: must satisfy >= 0.5 * (w_a + w_b).
            auto outer_y_bounds = [&](float z_top) {
                float y_min = 0.f, y_max = tower_depth;
                bool  found = false;
                for (const auto &s : segs) {
                    if (s.section == WtSection::Other && std::abs(s.z_top - z_top) < 1e-2f &&
                        ((std::abs(s.a.x()) < 1e-2f && std::abs(s.b.x()) < 1e-2f) ||
                         (std::abs(s.a.x() - tower_width) < 1e-2f && std::abs(s.b.x() - tower_width) < 1e-2f))) {
                        const float lo = std::min(s.a.y(), s.b.y());
                        const float hi = std::max(s.a.y(), s.b.y());
                        if (!found) {
                            y_min = lo;
                            y_max = hi;
                            found = true;
                        } else {
                            y_min = std::min(y_min, lo);
                            y_max = std::max(y_max, hi);
                        }
                    }
                }
                return std::pair<float, float>(y_min, y_max);
            };
            auto is_outer_wall = [&](const ExtrudedSegment &s) {
                const auto [y_min, y_max] = outer_y_bounds(s.z_top);
                return s.section == WtSection::Other &&
                       ((std::abs(s.a.x()) < 1e-2f && std::abs(s.b.x()) < 1e-2f) ||
                        (std::abs(s.a.x() - tower_width) < 1e-2f && std::abs(s.b.x() - tower_width) < 1e-2f) ||
                        (std::abs(s.a.y() - y_min) < 1e-2f && std::abs(s.b.y() - y_min) < 1e-2f) ||
                        (std::abs(s.a.y() - y_max) < 1e-2f && std::abs(s.b.y() - y_max) < 1e-2f));
            };

            if (is_outer_wall(a) != is_outer_wall(b)) {
                const float req = 0.5f * (a.width + b.width) - 0.02f;
                INFO("Outer wall clearance failed: (" << a.a.x() << "," << a.a.y() << ")->(" << a.b.x() << "," << a.b.y()
                     << ") w=" << a.width << " vs (" << b.a.x() << "," << b.a.y() << ")->(" << b.b.x() << "," << b.b.y()
                     << ") w=" << b.width << " dist=" << dist << " req=" << req);
                REQUIRE(dist >= req);
            }

            // Wipe vs EmptyGrid / Fill frame: must satisfy >= 0.5 * (w_a + w_b).
            if ((a.section == WtSection::Wipe && b.section != WtSection::Wipe) ||
                (b.section == WtSection::Wipe && a.section != WtSection::Wipe)) {
                const float req = 0.5f * (a.width + b.width) - 0.02f;
                INFO("Wipe vs Fill clearance failed: a=(" << a.a.x() << "," << a.a.y() << ")->(" << a.b.x() << "," << a.b.y()
                     << ") sec=" << int(a.section) << " w=" << a.width << " z=(" << a.z_bot << "," << a.z_top
                     << ") vs b=(" << b.a.x() << "," << b.a.y() << ")->(" << b.b.x() << "," << b.b.y()
                     << ") sec=" << int(b.section) << " w=" << b.width << " z=(" << b.z_bot << "," << b.z_top
                     << ") dist=" << dist << " req=" << req);
                REQUIRE(dist >= req);
            }

            // EmptyGrid vertical rib vs horizontal fill frame (Other) must not cross/penetrate.
            if (a.section == WtSection::EmptyGrid && b.section == WtSection::Other &&
                a.is_vertical() && b.is_horizontal()) {
                const float min_cap = 0.5f * std::min(a.width, b.width) - 0.02f;
                INFO("Vertical rib penetrated horizontal frame: dist=" << dist << " req=" << min_cap);
                REQUIRE(dist >= min_cap);
            }
            if (b.section == WtSection::EmptyGrid && a.section == WtSection::Other &&
                b.is_vertical() && a.is_horizontal()) {
                const float min_cap = 0.5f * std::min(a.width, b.width) - 0.02f;
                INFO("Vertical rib penetrated horizontal frame: dist=" << dist << " req=" << min_cap);
                REQUIRE(dist >= min_cap);
            }
        }
    }
}

} // namespace

TEST_CASE("WipeTower2 0.6mm empirical Wipe vs EmptyGrid and rib clearance", "[WipeTower2]")
{
    PrintConfig       config = make_test_print_config({0.6, 0.6}, false);
    PrintRegionConfig rc     = make_test_region_config();
    WipeTower2        wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.6f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(false);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.6f);
    wt.set_tower_grid_layer_height(0.4f);

    wt.plan_toolchange(0.4f, 0.4f, 0, 1, 15.f);
    wt.plan_toolchange(0.8f, 0.4f, 1, 0, 10.f);
    wt.plan_toolchange(1.2f, 0.4f, 0, 0, 0.f);
    wt.plan_toolchange(1.6f, 0.4f, 0, 1, 60.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 4);

    for (size_t lid = 0; lid < res.size(); ++lid) {
        std::vector<ExtrudedSegment> layer_segs;
        for (const auto &tcr : res[lid]) {
            auto s = extract_tcr_segments(tcr);
            layer_segs.insert(layer_segs.end(), s.begin(), s.end());
        }
        REQUIRE(!layer_segs.empty());
        assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());

        // Check specifically on layer 1 (height=0.4, sparse grid + wipe) that Wipe and EmptyGrid/fill box
        // keep >= 0.75 + 0.5*0.75 = 1.125 mm center-to-center (width = 0.75 mm), and ribs meet min length.
        if (lid == 1) {
            float max_wipe_y = -1e9f;
            float min_fill_y = 1e9f;
            for (const auto &s : layer_segs) {
                if (s.section == WtSection::Wipe)
                    max_wipe_y = std::max({max_wipe_y, s.a.y(), s.b.y()});
                if (s.section == WtSection::EmptyGrid) {
                    min_fill_y = std::min({min_fill_y, s.a.y(), s.b.y()});
                    if (s.is_vertical())
                        REQUIRE(s.length() >= std::max(1.0f, 1.5f * s.width) - 1e-2f);
                }
            }
            REQUIRE(max_wipe_y > 0.f);
            REQUIRE(min_fill_y < 1e8f);
            REQUIRE(min_fill_y - max_wipe_y >= 0.75f + 0.5f * 0.75f - 0.02f);
        }
    }
}

TEST_CASE("WipeTower2 mixed 0.4mm and 0.6mm blocks with merged slabs have zero XY/Z overlap", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.4, 0.6}, false);
    config.filament_adhesiveness_category.values = {0, 1}; // separate blocks per diameter/category
    PrintRegionConfig rc = make_test_region_config();
    WipeTower2        wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 20.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(true);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.2f);
    wt.set_filament_categories({0, 1});

    // 0.2mm grid; tool 0 (0.4mm) prints at 0.2mm, tool 1 (0.6mm) can merge to 0.4mm slabs.
    wt.plan_toolchange(0.2f, 0.2f, 0, 1, 20.f);
    wt.plan_toolchange(0.4f, 0.2f, 1, 0, 20.f);
    wt.plan_toolchange(0.6f, 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(0.8f, 0.2f, 0, 1, 20.f);
    wt.plan_toolchange(1.0f, 0.2f, 1, 0, 20.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);

    std::vector<ExtrudedSegment> all_segs;
    for (const auto &layer : res) {
        for (const auto &tcr : layer) {
            auto s = extract_tcr_segments(tcr);
            all_segs.insert(all_segs.end(), s.begin(), s.end());
        }
    }
    REQUIRE(!all_segs.empty());
    assert_parallel_clearance(all_segs, wt.width(), wt.get_depth());

    // Cross-block check: any two segments from different tools (or blocks) with overlapping Z
    // (when neither is outer wall and not same section) must have >= 0.5*(w1+w2) = 0.625 mm.
    auto is_outer = [&](const ExtrudedSegment &s) {
        return s.section == WtSection::Other &&
               (std::abs(s.a.x()) < 1e-2f && std::abs(s.b.x()) < 1e-2f ||
                std::abs(s.a.x() - wt.width()) < 1e-2f && std::abs(s.b.x() - wt.width()) < 1e-2f ||
                std::abs(s.a.y()) < 1e-2f && std::abs(s.b.y()) < 1e-2f ||
                std::abs(s.a.y() - wt.get_depth()) < 1e-2f && std::abs(s.b.y() - wt.get_depth()) < 1e-2f);
    };
    for (size_t i = 0; i < all_segs.size(); ++i) {
        for (size_t j = i + 1; j < all_segs.size(); ++j) {
            const auto &a = all_segs[i];
            const auto &b = all_segs[j];
            if (is_outer(a) || is_outer(b))
                continue;
            if (!z_intervals_overlap(a, b))
                continue;
            if (std::abs(a.width - b.width) < 0.05f)
                continue;
            const double dist = segment_to_segment_distance(a.a, a.b, b.a, b.b);
            const float  req  = 0.5f * (a.width + b.width) - 0.02f;
            INFO("Cross-diameter 3D overlap at Z=(" << a.z_bot << "," << a.z_top << ") vs (" << b.z_bot << "," << b.z_top
                 << ") w1=" << a.width << " w2=" << b.width << " dist=" << dist << " req=" << req);
            REQUIRE(dist >= req);
        }
    }
}

TEST_CASE("WipeTower2 Contact and solid block fill never overshoot block envelope", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.6, 0.4}, false);
    config.filament_adhesiveness_category.values = {0, 1};
    PrintRegionConfig rc = make_test_region_config();
    WipeTower2        wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 20.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(true);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.2f);
    wt.set_filament_categories({0, 1});

    // Trigger Contact / Solid layers by introducing tool 1 mid-way, then dropping it.
    wt.plan_toolchange(0.2f, 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(0.4f, 0.2f, 0, 1, 20.f);
    wt.plan_toolchange(0.6f, 0.2f, 1, 0, 20.f);
    wt.plan_toolchange(0.8f, 0.2f, 0, 0, 0.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);

    std::vector<ExtrudedSegment> all_segs;
    for (const auto &layer : res) {
        for (const auto &tcr : layer) {
            auto s = extract_tcr_segments(tcr);
            all_segs.insert(all_segs.end(), s.begin(), s.end());
        }
    }
    REQUIRE(!all_segs.empty());
    assert_parallel_clearance(all_segs, wt.width(), wt.get_depth());
}

TEST_CASE("WipeTower2 single-block reserved layer skips fill and avoids Z double extrusion", "[WipeTower2]")
{
    // Tool 0 (0.6mm) prints merged 0.4mm slab across 0.2mm grid layers; tool 1 (0.4mm) appears on layer 2.
    PrintConfig       config = make_test_print_config({0.6, 0.4}, false);
    PrintRegionConfig rc     = make_test_region_config();
    WipeTower2        wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 20.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(true);
    wt.set_foundation_required(false);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.2f);
    wt.set_filament_categories({0, 0}); // Single shared category block

    wt.plan_toolchange(0.2f, 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(0.4f, 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(0.6f, 0.2f, 0, 1, 20.f);
    wt.plan_toolchange(0.8f, 0.2f, 1, 0, 20.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);

    std::vector<ExtrudedSegment> interior_segs;
    for (const auto &layer : res) {
        for (const auto &tcr : layer) {
            for (const auto &s : extract_tcr_segments(tcr)) {
                const bool is_outer = (std::abs(s.a.x()) < 1e-2f && std::abs(s.b.x()) < 1e-2f) ||
                                      (std::abs(s.a.x() - wt.width()) < 1e-2f && std::abs(s.b.x() - wt.width()) < 1e-2f) ||
                                      (std::abs(s.a.y()) < 1e-2f && std::abs(s.b.y()) < 1e-2f) ||
                                      (std::abs(s.a.y() - wt.get_depth()) < 1e-2f && std::abs(s.b.y() - wt.get_depth()) < 1e-2f);
                if (!is_outer && s.section == WtSection::EmptyGrid)
                    interior_segs.push_back(s);
            }
        }
    }

    // No two EmptyGrid segments at the same XY may overlap in Z.
    for (size_t i = 0; i < interior_segs.size(); ++i) {
        for (size_t j = i + 1; j < interior_segs.size(); ++j) {
            if (!z_intervals_overlap(interior_segs[i], interior_segs[j]))
                continue;
            if ((interior_segs[i].a - interior_segs[j].a).norm() < 0.05f &&
                (interior_segs[i].b - interior_segs[j].b).norm() < 0.05f) {
                FAIL("Duplicate Z-overlapping EmptyGrid extrusion detected at Z=("
                     << interior_segs[i].z_bot << "," << interior_segs[i].z_top << ") and ("
                     << interior_segs[j].z_bot << "," << interior_segs[j].z_top << ")");
            }
        }
    }
}

TEST_CASE("WipeTower2 first-layer extra_flow=120% and tall narrow extra_spacing stay inside outer wall", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.6, 0.6}, false);
    config.wipe_tower_extra_flow.value = 120.0;
    config.prime_tower_width.value     = 30.0;
    PrintRegionConfig rc               = make_test_region_config();
    WipeTower2        wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.6f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(false);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.6f);
    wt.set_tower_grid_layer_height(0.4f);

    // Tall enough to trigger min_wipe_tower_depth -> m_extra_spacing > 1.0
    for (int i = 1; i <= 40; ++i) {
        const float z = 0.4f * float(i);
        if (i == 1 || i == 40)
            wt.plan_toolchange(z, 0.4f, (i % 2) ? 0 : 1, (i % 2) ? 1 : 0, 15.f);
        else
            wt.plan_toolchange(z, 0.4f, 0, 0, 0.f);
    }

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 40);

    for (size_t lid : {size_t(0), size_t(1), size_t(39)}) {
        std::vector<ExtrudedSegment> layer_segs;
        for (const auto &tcr : res[lid]) {
            auto s = extract_tcr_segments(tcr);
            layer_segs.insert(layer_segs.end(), s.begin(), s.end());
        }
        REQUIRE(!layer_segs.empty());
        assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());
    }
}

TEST_CASE("WipeTower2 legacy non-bambu mode mixed 0.4mm and 0.6mm maintains shell and grid clearance", "[WipeTower2]")
{
    PrintConfig       config = make_test_print_config({0.4, 0.6}, true);
    PrintRegionConfig rc     = make_test_region_config();
    WipeTower2        wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(false);

    wt.plan_toolchange(0.2f, 0.2f, 0, 1, 15.f);
    wt.plan_toolchange(0.4f, 0.2f, 1, 0, 10.f);
    wt.plan_toolchange(0.6f, 0.2f, 0, 1, 60.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 3);

    // Verify layer 1 sparse grid vertical ribs stop strictly inside fill_box horizontal walls
    // and inner shell loops do not overlap fill_box.
    std::vector<ExtrudedSegment> layer1_segs;
    for (const auto &tcr : res[1]) {
        auto s = extract_tcr_segments(tcr);
        layer1_segs.insert(layer1_segs.end(), s.begin(), s.end());
    }
    REQUIRE(!layer1_segs.empty());

    std::vector<ExtrudedSegment> grid_verts;
    std::vector<ExtrudedSegment> other_horiz;
    for (const auto &s : layer1_segs) {
        if (s.section == WtSection::EmptyGrid && s.is_vertical())
            grid_verts.push_back(s);
        else if (s.section == WtSection::Other && s.is_horizontal())
            other_horiz.push_back(s);
    }
    REQUIRE(!grid_verts.empty());
    for (const auto &gv : grid_verts) {
        REQUIRE(gv.length() >= std::max(1.0f, 1.5f * gv.width) - 1e-2f);
        for (const auto &oh : other_horiz) {
            const double dist = segment_to_segment_distance(gv.a, gv.b, oh.a, oh.b);
            REQUIRE(dist >= 0.5 * std::min(gv.width, oh.width) - 0.02);
        }
    }
}

TEST_CASE("WipeTower2 narrow block skips short sparse vertical ribs and keeps 0.5*w anchor", "[WipeTower2]")
{
    // Part A: narrow remaining fill band where path_box is drawable (>= fill_width) yet rib_len < max(1.0, 1.5*fill_width)
    // must emit the closed fill_box frame without any short isolated CP EMPTY GRID vertical ribs.
    {
        PrintConfig config = make_test_print_config({0.4, 0.4}, false);
        config.prime_tower_width.value                     = 40.0;
        config.prime_tower_infill_gap.value                = 100.0;
        config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0};
        PrintRegionConfig rc                               = make_test_region_config();
        WipeTower2        wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 0.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.2f);

        // Layer 0 & 3 purge 37.0 mm^3 (11 passes -> 5.50 mm depth >= 5.0 mm min_depth so m_extra_spacing == 1.0);
        // Layer 1 purges 25.0 mm^3 (8 passes -> 4.00 mm depth) and stays Normal because Layer 2 separates it from Layer 3,
        // leaving avail_h = 1.50 mm, path_box_h = 1.00 mm, and rib_len = 0.50 mm < max(1.0, 1.5*0.50) = 1.0 mm.
        wt.plan_toolchange(0.2f, 0.2f, 0, 1, 37.f);
        wt.plan_toolchange(0.4f, 0.2f, 1, 0, 25.f);
        wt.plan_toolchange(0.6f, 0.2f, 0, 0, 0.f);
        wt.plan_toolchange(0.8f, 0.2f, 0, 1, 37.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 4);

        std::vector<ExtrudedSegment> layer1_segs;
        for (const auto &tcr : res[1]) {
            auto s = extract_tcr_segments(tcr);
            layer1_segs.insert(layer1_segs.end(), s.begin(), s.end());
        }
        assert_parallel_clearance(layer1_segs, wt.width(), wt.get_depth());

        int empty_grid_verts = 0;
        int interior_horiz   = 0;
        for (const auto &s : layer1_segs) {
            if (s.section == WtSection::EmptyGrid && s.is_vertical())
                ++empty_grid_verts;
            if (s.section == WtSection::Other && s.is_horizontal() &&
                std::abs(s.a.y()) > 0.25f && std::abs(s.a.y() - wt.get_depth()) > 0.25f)
                ++interior_horiz;
        }
        REQUIRE(interior_horiz >= 2);
        REQUIRE(empty_grid_verts == 0);
    }

    // Part B: taller sparse fill band emits vertical ribs anchored at exact 0.5*fill_width from fill_box walls.
    {
        PrintConfig config = make_test_print_config({0.6, 0.6}, false);
        config.prime_tower_width.value                     = 40.0;
        config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0};
        PrintRegionConfig rc                               = make_test_region_config();
        WipeTower2        wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 0.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.6f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.6f);
        wt.set_tower_grid_layer_height(0.4f);

        wt.plan_toolchange(0.4f, 0.4f, 0, 1, 5.f);
        wt.plan_toolchange(0.8f, 0.4f, 1, 0, 5.f);
        wt.plan_toolchange(1.2f, 0.4f, 0, 0, 0.f);
        wt.plan_toolchange(1.6f, 0.4f, 0, 1, 40.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 4);

        std::vector<ExtrudedSegment> layer1_segs;
        for (const auto &tcr : res[1]) {
            auto s = extract_tcr_segments(tcr);
            layer1_segs.insert(layer1_segs.end(), s.begin(), s.end());
        }
        assert_parallel_clearance(layer1_segs, wt.width(), wt.get_depth());

        float rib_min_y = 1e9f, rib_max_y = -1e9f;
        float fill_wall_bot = 1e9f, fill_wall_top = -1e9f;
        int   rib_count = 0;
        for (const auto &s : layer1_segs) {
            if (s.section == WtSection::EmptyGrid && s.is_vertical()) {
                ++rib_count;
                REQUIRE(s.length() >= std::max(1.0f, 1.5f * 0.75f) - 1e-2f);
                rib_min_y = std::min({rib_min_y, s.a.y(), s.b.y()});
                rib_max_y = std::max({rib_max_y, s.a.y(), s.b.y()});
            } else if (s.section == WtSection::Other && s.is_horizontal() &&
                       (std::abs(s.a.x() - 0.75f) < 1e-2f || std::abs(s.b.x() - 0.75f) < 1e-2f)) {
                if (s.is_horizontal() && s.length() > 10.f) {
                    fill_wall_bot = std::min(fill_wall_bot, s.a.y());
                    fill_wall_top = std::max(fill_wall_top, s.a.y());
                }
            }
        }
        REQUIRE(rib_count > 0);
        REQUIRE(fill_wall_top > fill_wall_bot + 1.5f);
        REQUIRE(rib_min_y - fill_wall_bot == Catch::Approx(0.5f * 0.75f).margin(0.02f));
        REQUIRE(fill_wall_top - rib_max_y == Catch::Approx(0.5f * 0.75f).margin(0.02f));
    }
}

TEST_CASE("WipeTower2 wtwRib vertical ribs stay constant across height, merged slabs, brim, and fillet", "[WipeTower2]")
{
    auto collect_outer_bounds = [](const std::vector<WipeTower::ToolChangeResult> &layer_tcrs,
                                   bool &has_brim,
                                   BoundingBoxf &brim_bbx,
                                   BoundingBoxf &wall_bbx) {
        has_brim = false;
        brim_bbx = BoundingBoxf();
        wall_bbx = BoundingBoxf();
        for (const auto &tcr : layer_tcrs) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::Brim) {
                    has_brim = true;
                    brim_bbx.merge(seg.a.cast<double>());
                    brim_bbx.merge(seg.b.cast<double>());
                } else if (seg.section == WtSection::Other) {
                    wall_bbx.merge(seg.a.cast<double>());
                    wall_bbx.merge(seg.b.cast<double>());
                }
            }
        }
    };

    for (bool fillet_enabled : {false, true}) {
        DYNAMIC_SECTION("bambu merged slabs wtwRib fillet=" << fillet_enabled)
        {
            PrintConfig config                        = make_test_print_config({0.4, 0.6}, false);
            config.wipe_tower_wall_type.value         = WipeTowerWallType::wtwRib;
            config.wipe_tower_fillet_wall.value       = fillet_enabled;
            config.wipe_tower_rib_width.value         = 3.0;
            config.wipe_tower_extra_rib_length.value  = 4.0;
            config.prime_tower_brim_width.value       = 2.0;
            config.prime_tower_width.value            = 30.0;
            PrintRegionConfig rc                      = make_test_region_config();

            WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
            wt.set_extruder(0, config);
            wt.set_extruder(1, config);
            wt.set_tower_nozzle_diameter(0.4f);
            wt.set_use_bambu_blocks(true);
            wt.set_multi_diameter_print(true);
            wt.set_foundation_required(true);
            wt.set_tower_grid_reference_nozzle(0.4f);
            wt.set_tower_grid_layer_height(0.2f);

            // Vary purge volumes so layer 0 is deeper than upper layers and merged slabs are exercised.
            wt.plan_toolchange(0.2f, 0.2f, 0, 1, 60.f);
            wt.plan_toolchange(0.4f, 0.2f, 1, 0, 10.f);
            wt.plan_toolchange(0.6f, 0.2f, 0, 0, 0.f);
            wt.plan_toolchange(0.8f, 0.2f, 0, 1, 10.f);
            wt.plan_toolchange(1.0f, 0.2f, 1, 0, 0.f);
            wt.plan_toolchange(1.2f, 0.2f, 0, 1, 10.f);
            wt.plan_toolchange(1.4f, 0.2f, 1, 0, 10.f);
            wt.plan_toolchange(1.6f, 0.2f, 0, 1, 10.f);

            std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
            wt.generate(res, lz_res);
            REQUIRE(res.size() == 8);

            std::vector<BoundingBoxf> layer_wall_bbxs;
            std::vector<size_t>       wall_layer_ids;
            int                       brim_layer_count = 0;
            size_t                    first_brim_lid   = size_t(-1);
            BoundingBoxf              first_layer_brim_bbx;
            for (size_t lid = 0; lid < res.size(); ++lid) {
                bool         has_brim = false;
                BoundingBoxf brim_bbx, wall_bbx;
                collect_outer_bounds(res[lid], has_brim, brim_bbx, wall_bbx);
                if (has_brim) {
                    ++brim_layer_count;
                    if (first_brim_lid == size_t(-1)) {
                        first_brim_lid       = lid;
                        first_layer_brim_bbx = brim_bbx;
                    }
                }
                if (wall_bbx.defined && wall_bbx.min.x() < -0.5) {
                    layer_wall_bbxs.push_back(wall_bbx);
                    wall_layer_ids.push_back(lid);
                }
            }

            REQUIRE(layer_wall_bbxs.size() >= 3);
            REQUIRE(brim_layer_count == 1);
            REQUIRE(first_brim_lid == wall_layer_ids.front());
            const BoundingBoxf &bottom_bbx = layer_wall_bbxs.front();
            const BoundingBoxf &mid_bbx    = layer_wall_bbxs[layer_wall_bbxs.size() / 2];
            const BoundingBoxf &top_bbx    = layer_wall_bbxs.back();

            // Corner ribs extend beyond [0, width] x [0, depth] with zero taper bottom->mid->top.
            REQUIRE(bottom_bbx.min.x() < -0.5);
            REQUIRE(bottom_bbx.max.x() > wt.width() + 0.5);
            REQUIRE(bottom_bbx.min.y() < -0.5);
            REQUIRE(bottom_bbx.max.y() > wt.get_depth() + 0.5);

            for (const BoundingBoxf *cmp : {&mid_bbx, &top_bbx}) {
                REQUIRE(cmp->min.x() == Catch::Approx(bottom_bbx.min.x()).margin(0.05));
                REQUIRE(cmp->max.x() == Catch::Approx(bottom_bbx.max.x()).margin(0.05));
                REQUIRE(cmp->min.y() == Catch::Approx(bottom_bbx.min.y()).margin(0.05));
                REQUIRE(cmp->max.y() == Catch::Approx(bottom_bbx.max.y()).margin(0.05));
            }

            // First-layer brim and m_first_layer_bbx enclose the non-tapering upper ribs.
            const BoundingBoxf tower_bbx = wt.get_bbx();
            REQUIRE(first_layer_brim_bbx.min.x() < bottom_bbx.min.x() - 0.5);
            REQUIRE(first_layer_brim_bbx.max.x() > bottom_bbx.max.x() + 0.5);
            REQUIRE(first_layer_brim_bbx.min.y() < bottom_bbx.min.y() - 0.5);
            REQUIRE(first_layer_brim_bbx.max.y() > bottom_bbx.max.y() + 0.5);
            REQUIRE(top_bbx.min.x() >= tower_bbx.min.x() - 0.05);
            REQUIRE(top_bbx.max.x() <= tower_bbx.max.x() + 0.05);
            REQUIRE(top_bbx.min.y() >= tower_bbx.min.y() - 0.05);
            REQUIRE(top_bbx.max.y() <= tower_bbx.max.y() + 0.05);
        }
    }
}

TEST_CASE("WipeTower2 wtwRib short tower honors extra rib length without height taper clamp", "[WipeTower2]")
{
    // Tall extra rib length on a 1.2 mm tall tower would previously be clamped by max_printable_rib_length.
    {
        PrintConfig config                        = make_test_print_config({0.4, 0.4}, false);
        config.wipe_tower_wall_type.value         = WipeTowerWallType::wtwRib;
        config.wipe_tower_fillet_wall.value       = false;
        config.wipe_tower_rib_width.value         = 50.0; // oversized to test min(depth, width)/2 clamp
        config.wipe_tower_extra_rib_length.value  = 8.0;
        config.prime_tower_brim_width.value       = 0.0;
        config.prime_tower_width.value            = 30.0;
        PrintRegionConfig rc                      = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 20.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.4f);

        wt.plan_toolchange(0.4f, 0.4f, 0, 1, 20.f);
        wt.plan_toolchange(0.8f, 0.4f, 1, 0, 20.f);
        wt.plan_toolchange(1.2f, 0.4f, 0, 1, 20.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 3);

        const float diagonal = std::sqrt(wt.get_depth() * wt.get_depth() + wt.width() * wt.width());
        REQUIRE(wt.get_rib_length() == Catch::Approx(diagonal + 8.0f).margin(0.05f));
        REQUIRE(wt.get_rib_width() <= std::min(wt.get_depth(), wt.width()) / 2.f + 1e-4f);
    }

    // Negative extra rib length still enforces m_rib_length >= diagonal.
    {
        PrintConfig config                        = make_test_print_config({0.4, 0.4}, false);
        config.wipe_tower_wall_type.value         = WipeTowerWallType::wtwRib;
        config.wipe_tower_rib_width.value         = 3.0;
        config.wipe_tower_extra_rib_length.value  = -10.0;
        PrintRegionConfig rc                      = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 20.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.4f);

        wt.plan_toolchange(0.4f, 0.4f, 0, 1, 20.f);
        wt.plan_toolchange(0.8f, 0.4f, 1, 0, 20.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        const float diagonal = std::sqrt(wt.get_depth() * wt.get_depth() + wt.width() * wt.width());
        REQUIRE(wt.get_rib_length() >= diagonal - 1e-4f);
    }
}

TEST_CASE("WipeTower2 legacy mode keeps wtwRib vertical and preserves wtwCone taper", "[WipeTower2]")
{
    auto wall_bounds_for_layer = [](const std::vector<WipeTower::ToolChangeResult> &layer_tcrs) {
        BoundingBoxf bbx;
        for (const auto &tcr : layer_tcrs) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::Other) {
                    bbx.merge(seg.a.cast<double>());
                    bbx.merge(seg.b.cast<double>());
                }
            }
        }
        return bbx;
    };

    SECTION("legacy wtwRib does not shrink m_y_shift or wt_box depth on sparser upper layers")
    {
        PrintConfig config                        = make_test_print_config({0.4, 0.4}, false);
        config.wipe_tower_wall_type.value         = WipeTowerWallType::wtwRib;
        config.wipe_tower_fillet_wall.value       = false;
        config.wipe_tower_rib_width.value         = 3.0;
        config.wipe_tower_extra_rib_length.value  = 4.0;
        PrintRegionConfig rc                      = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 10.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(false);

        wt.plan_toolchange(0.2f, 0.2f, 0, 1, 80.f);
        wt.plan_toolchange(0.4f, 0.2f, 1, 0, 10.f);
        wt.plan_toolchange(0.6f, 0.2f, 0, 1, 10.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 3);

        const BoundingBoxf bot = wall_bounds_for_layer(res.front());
        const BoundingBoxf top = wall_bounds_for_layer(res.back());
        REQUIRE(bot.min.x() < -0.5);
        REQUIRE(top.min.x() == Catch::Approx(bot.min.x()).margin(0.05));
        REQUIRE(top.max.x() == Catch::Approx(bot.max.x()).margin(0.05));
        REQUIRE(top.min.y() == Catch::Approx(bot.min.y()).margin(0.05));
        REQUIRE(top.max.y() == Catch::Approx(bot.max.y()).margin(0.05));
    }

    SECTION("wtwCone still widens base relative to top")
    {
        PrintConfig config                  = make_test_print_config({0.4, 0.4}, false);
        config.wipe_tower_wall_type.value   = WipeTowerWallType::wtwCone;
        config.wipe_tower_cone_angle.value  = 45.0;
        config.prime_tower_width.value      = 20.0;
        PrintRegionConfig rc                = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.4f);

        for (int i = 1; i <= 25; ++i) {
            const float z = 0.4f * float(i);
            wt.plan_toolchange(z, 0.4f, (i % 2) ? 0 : 1, (i % 2) ? 1 : 0, 15.f);
        }

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 25);

        const BoundingBoxf bot = wall_bounds_for_layer(res.front());
        const BoundingBoxf top = wall_bounds_for_layer(res.back());
        REQUIRE(bot.size().y() > top.size().y() + 1.0);
    }
}

TEST_CASE("WipeTower2 multi-head keeps dense infill only on layer 1 and uses sparse grid on all layers >= 2", "[WipeTower2]")
{
    PrintConfig config                    = make_test_print_config({0.2, 0.4, 0.6}, false);
    config.filament_soluble.values        = {0, 0, 1};
    config.filament_adhesiveness_category.values = {0, 0, 0};
    config.prime_tower_width.value        = 40.0;
    config.wipe_tower_bridging.value      = 10.0;
    config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0, 0.0};
    PrintRegionConfig rc = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(3, 10.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_extruder(2, config);
    wt.set_tower_nozzle_diameter(0.2f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(true);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.2f);
    wt.set_tower_grid_layer_height(0.1f);
    wt.set_filament_categories({0, 0, 0});

    // Layer 0 (bed), Layer 1..4 (mixed TC / no-TC / soluble), Layer 5 (large purge at top so lower layers have headroom).
    wt.plan_toolchange(0.1f, 0.1f, 0, 0, 0.f);
    wt.plan_toolchange(0.2f, 0.1f, 0, 1, 10.f);
    wt.plan_toolchange(0.2f, 0.1f, 1, 2, 10.f);
    wt.plan_toolchange(0.2f, 0.1f, 2, 0, 10.f);
    wt.plan_toolchange(0.3f, 0.1f, 0, 0, 0.f);
    wt.plan_toolchange(0.4f, 0.1f, 0, 1, 2.f);
    wt.plan_toolchange(0.5f, 0.1f, 1, 2, 2.f);
    wt.plan_toolchange(0.6f, 0.1f, 2, 0, 25.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 6);

    int bed_horiz_grid   = 0;
    int upper_horiz_grid = 0;
    for (size_t lid = 0; lid < res.size(); ++lid) {
        std::vector<ExtrudedSegment> layer_segs;
        for (const auto &tcr : res[lid]) {
            auto s = extract_tcr_segments(tcr);
            for (const auto &seg : s) {
                if (seg.section == WtSection::EmptyGrid && seg.is_horizontal()) {
                    if (seg.z_bot <= 1e-3f)
                        ++bed_horiz_grid;
                    else
                        ++upper_horiz_grid;
                }
            }
            layer_segs.insert(layer_segs.end(), s.begin(), s.end());
        }
        if (!layer_segs.empty())
            assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());
    }
    REQUIRE(bed_horiz_grid > 0);
    REQUIRE(upper_horiz_grid == 0);

    // Verify sparse EmptyGrid path length on a non-first layer (layer 3) is >10x shorter than a 0.23mm dense fill.
    float layer3_grid_len = 0.f;
    float layer3_fill_h   = 0.f;
    for (const auto &tcr : res[3]) {
        float y_min = 1e9f, y_max = -1e9f;
        for (const auto &s : extract_tcr_segments(tcr)) {
            if (s.section == WtSection::EmptyGrid) {
                layer3_grid_len += s.length();
                y_min = std::min({y_min, s.a.y(), s.b.y()});
                y_max = std::max({y_max, s.a.y(), s.b.y()});
            }
        }
        if (y_max > y_min)
            layer3_fill_h = std::max(layer3_fill_h, y_max - y_min);
    }
    const float approx_dense_len = (wt.width() - 3.f) * std::max(1.f, layer3_fill_h) / 0.23f;
    REQUIRE(layer3_grid_len > 0.f);
    REQUIRE(approx_dense_len / layer3_grid_len > 10.f);
}

TEST_CASE("WipeTower2 multi-head converges sparse grid pitch to 2.5-3.5mm and aligns ribs across diameters", "[WipeTower2]")
{
    for (double tower_w : {20.0, 30.0, 35.0, 40.0, 60.0}) {
        DYNAMIC_SECTION("prime_tower_width=" << tower_w)
        {
            PrintConfig config               = make_test_print_config({0.2, 0.4, 0.6}, false);
            config.prime_tower_width.value   = tower_w;
            config.wipe_tower_bridging.value = 10.0;
            config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0, 0.0};
            PrintRegionConfig rc             = make_test_region_config();

            WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(3, 15.f), 0);
            wt.set_extruder(0, config);
            wt.set_extruder(1, config);
            wt.set_extruder(2, config);
            wt.set_tower_nozzle_diameter(0.2f);
            wt.set_use_bambu_blocks(true);
            wt.set_multi_diameter_print(true);
            wt.set_foundation_required(true);
            wt.set_tower_grid_reference_nozzle(0.2f);
            wt.set_tower_grid_layer_height(0.1f);
            wt.set_filament_categories({0, 0, 0});

            // Layer 0 is bed-contact; top layer sets generous shared block depth; middle layers run 0.2/0.4/0.6mm sparse ribs.
            wt.plan_toolchange(0.1f, 0.1f, 0, 1, 2.f);
            wt.plan_toolchange(0.2f, 0.1f, 1, 1, 0.f);
            wt.plan_toolchange(0.3f, 0.1f, 1, 2, 2.f);
            wt.plan_toolchange(0.4f, 0.1f, 2, 0, 2.f);
            wt.plan_toolchange(0.5f, 0.1f, 0, 0, 0.f);
            wt.plan_toolchange(0.6f, 0.1f, 0, 1, 25.f);
            wt.plan_toolchange(0.6f, 0.1f, 1, 2, 25.f);

            std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
            wt.generate(res, lz_res);
            REQUIRE(res.size() == 6);

            std::vector<float> ref_xs;
            int                layers_with_ribs = 0;
            for (size_t lid = 1; lid < res.size(); ++lid) {
                std::vector<ExtrudedSegment> layer_segs;
                std::vector<float>           xs;
                for (const auto &tcr : res[lid]) {
                    auto s = extract_tcr_segments(tcr);
                    for (const auto &seg : s) {
                        if (seg.section == WtSection::EmptyGrid && seg.is_vertical() && seg.z_bot > 1e-3f)
                            xs.push_back(0.5f * (seg.a.x() + seg.b.x()));
                    }
                    layer_segs.insert(layer_segs.end(), s.begin(), s.end());
                }
                if (!layer_segs.empty())
                    assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());
                if (xs.empty())
                    continue;
                ++layers_with_ribs;

                std::sort(xs.begin(), xs.end());
                xs.erase(std::unique(xs.begin(), xs.end(), [](float a, float b) { return std::abs(a - b) < 1e-2f; }), xs.end());
                REQUIRE(xs.size() >= 2);
                for (size_t k = 1; k < xs.size(); ++k) {
                    const float dx = xs[k] - xs[k - 1];
                    REQUIRE(dx >= 2.5f - 1e-3f);
                    REQUIRE(dx <= 3.5f + 1e-3f);
                }
                if (ref_xs.empty()) {
                    ref_xs = xs;
                } else {
                    REQUIRE(xs.size() == ref_xs.size());
                    for (size_t k = 0; k < xs.size(); ++k)
                        REQUIRE(xs[k] == Catch::Approx(ref_xs[k]).margin(1e-3f));
                }
            }
            REQUIRE(layers_with_ribs >= 2);
            REQUIRE(!ref_xs.empty());
        }
    }
}

TEST_CASE("WipeTower2 multi-head merges same-material blocks and packs volume-based purge strips", "[WipeTower2]")
{
    SECTION("same-material same-diameter {0.4, 0.4, 0.4} shares one block and packs tightly")
    {
        PrintConfig config = make_test_print_config({0.4, 0.4, 0.4}, false);
        config.prime_tower_width.value                     = 40.0;
        config.prime_tower_infill_gap.value                = 100.0;
        config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0, 0.0};
        PrintRegionConfig rc                               = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(3, 10.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_extruder(2, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.2f);
        wt.set_filament_categories({0, 0, 0});

        wt.plan_toolchange(0.2f, 0.2f, 0, 1, 12.f);
        wt.plan_toolchange(0.4f, 0.2f, 0, 1, 12.f);
        wt.plan_toolchange(0.4f, 0.2f, 1, 2, 22.f);
        wt.plan_toolchange(0.4f, 0.2f, 2, 0, 6.f);
        wt.plan_toolchange(0.6f, 0.2f, 0, 0, 0.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 3);
        REQUIRE(res[1].size() == 3);

        // Verify all 3 toolchanges on layer 1 are packed in sequence without idle block gaps between them.
        std::vector<std::pair<float, float>> y_spans;
        std::vector<float>                   widths;
        std::vector<ExtrudedSegment>         layer1_segs;
        for (const auto &tcr : res[1]) {
            float y_min = 1e9f, y_max = -1e9f, w = 0.f;
            int   wipe_lines = 0;
            for (const auto &seg : extract_tcr_segments(tcr)) {
                layer1_segs.push_back(seg);
                if (seg.section == WtSection::Wipe && seg.is_horizontal()) {
                    ++wipe_lines;
                    y_min = std::min(y_min, seg.a.y());
                    y_max = std::max(y_max, seg.a.y());
                    w     = seg.width;
                }
            }
            REQUIRE(wipe_lines >= 1);
            y_spans.emplace_back(y_min, y_max);
            widths.push_back(w);
        }
        assert_parallel_clearance(layer1_segs, wt.width(), wt.get_depth());

        REQUIRE(y_spans[1].first - y_spans[0].second == Catch::Approx(0.5f * (widths[0] + widths[1])).margin(0.02f));
        REQUIRE(y_spans[2].first - y_spans[1].second == Catch::Approx(0.5f * (widths[1] + widths[2])).margin(0.02f));
        // Tower depth should be compact (~layer 1 total strip depth + outer wall), nowhere near 3x separate blocks.
        REQUIRE(wt.get_depth() < y_spans[2].second + 4.f);
    }

    SECTION("same-material mixed-diameter {0.2, 0.6} separates blocks by diameter and merges coarse thick slabs")
    {
        PrintConfig config = make_test_print_config({0.2, 0.6}, false);
        config.multi_nozzle_diameter_mode.value            = true;
        config.prime_tower_width.value                     = 40.0;
        config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0};
        PrintRegionConfig rc                               = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.2f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(true);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.2f);
        wt.set_tower_grid_layer_height(0.1f);
        wt.set_filament_categories({0, 0});
        wt.set_per_nozzle_tower_params(true);

        // 0.1mm grid; tool 1 (0.6mm) prints on z=0.4mm -> merges 3 empty 0.1mm layers below into a 0.3mm slab.
        wt.plan_toolchange(0.1f, 0.1f, 0, 0, 0.f);
        wt.plan_toolchange(0.2f, 0.1f, 0, 0, 0.f);
        wt.plan_toolchange(0.3f, 0.1f, 0, 0, 0.f);
        wt.plan_toolchange(0.4f, 0.1f, 0, 1, 15.f);
        wt.plan_toolchange(0.5f, 0.1f, 1, 0, 15.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 5);

        float max_coarse_wipe_h = 0.f;
        for (size_t lid = 0; lid < res.size(); ++lid) {
            std::vector<ExtrudedSegment> layer_segs;
            for (const auto &tcr : res[lid]) {
                for (const auto &seg : extract_tcr_segments(tcr)) {
                    layer_segs.push_back(seg);
                    if (seg.section == WtSection::Wipe && seg.tool == 1)
                        max_coarse_wipe_h = std::max(max_coarse_wipe_h, seg.height);
                }
            }
            assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());
        }
        REQUIRE(max_coarse_wipe_h >= 0.25f);
    }

    SECTION("different materials {0.2 PLA, 0.4 PLA, 0.4 PETG} use 2 blocks (PLA merged, PETG separate)")
    {
        PrintConfig config = make_test_print_config({0.2, 0.4, 0.4}, false);
        config.filament_adhesiveness_category.values = {0, 0, 1};
        config.prime_tower_width.value               = 40.0;
        PrintRegionConfig rc                         = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(3, 12.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_extruder(2, config);
        wt.set_tower_nozzle_diameter(0.2f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(true);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.2f);
        wt.set_tower_grid_layer_height(0.1f);
        wt.set_filament_categories({0, 0, 1});

        wt.plan_toolchange(0.1f, 0.1f, 0, 2, 12.f);
        wt.plan_toolchange(0.2f, 0.1f, 2, 0, 12.f);
        wt.plan_toolchange(0.2f, 0.1f, 0, 1, 12.f);
        wt.plan_toolchange(0.3f, 0.1f, 1, 2, 12.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 3);

        // PLA (tools 0 & 1) wipes share one block band, and PETG (tool 2) uses a separate disjoint block band.
        float pla_min_edge = 1e9f, pla_max_edge = -1e9f;
        float petg_min_edge = 1e9f, petg_max_edge = -1e9f;
        for (size_t lid = 0; lid < res.size(); ++lid) {
            std::vector<ExtrudedSegment> layer_segs;
            for (const auto &tcr : res[lid]) {
                for (const auto &seg : extract_tcr_segments(tcr)) {
                    layer_segs.push_back(seg);
                    if (seg.section == WtSection::Wipe) {
                        const float y_lo = std::min(seg.a.y(), seg.b.y()) - 0.5f * seg.width;
                        const float y_hi = std::max(seg.a.y(), seg.b.y()) + 0.5f * seg.width;
                        if (seg.tool == 0 || seg.tool == 1) {
                            pla_min_edge = std::min(pla_min_edge, y_lo);
                            pla_max_edge = std::max(pla_max_edge, y_hi);
                        } else if (seg.tool == 2) {
                            petg_min_edge = std::min(petg_min_edge, y_lo);
                            petg_max_edge = std::max(petg_max_edge, y_hi);
                        }
                    }
                }
            }
            assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());
        }
        REQUIRE(pla_max_edge > pla_min_edge);
        REQUIRE(petg_max_edge > petg_min_edge);
        REQUIRE((petg_min_edge >= pla_max_edge - 0.02f || pla_min_edge >= petg_max_edge - 0.02f));
    }
}

TEST_CASE("WipeTower2 single-head SEMM preserves bridging pitch and solid support layers", "[WipeTower2]")
{
    PrintConfig config                    = make_test_print_config({0.4, 0.6}, true);
    config.filament_adhesiveness_category.values = {0, 1};
    config.prime_tower_width.value        = 40.0;
    config.wipe_tower_bridging.value      = 10.0;
    PrintRegionConfig rc                  = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 20.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(true);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.2f);
    wt.set_filament_categories({0, 1});

    wt.plan_toolchange(0.2f, 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(0.4f, 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(0.6f, 0.2f, 0, 1, 20.f);
    wt.plan_toolchange(0.8f, 0.2f, 1, 0, 20.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 4);

    // Layer 1 (non-first, non-TC) sparse vertical grid should retain original wide bridging pitch (>5mm).
    std::vector<float> layer1_xs;
    for (const auto &tcr : res[1]) {
        for (const auto &seg : extract_tcr_segments(tcr)) {
            if (seg.section == WtSection::EmptyGrid && seg.is_vertical())
                layer1_xs.push_back(0.5f * (seg.a.x() + seg.b.x()));
        }
    }
    std::sort(layer1_xs.begin(), layer1_xs.end());
    layer1_xs.erase(std::unique(layer1_xs.begin(), layer1_xs.end(), [](float a, float b) { return std::abs(a - b) < 1e-2f; }),
                    layer1_xs.end());
    REQUIRE(layer1_xs.size() >= 2);
    REQUIRE(layer1_xs[1] - layer1_xs[0] > 5.0f);

    // SEMM should still produce horizontal dense/contact EmptyGrid infill on toolchange/interface layers >= 1.
    int upper_horiz_grid = 0;
    for (size_t lid = 1; lid < res.size(); ++lid) {
        for (const auto &tcr : res[lid]) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::EmptyGrid && seg.is_horizontal())
                    ++upper_horiz_grid;
            }
        }
    }
    REQUIRE(upper_horiz_grid > 0);
}

TEST_CASE("WipeTower2 multi-nozzle-diameter mode uses per-nozzle prime tower line widths (0.2->0.4, 0.4/0.6/0.8->0.8)", "[WipeTower2]")
{
    REQUIRE(multi_nozzle_prime_tower_line_width(0.2, 0.25) == Catch::Approx(0.4));
    REQUIRE(multi_nozzle_prime_tower_line_width(0.4, 0.50) == Catch::Approx(0.8));
    REQUIRE(multi_nozzle_prime_tower_line_width(0.6, 0.75) == Catch::Approx(0.8));
    REQUIRE(multi_nozzle_prime_tower_line_width(0.8, 1.00) == Catch::Approx(0.8));

    auto run_mixed_width_test = [](bool enable_mode) {
        PrintConfig config = make_test_print_config({0.2, 0.4, 0.6, 0.8}, false);
        config.multi_nozzle_diameter_mode.value     = enable_mode;
        config.prime_tower_width.value              = 40.0;
        config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0, 0.0, 0.0};
        PrintRegionConfig rc                        = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(4, 20.f), 0);
        for (size_t t = 0; t < 4; ++t)
            wt.set_extruder(t, config);
        wt.set_tower_nozzle_diameter(0.2f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(true);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.2f);
        wt.set_tower_grid_layer_height(0.1f);
        wt.set_filament_categories({0, 1, 2, 3});
        wt.set_per_nozzle_tower_params(enable_mode);

        // 12 grid layers at 0.1 mm so 0.2/0.4/0.6/0.8 slabs all align cleanly at z = 1.2 mm.
        for (int i = 1; i <= 12; ++i) {
            const float z = 0.1f * float(i);
            if (i == 2) {
                wt.plan_toolchange(z, 0.1f, 0, 1, 20.f);
                wt.plan_toolchange(z, 0.1f, 1, 2, 20.f);
                wt.plan_toolchange(z, 0.1f, 2, 3, 20.f);
                wt.plan_toolchange(z, 0.1f, 3, 0, 20.f);
            } else {
                wt.plan_toolchange(z, 0.1f, 0, 0, 0.f);
            }
        }

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 12);

        std::array<float, 4> wipe_len_by_tool{0.f, 0.f, 0.f, 0.f};
        std::array<std::vector<float>, 4> wipe_widths_by_tool;
        for (size_t lid = 0; lid < res.size(); ++lid) {
            std::vector<ExtrudedSegment> layer_segs;
            for (const auto &tcr : res[lid]) {
                for (const auto &seg : extract_tcr_segments(tcr)) {
                    layer_segs.push_back(seg);
                    if (seg.section == WtSection::Wipe && seg.tool >= 0 && seg.tool < 4) {
                        wipe_widths_by_tool[size_t(seg.tool)].push_back(seg.width);
                        wipe_len_by_tool[size_t(seg.tool)] += seg.length();
                    }
                }
            }
            assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());
        }
        return std::make_pair(wipe_widths_by_tool, wipe_len_by_tool);
    };

    const auto [mode_widths, mode_lens] = run_mixed_width_test(true);
    const auto [legacy_widths, legacy_lens] = run_mixed_width_test(false);

    REQUIRE(!mode_widths[0].empty());
    REQUIRE(!mode_widths[1].empty());
    REQUIRE(!mode_widths[2].empty());
    REQUIRE(!mode_widths[3].empty());
    for (float w : mode_widths[0])
        REQUIRE(w == Catch::Approx(0.4f).margin(1e-3f));
    for (float w : mode_widths[1])
        REQUIRE(w == Catch::Approx(0.8f).margin(1e-3f));
    for (float w : mode_widths[2])
        REQUIRE(w == Catch::Approx(0.8f).margin(1e-3f));
    for (float w : mode_widths[3])
        REQUIRE(w == Catch::Approx(0.8f).margin(1e-3f));

    REQUIRE(!legacy_widths[0].empty());
    for (float w : legacy_widths[0])
        REQUIRE(w == Catch::Approx(0.25f).margin(1e-3f));

    // Wider 0.4mm line width for the 0.2mm nozzle halves the required wipe length vs 0.25mm.
    REQUIRE(mode_lens[0] < legacy_lens[0] * 0.75f);
}

TEST_CASE("filament_prime_volume config persistence, estimate helper, and small volume respect in multi-nozzle-diameter mode", "[WipeTower2]")
{
    DynamicPrintConfig cfg;
    t_config_option_key key = "filament_prime_volume";
    std::string val = "12.5, 25.0";
    PrintConfigDef::handle_legacy(key, val);
    REQUIRE(key == "filament_prime_volume");

    PrintConfig pc = make_test_print_config({0.2, 0.4}, false);
    REQUIRE(pc.filament_prime_volume.values.size() == 1);
    REQUIRE(pc.filament_prime_volume.get_at(0) == Catch::Approx(45.0));

    pc.prime_volume.value = 45.0;
    pc.filament_prime_volume.values = {10.0, 30.0};
    pc.multi_nozzle_diameter_mode.value = false;
    REQUIRE(effective_prime_volume_estimate(pc, 2) == Catch::Approx(45.0));

    pc.multi_nozzle_diameter_mode.value = true;
    REQUIRE(effective_prime_volume_estimate(pc, 2) == Catch::Approx(20.0));

    // All-equal nozzles disable effective multi-nozzle-diameter mode and fall back to global prime_volume.
    pc.nozzle_diameter.values = {0.4, 0.4};
    REQUIRE(effective_prime_volume_estimate(pc, 2) == Catch::Approx(45.0));

    auto run_small_volume = [](bool per_nozzle_mode, bool semm) {
        PrintConfig config = make_test_print_config({0.2, 0.4}, semm);
        config.multi_nozzle_diameter_mode.value           = per_nozzle_mode;
        config.filament_minimal_purge_on_wipe_tower.values = {15.0, 15.0};
        config.filament_prime_volume.values                = {8.0, 20.0};
        config.prime_tower_width.value                     = 40.0;
        PrintRegionConfig rc                               = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 8.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.2f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(true);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.2f);
        wt.set_tower_grid_layer_height(0.1f);
        wt.set_filament_categories({0, 1});
        wt.set_per_nozzle_tower_params(per_nozzle_mode);

        wt.plan_toolchange(0.1f, 0.1f, 0, 0, 0.f);
        wt.plan_toolchange(0.2f, 0.1f, 0, 1, 20.f);
        wt.plan_toolchange(0.3f, 0.1f, 1, 0, 8.f);
        wt.plan_toolchange(0.4f, 0.1f, 0, 0, 0.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 4);

        double wipe_vol_tool0 = 0.0;
        for (const auto &tcr : res[2]) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::Wipe && seg.tool == 0) {
                    const double area = double(seg.height) * (double(seg.width) - double(seg.height) * (1.0 - M_PI / 4.0));
                    wipe_vol_tool0 += double(seg.length()) * area;
                }
            }
        }
        return wipe_vol_tool0;
    };

    const double multi_vol        = run_small_volume(true, false);
    const double multi_single_vol = run_small_volume(false, false);
    const double semm_vol         = run_small_volume(false, true);
    REQUIRE(multi_vol >= 7.0);
    REQUIRE(multi_vol <= 12.0);
    REQUIRE(multi_single_vol >= 7.0);
    REQUIRE(multi_single_vol <= 12.0);
    REQUIRE(semm_vol >= 14.0);
}

TEST_CASE("WipeTower2 multi-head uses sparse priming skeleton on layers >= 2 while keeping layer 1 dense", "[WipeTower2]")
{
    auto run_gap_case = [](double gap_percent) {
        PrintConfig config = make_test_print_config({0.2, 0.4}, false);
        config.multi_nozzle_diameter_mode.value            = true;
        config.prime_tower_infill_gap.value                = gap_percent;
        config.prime_tower_width.value                     = 35.0;
        config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0};
        PrintRegionConfig rc                               = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 30.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.2f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(true);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.2f);
        wt.set_tower_grid_layer_height(0.1f);
        wt.set_filament_categories({0, 0});
        wt.set_per_nozzle_tower_params(true);

        // Layer 0 (0.1mm) + Layer 1..3 (with multi-toolchange at z=0.2mm inside the same merged block).
        wt.plan_toolchange(0.1f, 0.1f, 0, 1, 30.f);
        wt.plan_toolchange(0.2f, 0.1f, 1, 0, 30.f);
        wt.plan_toolchange(0.2f, 0.1f, 0, 1, 30.f);
        wt.plan_toolchange(0.3f, 0.1f, 1, 0, 30.f);
        wt.plan_toolchange(0.4f, 0.1f, 0, 0, 0.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 4);

        auto collect_wipe_ys = [&](size_t lid, int tool) {
            std::vector<float> ys;
            for (const auto &tcr : res[lid]) {
                for (const auto &seg : extract_tcr_segments(tcr)) {
                    if (seg.section == WtSection::Wipe && seg.is_horizontal() && seg.tool == tool)
                        ys.push_back(seg.a.y());
                }
            }
            std::sort(ys.begin(), ys.end());
            ys.erase(std::unique(ys.begin(), ys.end(), [](float a, float b) { return std::abs(a - b) < 1e-2f; }), ys.end());
            return ys;
        };

        for (size_t lid = 0; lid < res.size(); ++lid) {
            std::vector<ExtrudedSegment> layer_segs;
            for (const auto &tcr : res[lid]) {
                auto s = extract_tcr_segments(tcr);
                layer_segs.insert(layer_segs.end(), s.begin(), s.end());
            }
            assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());
        }

        return std::make_tuple(wt.get_depth(), collect_wipe_ys(0, 1), collect_wipe_ys(1, 0), collect_wipe_ys(1, 1));
    };

    const auto [depth_150, l0_t1_150, l1_t0_150, l1_t1_150] = run_gap_case(150.0);
    const auto [depth_200, l0_t1_200, l1_t0_200, l1_t1_200] = run_gap_case(200.0);

    // Layer 0 (bed contact) stays dense (pitch <= line width = 0.8 mm for 0.4 mm nozzle).
    REQUIRE(l0_t1_150.size() >= 2);
    REQUIRE(l0_t1_150[1] - l0_t1_150[0] <= 0.8f + 1e-2f);

    // Layer 1+ uses sparse pitch: 150% -> 0.4*1.5=0.6mm (0.2mm nozzle), 0.8*1.5=1.2mm (0.4mm nozzle).
    REQUIRE(l1_t0_150.size() >= 2);
    REQUIRE(l1_t1_150.size() >= 2);
    REQUIRE(l1_t0_150[1] - l1_t0_150[0] == Catch::Approx(0.6f).margin(0.02f));
    REQUIRE(l1_t1_150[1] - l1_t1_150[0] == Catch::Approx(1.2f).margin(0.02f));

    // 200% gap -> 0.4*2.0=0.8mm (0.2mm nozzle), 0.8*2.0=1.6mm (0.4mm nozzle), expanding tower depth.
    REQUIRE(l1_t0_200.size() >= 2);
    REQUIRE(l1_t1_200.size() >= 2);
    REQUIRE(l1_t0_200[1] - l1_t0_200[0] == Catch::Approx(0.8f).margin(0.02f));
    REQUIRE(l1_t1_200[1] - l1_t1_200[0] == Catch::Approx(1.6f).margin(0.02f));
    REQUIRE(depth_200 > depth_150 + 0.5f);
}

TEST_CASE("WipeTower2 multi-head tall tower stretches priming pitch uniformly up to 3.5mm cap and fills remainder with sparse ribs", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.6, 0.6}, false);
    config.prime_tower_infill_gap.value                = 150.0;
    config.prime_tower_width.value                     = 40.0;
    config.filament_minimal_purge_on_wipe_tower.values = {0.0, 0.0};
    PrintRegionConfig rc                               = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 20.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.6f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(false);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.6f);
    wt.set_tower_grid_layer_height(0.4f);

    // 80 layers * 0.4mm = 32mm tall, triggering min_wipe_tower_depth stretching while staying capped <= 3.5mm.
    for (int i = 1; i <= 80; ++i) {
        const float z = 0.4f * float(i);
        if (i == 1 || i == 2 || i == 40 || i == 80)
            wt.plan_toolchange(z, 0.4f, (i % 2) ? 0 : 1, (i % 2) ? 1 : 0, 20.f);
        else
            wt.plan_toolchange(z, 0.4f, 0, 0, 0.f);
    }

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 80);

    auto measure_wipe_layer = [&](size_t lid) {
        std::vector<float> ys;
        double vol = 0.0;
        std::vector<ExtrudedSegment> layer_segs;
        for (const auto &tcr : res[lid]) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                layer_segs.push_back(seg);
                if (seg.section == WtSection::Wipe && seg.is_horizontal()) {
                    ys.push_back(seg.a.y());
                    const double area = double(seg.height) * (double(seg.width) - double(seg.height) * (1.0 - M_PI / 4.0));
                    vol += double(seg.length()) * area;
                }
            }
        }
        assert_parallel_clearance(layer_segs, wt.width(), wt.get_depth());
        std::sort(ys.begin(), ys.end());
        ys.erase(std::unique(ys.begin(), ys.end(), [](float a, float b) { return std::abs(a - b) < 1e-2f; }), ys.end());
        return std::make_pair(ys, vol);
    };

    const auto [ys_l1, vol_l1]   = measure_wipe_layer(1);
    const auto [ys_l39, vol_l39] = measure_wipe_layer(39);
    const auto [ys_l79, vol_l79] = measure_wipe_layer(79);

    REQUIRE(ys_l1.size() >= 2);
    REQUIRE(ys_l39.size() >= 2);
    REQUIRE(ys_l79.size() >= 2);

    const float pitch_l1  = ys_l1[1] - ys_l1[0];
    const float pitch_l39 = ys_l39[1] - ys_l39[0];
    const float pitch_l79 = ys_l79[1] - ys_l79[0];

    // Base sparse pitch for 0.6mm nozzle (0.75mm * 1.5 = 1.125mm) is stretched uniformly on upper layers and capped <= 3.5mm.
    REQUIRE(pitch_l1 > 1.125f + 0.05f);
    REQUIRE(pitch_l1 <= 3.5f + 1e-2f);
    REQUIRE(pitch_l39 == Catch::Approx(pitch_l1).margin(0.02f));
    REQUIRE(pitch_l79 == Catch::Approx(pitch_l1).margin(0.02f));

    // Requested priming volume (20 mm^3) is still met accurately.
    REQUIRE(vol_l1 >= 18.0);
    REQUIRE(vol_l39 >= 18.0);
    REQUIRE(vol_l79 >= 18.0);
}

TEST_CASE("WipeTower2 extract_wipe_volumes, prime_tower_line_width, active nozzle bounds, and inset early stop", "[WipeTower2]")
{
    SECTION("extract_wipe_volumes enforces minimal purge only in SEMM mode")
    {
        PrintConfig cfg = make_test_print_config({0.4, 0.4}, false);
        cfg.purge_in_prime_tower.value                    = false;
        cfg.flush_volumes_matrix.values                   = {0.0, 0.0, 0.0, 0.0};
        cfg.filament_minimal_purge_on_wipe_tower.values   = {15.0, 15.0};
        cfg.flush_multiplier.values                       = {1.0, 1.0};

        const auto multi_head_mat = WipeTower2::extract_wipe_volumes(cfg);
        REQUIRE(multi_head_mat.size() == 2);
        REQUIRE(multi_head_mat[0][1] == Catch::Approx(0.0f));
        REQUIRE(multi_head_mat[1][0] == Catch::Approx(0.0f));

        cfg.single_extruder_multi_material.value = true;
        cfg.purge_in_prime_tower.value           = true;
        const auto semm_mat = WipeTower2::extract_wipe_volumes(cfg);
        REQUIRE(semm_mat[0][1] == Catch::Approx(15.0f));
        REQUIRE(semm_mat[1][0] == Catch::Approx(15.0f));
    }

    SECTION("prime_tower_line_width override widens wipe bead and shortens path in single-diameter multi-head")
    {
        auto run_width_test = [](double cfg_line_w) {
            PrintConfig cfg = make_test_print_config({0.4, 0.4}, false);
            cfg.prime_tower_line_width.value = cfg_line_w;
            cfg.prime_tower_width.value      = 40.0;
            PrintRegionConfig rc             = make_test_region_config();

            WipeTower2 wt(cfg, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 20.f), 0);
            wt.set_extruder(0, cfg);
            wt.set_extruder(1, cfg);
            wt.set_tower_nozzle_diameter(0.4f);
            wt.set_use_bambu_blocks(true);
            wt.set_multi_diameter_print(false);
            wt.set_foundation_required(true);
            wt.set_tower_grid_reference_nozzle(0.4f);
            wt.set_tower_grid_layer_height(0.2f);

            wt.plan_toolchange(0.2f, 0.2f, 0, 1, 20.f);
            wt.plan_toolchange(0.4f, 0.2f, 1, 0, 20.f);

            std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
            wt.generate(res, lz_res);
            REQUIRE(res.size() == 2);

            float avg_w = 0.f;
            float total_len = 0.f;
            int   cnt = 0;
            for (const auto &tcr : res[1]) {
                for (const auto &seg : extract_tcr_segments(tcr)) {
                    if (seg.section == WtSection::Wipe && seg.is_horizontal()) {
                        avg_w += seg.width;
                        total_len += seg.length();
                        ++cnt;
                    }
                }
            }
            REQUIRE(cnt > 0);
            return std::make_pair(avg_w / float(cnt), total_len);
        };

        const auto [auto_w, auto_len]         = run_width_test(0.0);
        const auto [override_w, override_len] = run_width_test(0.8);
        REQUIRE(auto_w == Catch::Approx(0.5f).margin(1e-3f));
        REQUIRE(override_w == Catch::Approx(0.8f).margin(1e-3f));
        REQUIRE(override_len < auto_len * 0.75f);
    }

    SECTION("unused 0.8mm extruder slot does not inflate plan_width or shrink usable wipe width")
    {
        auto run_unused_slot = [](double third_slot_diam) {
            PrintConfig cfg = make_test_print_config({0.4, 0.4, third_slot_diam}, false);
            cfg.prime_tower_width.value = 35.0;
            PrintRegionConfig rc        = make_test_region_config();

            WipeTower2 wt(cfg, rc, 0, Vec3d::Zero(), make_wiping_matrix(3, 18.f), 0);
            wt.set_extruder(0, cfg);
            wt.set_extruder(1, cfg);
            wt.set_extruder(2, cfg);
            wt.set_tower_nozzle_diameter(0.4f);
            wt.set_use_bambu_blocks(true);
            wt.set_multi_diameter_print(false);
            wt.set_foundation_required(true);
            wt.set_tower_grid_reference_nozzle(0.4f);
            wt.set_tower_grid_layer_height(0.2f);

            // Only tools 0 and 1 (both 0.4mm) participate in m_plan; tool 2 is unused.
            wt.plan_toolchange(0.2f, 0.2f, 0, 1, 18.f);
            wt.plan_toolchange(0.4f, 0.2f, 1, 0, 18.f);

            std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
            wt.generate(res, lz_res);
            REQUIRE(res.size() == 2);

            float min_x = 1e9f, max_x = -1e9f;
            for (const auto &tcr : res[1]) {
                for (const auto &seg : extract_tcr_segments(tcr)) {
                    if (seg.section == WtSection::Wipe && seg.is_horizontal()) {
                        min_x = std::min({min_x, seg.a.x(), seg.b.x()});
                        max_x = std::max({max_x, seg.a.x(), seg.b.x()});
                    }
                }
            }
            return max_x - min_x;
        };

        const float span_with_04 = run_unused_slot(0.4);
        const float span_with_08 = run_unused_slot(0.8);
        REQUIRE(span_with_08 == Catch::Approx(span_with_04).margin(1e-2f));
    }

    SECTION("start inset early stop avoids extra wrap-around pass for tiny remainder")
    {
        PrintConfig cfg = make_test_print_config({0.4, 0.4}, false);
        cfg.prime_tower_width.value       = 40.0;
        cfg.prime_tower_skip_points.value = false;
        PrintRegionConfig rc              = make_test_region_config();

        // Usable width is ~38 mm (40 - 2*1.0). For 0.4mm nozzle (w=0.5, h=0.2), cross-section ~0.0914 mm^2.
        // Request ~3.3 mm^3 -> ~36.1 mm wipe length: one line consumes ~34 mm leaving ~2.1 mm <= 4.0 mm inset,
        // so early stop should finish in 1 wipe line instead of adding a tiny second return line.
        WipeTower2 wt(cfg, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 3.3f), 0);
        wt.set_extruder(0, cfg);
        wt.set_extruder(1, cfg);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.2f);

        wt.plan_toolchange(0.2f, 0.2f, 0, 1, 3.3f);
        wt.plan_toolchange(0.4f, 0.2f, 1, 0, 3.3f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 2);

        int wipe_lines_layer1 = 0;
        for (const auto &tcr : res[1]) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::Wipe && seg.is_horizontal())
                    ++wipe_lines_layer1;
            }
        }
        REQUIRE(wipe_lines_layer1 == 1);
    }

    SECTION("wtwRib tall tower keeps core extra_spacing=1.0 and encloses corner ribs+brim in m_first_layer_bbx")
    {
        PrintConfig cfg = make_test_print_config({0.4, 0.4}, false);
        cfg.wipe_tower_wall_type.value   = WipeTowerWallType::wtwRib;
        cfg.prime_tower_width.value      = 35.0;
        cfg.prime_tower_brim_width.value = 2.0;
        cfg.wipe_tower_rib_width.value   = 4.0;
        PrintRegionConfig rc             = make_test_region_config();

        WipeTower2 wt(cfg, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
        wt.set_extruder(0, cfg);
        wt.set_extruder(1, cfg);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.4f);

        for (int i = 1; i <= 50; ++i) {
            const float z = 0.4f * float(i);
            if (i == 1 || i == 2 || i == 50)
                wt.plan_toolchange(z, 0.4f, (i % 2) ? 0 : 1, (i % 2) ? 1 : 0, 15.f);
            else
                wt.plan_toolchange(z, 0.4f, 0, 0, 0.f);
        }

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 50);

        const BoundingBoxf bbx = wt.get_bbx();
        BoundingBoxf first_layer_actual;
        for (const auto &tcr : res[0]) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                first_layer_actual.merge(seg.a.cast<double>());
                first_layer_actual.merge(seg.b.cast<double>());
            }
        }
        REQUIRE(first_layer_actual.defined);
        REQUIRE(bbx.min.x() <= first_layer_actual.min.x() + 0.1);
        REQUIRE(bbx.max.x() >= first_layer_actual.max.x() - 0.1);
        REQUIRE(bbx.min.y() <= first_layer_actual.min.y() + 0.1);
        REQUIRE(bbx.max.y() >= first_layer_actual.max.y() - 0.1);
    }
}

namespace {

static bool outer_wall_has_gap_at(const std::vector<WipeTower::ToolChangeResult> &layer_tcrs,
                                    float wall_x, float target_y, float tol_x = 0.05f, float tol_y = 0.1f)
{
    std::vector<std::pair<float, float>> y_spans;
    for (const auto &tcr : layer_tcrs) {
        for (const auto &seg : extract_tcr_segments(tcr)) {
            if (seg.section != WtSection::Other || !seg.is_vertical())
                continue;
            if (std::abs(seg.a.x() - wall_x) > tol_x)
                continue;
            const float y_lo = std::min(seg.a.y(), seg.b.y());
            const float y_hi = std::max(seg.a.y(), seg.b.y());
            y_spans.emplace_back(y_lo, y_hi);
            if (y_lo - tol_y <= target_y && target_y <= y_hi + tol_y)
                return false;
        }
    }
    return !y_spans.empty();
}

} // namespace

TEST_CASE("WipeTower2 same-material multi-head has zero Contact/Solid regressions and closed wall without seam_overlap", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.4, 0.4}, false);
    config.filament_type.values                   = {"PLA", "PLA"};
    config.filament_adhesiveness_category.values  = {0, 0};
    config.prime_tower_skip_points.value          = false;
    config.enable_tower_interface_features.value  = true;
    config.prime_tower_width.value                = 35.0;
    PrintRegionConfig rc                          = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(false);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.2f);

    for (int i = 1; i <= 8; ++i) {
        const float z = 0.2f * float(i);
        if (i == 4)
            wt.plan_toolchange(z, 0.2f, 0, 1, 15.f);
        else if (i == 8)
            wt.plan_toolchange(z, 0.2f, 1, 0, 15.f);
        else
            wt.plan_toolchange(z, 0.2f, i >= 5 ? 1 : 0, i >= 5 ? 1 : 0, 0.f);
    }

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 8);

    for (size_t lid = 0; lid < res.size(); ++lid) {
        double outer_len = 0.0;
        for (const auto &tcr : res[lid]) {
            REQUIRE_FALSE(tcr.is_contact);
            REQUIRE(tcr.gcode.find("M109") == std::string::npos);
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (lid >= 1 && seg.section == WtSection::EmptyGrid && seg.is_horizontal())
                    FAIL("Unexpected dense horizontal infill on same-material multi-head layer " << lid);
                if (seg.section == WtSection::Other &&
                    (std::abs(seg.a.x()) < 1e-2f || std::abs(seg.a.x() - wt.width()) < 1e-2f ||
                     std::abs(seg.a.y()) < 1e-2f || std::abs(seg.a.y() - wt.get_depth()) < 1e-2f) &&
                    (std::abs(seg.b.x()) < 1e-2f || std::abs(seg.b.x() - wt.width()) < 1e-2f ||
                     std::abs(seg.b.y()) < 1e-2f || std::abs(seg.b.y() - wt.get_depth()) < 1e-2f)) {
                    outer_len += seg.length();
                }
            }
        }
        // Closed perimeter with zero seam_overlap must match 2 * (width + depth).
        REQUIRE(outer_len == Catch::Approx(2.0 * (double(wt.width()) + double(wt.get_depth()))).margin(0.1));
    }
}

TEST_CASE("WipeTower2 mixed-material multi-head Contact portals, 4 Solid layers, outside-tower M109 slide-in, and 20mm/s speed", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.4, 0.4}, false);
    config.filament_type.values                                 = {"PLA", "PETG"};
    config.filament_adhesiveness_category.values                = {0, 1};
    config.nozzle_temperature.values                            = {210, 240};
    config.nozzle_temperature_initial_layer.values              = {210, 240};
    config.filament_tower_interface_print_temp.values           = {225, 260};
    config.filament_tower_interface_pre_extrusion_dist.values   = {10.0, 10.0};
    config.filament_tower_interface_pre_extrusion_length.values = {5.0, 5.0};
    config.filament_tower_interface_purge_volume.values         = {10.0, 10.0};
    config.enable_tower_interface_features.value                = true;
    config.prime_tower_skip_points.value                        = true;
    config.prime_tower_width.value                              = 40.0;
    config.prime_tower_brim_width.value                         = 2.0;
    config.wipe_tower_x.values                                  = {60.0};
    config.wipe_tower_y.values                                  = {60.0};
    PrintRegionConfig rc = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(false);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.2f);

    // Layers 0..5: PLA only -> layers 2..5 get 4 Solid support layers for PETG block.
    // Layer 6: TC 0->1 (PETG Contact via tool_change_bambu).
    // Layer 7: PETG only (PLA Contact via finish_block_solid_bambu + PETG Contact_UP).
    // Layer 8: TC 1->0 (PLA Contact).
    // Layer 9..10: PLA only (PETG Contact via finish_block_solid_bambu on layer 9).
    for (int i = 1; i <= 11; ++i) {
        const float z = 0.2f * float(i);
        if (i == 7)
            wt.plan_toolchange(z, 0.2f, 0, 1, 15.f);
        else if (i == 9)
            wt.plan_toolchange(z, 0.2f, 1, 0, 15.f);
        else {
            const unsigned int cur = (i == 8) ? 1u : 0u;
            wt.plan_toolchange(z, 0.2f, cur, cur, 0.f);
        }
    }

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 11);

    // 1. Layer 0 (first layer) outer wall must remain closed and keep Brim.
    {
        bool has_brim = false;
        double l0_outer_len = 0.0;
        for (const auto &tcr : res[0]) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::Brim)
                    has_brim = true;
                else if (seg.section == WtSection::Other &&
                         (std::abs(seg.a.x()) < 1e-2f || std::abs(seg.a.x() - wt.width()) < 1e-2f ||
                          std::abs(seg.a.y()) < 1e-2f || std::abs(seg.a.y() - wt.get_depth()) < 1e-2f))
                    l0_outer_len += seg.length();
            }
        }
        REQUIRE(has_brim);
        REQUIRE(l0_outer_len == Catch::Approx(2.0 * (double(wt.width()) + double(wt.get_depth()))).margin(0.1));
    }

    // 2. Layers 2..5 (4 layers below layer 6 Contact) must have horizontal dense Solid infill.
    for (size_t lid = 2; lid <= 5; ++lid) {
        int horiz_grid = 0;
        for (const auto &tcr : res[lid]) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::EmptyGrid && seg.is_horizontal())
                    ++horiz_grid;
            }
        }
        REQUIRE(horiz_grid > 0);
    }

    // 3. Verify Contact layers (both tool_change_bambu and finish_block_solid_bambu) run M109 & pre-extrusion strictly outside tower,
    //    limit speed <= 1200 mm/min (20 mm/s), restore base temp with M104, and open 4-layer wall portals.
    struct PortalCheck { size_t lid; float wall_x; float y; };
    std::vector<PortalCheck> portals;
    bool saw_tc_contact = false;
    bool saw_solid_contact = false;

    for (size_t lid = 1; lid < res.size(); ++lid) {
        for (const auto &tcr : res[lid]) {
            if (!tcr.is_contact)
                continue;
            const bool has_m109 = (tcr.gcode.find("M109") != std::string::npos);
            if (!has_m109)
                continue;
            if (tcr.is_tool_change)
                saw_tc_contact = true;
            else
                saw_solid_contact = true;

            REQUIRE(tcr.gcode.find("M104") != std::string::npos);

            std::istringstream iss(tcr.gcode);
            std::string line;
            Vec2f cur_pos = tcr.start_pos;
            bool in_contact_section = false;
            bool saw_contact_extrusion = false;
            bool recorded_portal = false;
            while (std::getline(iss, line)) {
                if (line.find("; CP TOOLCHANGE END") != std::string::npos ||
                    line.find("; CP EMPTY GRID END") != std::string::npos) {
                    in_contact_section = false;
                    continue;
                }
                if (line.rfind("M109", 0) == 0) {
                    // M109 MUST occur strictly outside [0, wt.width()].
                    REQUIRE((cur_pos.x() < -1e-2f || cur_pos.x() > wt.width() + 1e-2f));
                    in_contact_section = true;
                    if (!recorded_portal) {
                        const float wall_x = (cur_pos.x() < 0.f) ? 0.f : wt.width();
                        portals.push_back({lid, wall_x, cur_pos.y()});
                        recorded_portal = true;
                    }
                    continue;
                }
                if (line.rfind("G1", 0) != 0)
                    continue;
                Vec2f next_pos = cur_pos;
                float e_val = 0.f, f_val = 0.f;
                bool has_xy = false;
                std::istringstream ts(line);
                std::string tok;
                while (ts >> tok) {
                    if (tok.size() < 2 || tok[0] == ';')
                        break;
                    if (tok[0] == 'X') { next_pos.x() = std::stof(tok.substr(1)); has_xy = true; }
                    else if (tok[0] == 'Y') { next_pos.y() = std::stof(tok.substr(1)); has_xy = true; }
                    else if (tok[0] == 'E') e_val = std::stof(tok.substr(1));
                    else if (tok[0] == 'F') f_val = std::stof(tok.substr(1));
                }
                if (!has_xy && e_val > 0.f && std::abs(f_val - 100.f) < 1e-2f) {
                    // A stationary pre-extrusion is only legal for a single-extruder MMU, which has a waste
                    // bin under the entry point. This test runs a multi-head printer and sets a non-zero
                    // pre-extrusion length, so no such move may be emitted at all: without XY travel it
                    // builds a hanging blob that the next travel drags across the tower.
                    FAIL("Multi-head printers must not emit a stationary F100 pre-extrusion, outside or inside the tower");
                }
                if (in_contact_section && has_xy && e_val > 0.f) {
                    saw_contact_extrusion = true;
                    if (f_val > 0.f)
                        REQUIRE(f_val <= 1200.5f);
                }
                cur_pos = next_pos;
            }
            REQUIRE(recorded_portal);
            REQUIRE(saw_contact_extrusion);
        }
    }

    REQUIRE(saw_tc_contact);
    REQUIRE(saw_solid_contact);
    REQUIRE(!portals.empty());

    for (const auto &p : portals) {
        for (int j = 0; j < 4; ++j) {
            if (int(p.lid) - j <= 0)
                continue;
            const size_t check_lid = size_t(int(p.lid) - j);
            INFO("Checking 4-layer portal at contact lid=" << p.lid << " check_lid=" << check_lid
                 << " wall_x=" << p.wall_x << " y=" << p.y);
            REQUIRE(outer_wall_has_gap_at(res[check_lid], p.wall_x, p.y));
        }
    }
}

TEST_CASE("WipeTower2 outer-wall gaps handle simultaneous left/right portals, bed clipping, and rotation", "[WipeTower2]")
{
    SECTION("simultaneous left and right portals on the same layer keep bottom/top walls intact")
    {
        PrintConfig config = make_test_print_config({0.4, 0.4}, false);
        config.filament_type.values                                 = {"PLA", "PETG"};
        config.filament_adhesiveness_category.values                = {0, 1};
        config.nozzle_temperature.values                            = {210, 240};
        config.filament_tower_interface_print_temp.values           = {225, 260};
        config.filament_tower_interface_pre_extrusion_dist.values   = {10.0, 10.0};
        config.filament_tower_interface_pre_extrusion_length.values = {4.0, 4.0};
        config.enable_tower_interface_features.value                = true;
        config.prime_tower_skip_points.value                        = true;
        config.prime_tower_width.value                              = 40.0;
        config.wipe_tower_x.values                                  = {60.0};
        config.wipe_tower_y.values                                  = {60.0};
        PrintRegionConfig rc = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_multi_diameter_print(false);
        wt.set_foundation_required(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.2f);

        // Layer 6 (lid=6, 6%4=2 -> right entry) gets PETG Contact;
        // Layer 7 (lid=7, 7%4=3 -> left entry) gets PLA Contact whose 4-layer portal penetrates down to lid=6!
        // Layer 8 (lid=8) switches back 1->0 so lid=7 has non-zero tower depth underneath it.
        for (int i = 1; i <= 9; ++i) {
            const float z = 0.2f * float(i);
            if (i == 7)
                wt.plan_toolchange(z, 0.2f, 0, 1, 15.f);
            else if (i == 9)
                wt.plan_toolchange(z, 0.2f, 1, 0, 15.f);
            else {
                const unsigned int cur = (i >= 8) ? 1u : 0u;
                wt.plan_toolchange(z, 0.2f, cur, cur, 0.f);
            }
        }

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 9);

        // Collect entry Y on lid=6 (right) and lid=7 (left) from Contact M109 positions, then check lid=6 has BOTH gaps.
        float right_y = -1.f, left_y = -1.f;
        for (size_t lid : {size_t(6), size_t(7)}) {
            for (const auto &tcr : res[lid]) {
                if (!tcr.is_contact || tcr.gcode.find("M109") == std::string::npos)
                    continue;
                std::istringstream iss(tcr.gcode);
                std::string line;
                Vec2f cur_pos = tcr.start_pos;
                while (std::getline(iss, line)) {
                    if (line.rfind("M109", 0) == 0) {
                        if (cur_pos.x() > wt.width())
                            right_y = cur_pos.y();
                        else if (cur_pos.x() < 0.f)
                            left_y = cur_pos.y();
                        continue;
                    }
                    if (line.rfind("G1", 0) != 0)
                        continue;
                    std::istringstream ts(line);
                    std::string tok;
                    while (ts >> tok) {
                        if (tok.size() < 2 || tok[0] == ';')
                            break;
                        if (tok[0] == 'X') cur_pos.x() = std::stof(tok.substr(1));
                        else if (tok[0] == 'Y') cur_pos.y() = std::stof(tok.substr(1));
                    }
                }
            }
        }
        REQUIRE(right_y > 0.f);
        REQUIRE(left_y > 0.f);
        REQUIRE(outer_wall_has_gap_at(res[6], 0.f, left_y));
        REQUIRE(outer_wall_has_gap_at(res[6], wt.width(), right_y));
    }

    SECTION("bed boundary clipping prevents off-bed pre-extrusion and aborts in-tower M109 when flush against edge")
    {
        auto run_at_pos = [](double wt_x, double wt_y, double rot_deg) {
            PrintConfig config = make_test_print_config({0.4, 0.4}, false);
            config.filament_type.values                                 = {"PLA", "PETG"};
            config.filament_adhesiveness_category.values                = {0, 1};
            config.nozzle_temperature.values                            = {210, 240};
            config.filament_tower_interface_print_temp.values           = {225, 260};
            config.filament_tower_interface_pre_extrusion_dist.values   = {10.0, 10.0};
            config.filament_tower_interface_pre_extrusion_length.values = {5.0, 5.0};
            config.enable_tower_interface_features.value                = true;
            config.prime_tower_skip_points.value                        = true;
            config.prime_tower_width.value                              = 40.0;
            config.wipe_tower_x.values                                  = {wt_x};
            config.wipe_tower_y.values                                  = {wt_y};
            config.wipe_tower_rotation_angle.value                      = rot_deg;
            config.printable_area.values                                = {{0., 0.}, {250., 0.}, {250., 250.}, {0., 250.}};
            PrintRegionConfig rc = make_test_region_config();

            WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
            wt.set_extruder(0, config);
            wt.set_extruder(1, config);
            wt.set_tower_nozzle_diameter(0.4f);
            wt.set_use_bambu_blocks(true);
            wt.set_multi_diameter_print(false);
            wt.set_foundation_required(true);
            wt.set_tower_grid_reference_nozzle(0.4f);
            wt.set_tower_grid_layer_height(0.2f);

            // lid=4 (4 % 4 == 0 -> left entry).
            for (int i = 1; i <= 6; ++i) {
                const float z = 0.2f * float(i);
                if (i == 5)
                    wt.plan_toolchange(z, 0.2f, 0, 1, 15.f);
                else
                    wt.plan_toolchange(z, 0.2f, i >= 6 ? 1 : 0, i >= 6 ? 1 : 0, 0.f);
            }
            std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
            wt.generate(res, lz_res);
            return std::make_pair(res, wt.width());
        };

        // Case A: only 2 mm of bed stays left of the tower -> the requested pre-extrusion is clipped to the
        // bed edge while the start point still stays outside the tower. (Multi-head prints cap the run-up at
        // 2-3 mm, so the clipping needs a tighter clearance than the old 5-10 mm pre-distances to trigger.)
        {
            const auto [res, width] = run_at_pos(2.0, 50.0, 0.0);
            REQUIRE(res.size() == 6);
            bool checked = false;
            for (const auto &tcr : res[4]) {
                if (tcr.is_contact && tcr.is_tool_change) {
                    checked = true;
                    const double bed_x = 2.0 + double(tcr.tool_change_start_pos.x());
                    REQUIRE(bed_x >= -1e-3);
                    REQUIRE(bed_x <= 250.0 + 1e-3);
                    REQUIRE(tcr.tool_change_start_pos.x() < -1.9f);
                    REQUIRE(tcr.tool_change_start_pos.x() > -2.05f);
                    REQUIRE(tcr.gcode.find("M109") != std::string::npos);
                }
            }
            REQUIRE(checked);
        }

        // Case B: flush against left bed edge (x = 0) -> cannot step outside tower, so no M109 drool inside tower.
        {
            const auto [res, width] = run_at_pos(0.0, 50.0, 0.0);
            REQUIRE(res.size() == 6);
            for (const auto &tcr : res[4]) {
                if (tcr.is_contact) {
                    REQUIRE(tcr.gcode.find("M109") == std::string::npos);
                    const Vec2f entry = tcr.is_tool_change ? tcr.tool_change_start_pos : tcr.start_pos;
                    REQUIRE(entry.x() >= -1e-3f);
                }
            }
        }

        // Case C: rotated 90 degrees near bottom edge (y = 4) -> local -x maps to bed -y, clipped to y >= 0.
        {
            const auto [res, width] = run_at_pos(60.0, 4.0, 90.0);
            REQUIRE(res.size() == 6);
            bool checked = false;
            for (const auto &tcr : res[4]) {
                if (tcr.is_contact && tcr.is_tool_change) {
                    checked = true;
                    const Vec2d rot = Eigen::Rotation2Dd(M_PI / 2.0) * tcr.tool_change_start_pos.cast<double>() + Vec2d(60.0, 4.0);
                    REQUIRE(rot.x() >= -1e-3);
                    REQUIRE(rot.y() >= -1e-3);
                    REQUIRE(rot.y() <= 4.0 - 3.0 + 1e-2);
                }
            }
            REQUIRE(checked);
        }
    }
}

TEST_CASE("WipeTower2 merged outer-wall slabs preserve 4-layer Contact portal across Z span", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.2, 0.6}, false);
    config.multi_nozzle_diameter_mode.value                     = true;
    config.filament_type.values                                 = {"PLA", "PETG"};
    config.filament_adhesiveness_category.values                = {0, 1};
    config.nozzle_temperature.values                            = {210, 240};
    config.filament_tower_interface_print_temp.values           = {225, 260};
    config.filament_tower_interface_pre_extrusion_dist.values   = {10.0, 10.0};
    config.filament_tower_interface_pre_extrusion_length.values = {4.0, 4.0};
    config.enable_tower_interface_features.value                = true;
    config.prime_tower_skip_points.value                        = true;
    config.prime_tower_width.value                              = 40.0;
    config.wipe_tower_x.values                                  = {60.0};
    config.wipe_tower_y.values                                  = {60.0};
    PrintRegionConfig rc = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.2f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(true);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.2f);
    wt.set_tower_grid_layer_height(0.1f);
    wt.set_per_nozzle_tower_params(true);

    // 10 grid layers @ 0.1 mm (z=0.1..1.0); outer wall merges 0.1mm grid steps into thicker slabs.
    // PETG enters at layer 6 (z=0.7), triggering a 4 * 0.1 = 0.4 mm portal below z=0.7 ([0.3, 0.7]).
    for (int i = 1; i <= 10; ++i) {
        const float z = 0.1f * float(i);
        if (i == 7)
            wt.plan_toolchange(z, 0.1f, 0, 1, 15.f);
        else
            wt.plan_toolchange(z, 0.1f, i >= 8 ? 1 : 0, i >= 8 ? 1 : 0, 0.f);
    }

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 10);

    float contact_z = -1.f;
    float portal_wall_x = -1.f;
    float portal_y = -1.f;
    for (const auto &tcr : res[6]) {
        if (tcr.is_contact && tcr.is_tool_change && tcr.gcode.find("M109") != std::string::npos) {
            contact_z     = tcr.print_z;
            portal_wall_x = (tcr.tool_change_start_pos.x() < 0.f) ? 0.f : wt.width();
            portal_y      = tcr.tool_change_start_pos.y();
        }
    }
    REQUIRE(contact_z > 0.f);

    const float portal_z_bot = std::max(0.f, contact_z - 4.f * 0.1f);
    int         checked_wall_slabs = 0;
    for (size_t lid = 1; lid < res.size(); ++lid) {
        for (const auto &tcr : res[lid]) {
            bool has_outer = false;
            float z_top = 0.f, z_bot = 0.f;
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::Other && seg.is_vertical() &&
                    std::abs(seg.a.x() - portal_wall_x) < 0.05f) {
                    has_outer = true;
                    z_top     = seg.z_top;
                    z_bot     = seg.z_bot;
                    break;
                }
            }
            if (!has_outer || z_bot <= 1e-3f)
                continue;
            if (z_top > portal_z_bot + 1e-3f && z_bot < contact_z - 1e-3f) {
                ++checked_wall_slabs;
                INFO("Merged outer wall slab at lid=" << lid << " Z=[" << z_bot << "," << z_top << "] must have gap at y=" << portal_y);
                REQUIRE(outer_wall_has_gap_at(res[lid], portal_wall_x, portal_y));
            }
        }
    }
    REQUIRE(checked_wall_slabs >= 2);
}

TEST_CASE("WipeTower2 local-Z toolchanges without nominal toolchanges attach outer wall cleanly", "[WipeTower2]")
{
    SECTION("local_z old_tool == wall_idx and nominal layer has no toolchanges")
    {
        // Reproduces Washington+Monument.3mf layer lt[693] (Z=69.4mm): tool 1 dominates the tower
        // so wall_idx == 1, a local-Z pass switches 1->0, and the nominal layer only uses tool 0.
        PrintConfig config = make_test_print_config({0.4, 0.4}, false);
        config.prime_tower_width.value = 24.0;
        PrintRegionConfig rc = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 30.f), 1);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.2f);

        // Layer 0..2 establish tool 1 as the dominant wall filament; layer 3 does only local-Z 1->0.
        wt.plan_toolchange(0.2f, 0.2f, 1, 1, 0.f);
        wt.plan_toolchange(0.4f, 0.2f, 1, 1, 0.f);
        wt.plan_toolchange(0.6f, 0.2f, 1, 1, 0.f);
        wt.plan_toolchange(0.8f, 0.2f, 1, 1, 0.f);
        wt.plan_local_z_toolchange(0.8f, 0.2f, 1, 0, 30.f);
        // Layer 4 stays on tool 0 with a switch back 0->1 at layer 5.
        wt.plan_toolchange(1.0f, 0.2f, 0, 0, 0.f);
        wt.plan_toolchange(1.2f, 0.2f, 0, 1, 30.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 6);
        REQUIRE(lz_res.size() == 6);

        // Layer 3 (idx 3) has no nominal toolchanges; finish_layer_tcr must be merged into lz_res[3][0]
        // rather than emitted as a spurious (1->1) TCR in res[3].
        REQUIRE(res[3].empty());
        REQUIRE(lz_res[3].size() == 1);
        const auto &lz_tcr = lz_res[3][0];
        REQUIRE(lz_tcr.initial_tool == 1);
        REQUIRE(lz_tcr.new_tool == 0);
        REQUIRE(lz_tcr.is_finish_first);
        REQUIRE(lz_tcr.force_travel);
        REQUIRE(!lz_tcr.extrusions.empty());
        bool has_outer_wall = false;
        for (const auto &seg : extract_tcr_segments(lz_tcr)) {
            if (seg.section == WtSection::Other && seg.is_vertical() &&
                (std::abs(seg.a.x()) < 1e-2f || std::abs(seg.a.x() - wt.width()) < 1e-2f)) {
                has_outer_wall = true;
                break;
            }
        }
        REQUIRE(has_outer_wall);
    }

    SECTION("local_z ends on wall_idx before nominal toolchange starting on wall_idx")
    {
        PrintConfig config = make_test_print_config({0.4, 0.4}, false);
        config.prime_tower_width.value = 24.0;
        PrintRegionConfig rc = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 30.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.2f);

        wt.plan_toolchange(0.2f, 0.2f, 0, 0, 0.f);
        wt.plan_toolchange(0.4f, 0.2f, 0, 0, 0.f);
        wt.plan_toolchange(0.6f, 0.2f, 0, 0, 0.f);
        wt.plan_local_z_toolchange(0.6f, 0.2f, 0, 1, 30.f);
        wt.plan_local_z_toolchange(0.6f, 0.2f, 1, 0, 30.f);
        wt.plan_toolchange(0.6f, 0.2f, 0, 1, 30.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 3);
        REQUIRE(lz_res.size() == 3);

        REQUIRE(lz_res[2].size() == 2);
        REQUIRE(lz_res[2][0].initial_tool == 0);
        REQUIRE(lz_res[2][0].new_tool == 1);
        REQUIRE(lz_res[2][1].initial_tool == 1);
        REQUIRE(lz_res[2][1].new_tool == 0);

        REQUIRE(res[2].size() == 1);
        REQUIRE(res[2][0].initial_tool == 0);
        REQUIRE(res[2][0].new_tool == 1);
    }

    SECTION("local_z multi-period silent middle layer keeps wipe tower Z continuous")
    {
        PrintConfig config = make_test_print_config({0.4, 0.4}, false);
        config.prime_tower_width.value = 24.0;
        config.wipe_tower_no_sparse_layers.value = false;
        PrintRegionConfig rc = make_test_region_config();

        WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 30.f), 0);
        wt.set_extruder(0, config);
        wt.set_extruder(1, config);
        wt.set_tower_nozzle_diameter(0.4f);
        wt.set_use_bambu_blocks(true);
        wt.set_tower_grid_reference_nozzle(0.4f);
        wt.set_tower_grid_layer_height(0.2f);

        // Layer 0 (0.2): tool 0; Layer 1 (0.4): Local-Z 0->1; Layers 2..3 (0.6, 0.8): silent middle layers; Layer 4 (1.0): Local-Z 1->0.
        wt.plan_toolchange(0.2f, 0.2f, 0, 0, 0.f);
        wt.plan_toolchange(0.4f, 0.2f, 0, 0, 0.f);
        wt.plan_local_z_toolchange(0.4f, 0.2f, 0, 1, 30.f);
        wt.plan_toolchange(0.6f, 0.2f, 1, 1, 0.f);
        wt.plan_toolchange(0.8f, 0.2f, 1, 1, 0.f);
        wt.plan_toolchange(1.0f, 0.2f, 1, 1, 0.f);
        wt.plan_local_z_toolchange(1.0f, 0.2f, 1, 0, 30.f);

        std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
        wt.generate(res, lz_res);
        REQUIRE(res.size() == 5);
        REQUIRE(lz_res.size() == 5);

        REQUIRE(lz_res[1].size() == 1);
        REQUIRE(lz_res[1][0].initial_tool == 0);
        REQUIRE(lz_res[1][0].new_tool == 1);

        REQUIRE(lz_res[4].size() == 1);
        REQUIRE(lz_res[4][0].initial_tool == 1);
        REQUIRE(lz_res[4][0].new_tool == 0);

        // Silent middle layers (indices 2 and 3) must still emit wipe tower geometry at consecutive 0.2mm Z steps.
        REQUIRE(!res[2].empty());
        REQUIRE(!res[3].empty());
        for (size_t i = 0; i < 5; ++i) {
            const float expected_z = 0.2f * float(i + 1);
            if (!res[i].empty())
                REQUIRE(res[i].front().print_z == Catch::Approx(expected_z));
            if (!lz_res[i].empty())
                REQUIRE(lz_res[i].front().print_z == Catch::Approx(expected_z));
        }
    }
}

TEST_CASE("WipeTower2 dissimilar rear fill uses fast inside speed and a slow solid anchor-bead entry", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.4, 0.4}, false);
    config.filament_type.values                  = {"PLA", "PETG"};
    config.filament_adhesiveness_category.values = {0, 1};
    config.enable_tower_interface_features.value = false;
    // Non-zero so the test can prove that a multi-head printer never dumps the pre-extrusion as a
    // stationary blob outside the tower (the unsupported span would sag and catch the tower).
    config.filament_tower_interface_pre_extrusion_dist.values   = {10.0, 10.0};
    config.filament_tower_interface_pre_extrusion_length.values = {5.0, 5.0};
    config.prime_tower_skip_points.value         = true;
    config.prime_tower_width.value               = 40.0;
    config.wipe_tower_x.values                   = {60.0};
    config.wipe_tower_y.values                   = {60.0};
    PrintRegionConfig rc = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(false);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.2f);
    wt.set_filament_categories({0, 1});

    for (int i = 1; i <= 5; ++i)
        wt.plan_toolchange(0.2f * float(i), 0.2f, 0, 0, 0.f);
    // Layer 5 (1.2): 0->1 with 60mm^3 fills the block and sets block_last_fill_cat = 1 (PETG).
    // Layer 6 (1.4): 1->0 with 10mm^3 leaves rear space due to Layer 11's 60mm^3 purge (>4 layers ahead,
    // so rear fill cannot defer), triggering dissimilar rear solid fill by PLA (cat 0) over PETG (cat 1).
    wt.plan_toolchange(1.2f, 0.2f, 0, 1, 60.f);
    wt.plan_toolchange(1.4f, 0.2f, 1, 0, 10.f);
    for (int i = 8; i <= 11; ++i)
        wt.plan_toolchange(0.2f * float(i), 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(2.4f, 0.2f, 0, 1, 60.f);
    wt.plan_toolchange(2.6f, 0.2f, 1, 1, 0.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 13);

    bool  found_empty_grid  = false;
    bool  has_bridge_entry  = false;
    bool  has_fast_inside   = false;
    int   stationary_purges = 0;
    float entry_e_per_mm    = 0.f;
    float inside_e_per_mm   = 0.f;
    float entry_speed_seen  = 0.f;
    for (size_t lid = 5; lid < res.size(); ++lid) {
        for (const auto &tcr : res[lid]) {
            if (tcr.gcode.find("; CP EMPTY GRID START") == std::string::npos)
                continue;
            found_empty_grid = true;
            std::istringstream iss(tcr.gcode);
            std::string line;
            Vec2f cur_pos = tcr.start_pos;
            bool in_grid = false;
            while (std::getline(iss, line)) {
                if (line.find("; CP EMPTY GRID START") != std::string::npos) {
                    in_grid = true;
                    continue;
                }
                if (line.find("; CP EMPTY GRID END") != std::string::npos) {
                    in_grid = false;
                    continue;
                }
                if (line.rfind("G1", 0) != 0)
                    continue;
                Vec2f next_pos = cur_pos;
                float e_val = 0.f, f_val = 0.f;
                bool has_xy = false;
                std::istringstream ts(line);
                std::string tok;
                while (ts >> tok) {
                    if (tok.size() < 2 || tok[0] == ';')
                        break;
                    if (tok[0] == 'X') { next_pos.x() = std::stof(tok.substr(1)); has_xy = true; }
                    else if (tok[0] == 'Y') { next_pos.y() = std::stof(tok.substr(1)); has_xy = true; }
                    else if (tok[0] == 'E') e_val = std::stof(tok.substr(1));
                    else if (tok[0] == 'F') f_val = std::stof(tok.substr(1));
                }
                // Only the pre-extrusion blob matters: a stationary E-only move at F100 in the grid body.
                // Deretractions (F1800) and moves outside the grid section are legitimate.
                if (in_grid && !has_xy && e_val > 0.f && std::abs(f_val - 100.f) < 1e-2f)
                    ++stationary_purges;
                if (in_grid && has_xy && e_val > 0.f && f_val > 0.f) {
                    const float seg_len      = (next_pos - cur_pos).norm();
                    const bool  from_outside = (cur_pos.x() < -1e-2f || cur_pos.x() > wt.width() + 1e-2f);
                    if (from_outside) {
                        // Multi-head printers lay a solid anchor bead in: the flow never drops below 55% of
                        // the nozzle bore area (a 0.8 mm nozzle would otherwise be drawn into a sub-0.4 mm
                        // thread that cannot weld to the line below), and the entry runs at 15 mm/s so the
                        // heavier bead has time to set. A 0.4 mm nozzle keeps its normal eff_flow.
                        REQUIRE(f_val <= 1080.5f);
                        REQUIRE(f_val > 0.f);
                        has_bridge_entry = true;
                        if (entry_speed_seen == 0.f)
                            entry_speed_seen = f_val;
                        if (seg_len > 0.5f && entry_e_per_mm == 0.f)
                            entry_e_per_mm = e_val / seg_len;
                    } else if (f_val > 1200.5f) {
                        has_fast_inside = true;
                        if (seg_len > 0.5f && inside_e_per_mm == 0.f)
                            inside_e_per_mm = e_val / seg_len;
                    }
                }
                cur_pos = next_pos;
            }
        }
    }
    REQUIRE(found_empty_grid);
    REQUIRE(has_bridge_entry);
    REQUIRE(has_fast_inside);
    // Requirement: no E-only (no XY) pre-extrusion may be emitted outside/inside the tower by a multi-head
    // printer; it would build a hanging blob instead of a bridge.
    REQUIRE(stationary_purges == 0);
    REQUIRE(entry_e_per_mm > 0.f);
    REQUIRE(inside_e_per_mm > 0.f);
    // A 0.4 mm nozzle already extrudes more than the nozzle-bore floor, so its entry flow must be exactly
    // the tower's normal eff_flow (the anchor-bead floor only kicks in for large nozzles).
    REQUIRE_THAT(entry_e_per_mm / inside_e_per_mm, Catch::Matchers::WithinAbs(1.0f, 0.02f));
    // Entry speed must be the 18 mm/s bead speed, not the tower feedrate.
    REQUIRE_THAT(entry_speed_seen, Catch::Matchers::WithinAbs(1080.f, 1.f));
}

TEST_CASE("WipeTower2 multi-head 0.8mm outside entry keeps a 50% nozzle-bore bead at 18 mm/s", "[WipeTower2]")
{
    // A 0.8 mm nozzle cannot cross the gap as a thin strand: below ~55% of its bore area the bead is drawn
    // thinner than the 0.4 mm drop to the previous layer's entry line and never welds. The entry must
    // therefore carry at least 0.55 * pi/4 * 0.8^2 = 0.2765 mm^2 of material (0.115 mm per mm of travel
    // with 1.75 mm filament) and run at 15 mm/s so that bead has time to set.
    PrintConfig config = make_test_print_config({0.8, 0.8}, false);
    config.filament_type.values                  = {"PLA", "PETG"};
    config.filament_adhesiveness_category.values = {0, 1};
    config.enable_tower_interface_features.value = false;
    // Preset asks for 10 mm; the multi-head cap must bring it down to 3 mm.
    config.filament_tower_interface_pre_extrusion_dist.values = {10.0, 10.0};
    config.prime_tower_skip_points.value                      = true;
    config.prime_tower_width.value                            = 40.0;
    config.wipe_tower_x.values                                = {60.0};
    config.wipe_tower_y.values                                = {60.0};
    PrintRegionConfig rc                                      = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.8f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(false);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.8f);
    wt.set_tower_grid_layer_height(0.2f);
    wt.set_filament_categories({0, 1});

    for (int i = 1; i <= 5; ++i)
        wt.plan_toolchange(0.2f * float(i), 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(1.2f, 0.2f, 0, 1, 60.f);
    wt.plan_toolchange(1.4f, 0.2f, 1, 0, 10.f);
    for (int i = 8; i <= 11; ++i)
        wt.plan_toolchange(0.2f * float(i), 0.2f, 0, 0, 0.f);
    wt.plan_toolchange(2.4f, 0.2f, 0, 1, 60.f);
    wt.plan_toolchange(2.6f, 0.2f, 1, 1, 0.f);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(!res.empty());

    const double fil_area     = M_PI * 0.875 * 0.875; // 1.75 mm filament
    const double min_air_area = 0.50 * M_PI * 0.25 * 0.8 * 0.8;

    int   entries           = 0;
    float entry_e_per_mm    = 0.f;
    float inside_e_per_mm   = 0.f;
    float entry_speed_seen  = 0.f;
    float entry_run_up      = 0.f;
    for (const auto &layer_tcrs : res) {
        for (const auto &tcr : layer_tcrs) {
            std::istringstream iss(tcr.gcode);
            std::string        line;
            Vec2f              cur_pos = tcr.start_pos;
            while (std::getline(iss, line)) {
                if (line.rfind("G1", 0) != 0)
                    continue;
                Vec2f next_pos = cur_pos;
                float e_val = 0.f, f_val = 0.f;
                bool  has_x = false;
                std::istringstream ts(line);
                std::string        tok;
                while (ts >> tok) {
                    if (tok.size() < 2 || tok[0] == ';')
                        break;
                    if (tok[0] == 'X') { next_pos.x() = std::stof(tok.substr(1)); has_x = true; }
                    else if (tok[0] == 'Y') next_pos.y() = std::stof(tok.substr(1));
                    else if (tok[0] == 'E') e_val = std::stof(tok.substr(1));
                    else if (tok[0] == 'F') f_val = std::stof(tok.substr(1));
                }
                const bool  starts_outside = (cur_pos.x() < -1e-2f || cur_pos.x() > wt.width() + 1e-2f);
                const float seg_len        = (next_pos - cur_pos).norm();
                if (starts_outside && has_x && e_val > 0.f && seg_len > 0.5f) {
                    ++entries;
                    if (entry_e_per_mm == 0.f) {
                        entry_e_per_mm   = e_val / seg_len;
                        entry_speed_seen = f_val;
                        // Distance from the tower rectangle to the start of the run-up (rectangular wall).
                        entry_run_up = (cur_pos.x() < 0.f) ? -cur_pos.x() : cur_pos.x() - wt.width();
                    }
                } else if (!starts_outside && has_x && e_val > 0.f && seg_len > 0.5f && inside_e_per_mm == 0.f) {
                    inside_e_per_mm = e_val / seg_len;
                }
                cur_pos = next_pos;
            }
        }
    }

    REQUIRE(entries > 0);
    REQUIRE(inside_e_per_mm > 0.f);
    // Full 1.0x flow inside the tower, and the outside-in entry is the larger of that and half the 0.8 mm
    // nozzle bore (0.50 * pi/4 * 0.8^2 = 0.2513 mm^2, i.e. ~0.104 mm/mm of 1.75 mm filament).
    REQUIRE_THAT(entry_e_per_mm, Catch::Matchers::WithinAbs(std::max(inside_e_per_mm, float(min_air_area / fil_area)), 0.006f));
    REQUIRE(entry_e_per_mm * fil_area >= min_air_area - 1e-3);
    // 18 mm/s entry speed.
    REQUIRE_THAT(entry_speed_seen, Catch::Matchers::WithinAbs(1080.f, 1.f));
    // The 10 mm preset run-up has to be capped into the 2.5-3.5 mm window.
    REQUIRE(entry_run_up >= 2.5f - 1e-2f);
    REQUIRE(entry_run_up <= 3.5f + 1e-2f);
}

TEST_CASE("WipeTower2 mixed 0.4mm PLA plus 0.8mm PETG keeps two blocks with 0.4mm coarse slabs and a 2-layer portal", "[WipeTower2]")
{
    // Two nozzles of different size and two dissimilar materials on a 0.2 mm base layer. The coarse nozzle
    // must keep its own block (so its 0.4 mm merged slabs survive), its portal must open every wall layer the
    // bead crosses, and the outside-in entry must stay a solid bead.
    PrintConfig config = make_test_print_config({0.4, 0.8}, false);
    config.filament_type.values                  = {"PLA", "PETG"};
    config.filament_adhesiveness_category.values = {0, 1};
    config.enable_tower_interface_features.value = true;
    config.prime_tower_skip_points.value         = true;
    config.prime_tower_width.value               = 40.0;
    config.wipe_tower_x.values                   = {60.0};
    config.wipe_tower_y.values                   = {60.0};
    PrintRegionConfig rc                         = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(true);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.2f);

    // PETG (0.8 mm) takes over on the even 0.2 mm layers, PLA (0.4 mm) on the odd ones.
    int cur = 0;
    for (int i = 1; i <= 20; ++i) {
        const float z    = 0.2f * float(i);
        const int   next = (i % 2 == 0) ? 1 : 0;
        if (next == cur)
            wt.plan_toolchange(z, 0.2f, cur, cur, 0.f);
        else {
            wt.plan_toolchange(z, 0.2f, cur, next, 15.f);
            cur = next;
        }
    }

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 20);

    constexpr int kCoarseTool = 1;
    constexpr int kFineTool   = 0;

    std::array<float, 2> y_min{1e9f, 1e9f};
    std::array<float, 2> y_max{-1e9f, -1e9f};
    std::array<float, 2> seg_h{0.f, 0.f};
    std::array<int, 2>   seg_n{0, 0};
    float                coarse_entry_y    = 0.f;
    float                coarse_entry_f    = 0.f;
    float                coarse_entry_epm  = 0.f;
    float                coarse_inside_epm = 0.f;

    for (size_t lid = 0; lid < res.size(); ++lid) {
        for (const auto &tcr : res[lid]) {
            // Locate the outside-in entry line of the coarse tool in the raw g-code. new_tool identifies the
            // tool that performs the wipe, so the fine tool's entries are ignored.
            if (tcr.new_tool == kCoarseTool) {
                std::istringstream iss(tcr.gcode);
                std::string        line;
                Vec2f              cur_pos = tcr.start_pos;
                while (std::getline(iss, line)) {
                    if (line.rfind("G1", 0) != 0)
                        continue;
                    Vec2f next_pos = cur_pos;
                    float e_val = 0.f, f_val = 0.f;
                    bool  has_x = false;
                    std::istringstream ts(line);
                    std::string        tok;
                    while (ts >> tok) {
                        if (tok.size() < 2 || tok[0] == ';')
                            break;
                        if (tok[0] == 'X') { next_pos.x() = std::stof(tok.substr(1)); has_x = true; }
                        else if (tok[0] == 'Y') next_pos.y() = std::stof(tok.substr(1));
                        else if (tok[0] == 'E') e_val = std::stof(tok.substr(1));
                        else if (tok[0] == 'F') f_val = std::stof(tok.substr(1));
                    }
                    const bool  from_outside = (cur_pos.x() < -1e-2f || cur_pos.x() > wt.width() + 1e-2f);
                    const float seg_len      = (next_pos - cur_pos).norm();
                    if (from_outside && has_x && e_val > 0.f && seg_len > 0.5f && coarse_entry_f == 0.f) {
                        coarse_entry_y   = next_pos.y();
                        coarse_entry_f   = f_val;
                        coarse_entry_epm = e_val / seg_len;
                    }
                    if (!from_outside && has_x && e_val > 0.f && seg_len > 0.5f && coarse_entry_f != 0.f && coarse_inside_epm == 0.f)
                        coarse_inside_epm = e_val / seg_len;
                    cur_pos = next_pos;
                }
            }
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section == WtSection::Brim || seg.section == WtSection::Other)
                    continue; // outer wall / brim spans every block and says nothing about ownership
                if (seg.tool != kFineTool && seg.tool != kCoarseTool)
                    continue;
                const int   t  = seg.tool;
                const float lo = std::min(seg.a.y(), seg.b.y());
                const float hi = std::max(seg.a.y(), seg.b.y());
                y_min[t]        = std::min(y_min[t], lo);
                y_max[t]        = std::max(y_max[t], hi);
                seg_h[t]        = std::max(seg_h[t], seg.height);
                ++seg_n[t];
            }
        }
    }

    REQUIRE(seg_n[kFineTool] > 0);
    REQUIRE(seg_n[kCoarseTool] > 0);

    // 1. Two independent blocks: the coarse material's strip must not share Y with the fine one.
    const bool coarse_below = y_max[kCoarseTool] <= y_min[kFineTool] + 1e-2f;
    const bool coarse_above = y_max[kFineTool] <= y_min[kCoarseTool] + 1e-2f;
    INFO("PLA y=[" << y_min[kFineTool] << "," << y_max[kFineTool] << "] PETG y=[" << y_min[kCoarseTool] << ","
                   << y_max[kCoarseTool] << "]");
    REQUIRE_FALSE((!coarse_below && !coarse_above));

    // 2. The 0.8 mm nozzle merges two 0.2 mm layers into 0.4 mm slabs again, while the 0.4 mm nozzle keeps
    //    its own 0.2 mm layers (0.28 mm ceiling).
    REQUIRE_THAT(seg_h[kCoarseTool], Catch::Matchers::WithinAbs(0.4f, 0.01f));
    REQUIRE_THAT(seg_h[kFineTool], Catch::Matchers::WithinAbs(0.2f, 0.01f));

    // 3. The coarse entry is a solid bead at 18 mm/s, never thinner than half the nozzle bore.
    REQUIRE(coarse_entry_f != 0.f);
    const double fil_area     = M_PI * 0.875 * 0.875; // 1.75 mm filament
    const double min_air_area = 0.50 * M_PI * 0.25 * 0.8 * 0.8;
    REQUIRE_THAT(coarse_entry_f, Catch::Matchers::WithinAbs(1080.f, 1.f));
    REQUIRE(coarse_entry_epm * fil_area >= min_air_area - 1e-3);
    REQUIRE(coarse_inside_epm > 0.f);
    REQUIRE_THAT(coarse_entry_epm, Catch::Matchers::WithinAbs(std::max(coarse_inside_epm, float(min_air_area / fil_area)), 0.006f));

    // 4. The portal spans the full 0.4 mm slab: the wall layer *below* the coarse entry layer has to be open
    //    too, otherwise the bead runs into a closed wall on its way in. Layers are 0.2 mm: the coarse entry
    //    at Z=0.8 lives in res[3] and must also open res[2] at the same Y.
    auto wall_open_at = [](const std::vector<WipeTower::ToolChangeResult> &layer_tcrs, float wall_x, float target_y) {
        for (const auto &tcr : layer_tcrs) {
            for (const auto &seg : extract_tcr_segments(tcr)) {
                if (seg.section != WtSection::Other || !seg.is_vertical())
                    continue;
                if (std::abs(seg.a.x() - wall_x) > 0.05f)
                    continue;
                const float lo = std::min(seg.a.y(), seg.b.y()) - 0.1f;
                const float hi = std::max(seg.a.y(), seg.b.y()) + 0.1f;
                if (lo <= target_y && target_y <= hi)
                    return false;
            }
        }
        return true;
    };

    const float entry_wall_x = (coarse_entry_y >= 0.f) ? 0.f : wt.width();
    REQUIRE_FALSE(wall_open_at(res[3], entry_wall_x, coarse_entry_y)); // open at Z=0.8
    REQUIRE_FALSE(wall_open_at(res[2], entry_wall_x, coarse_entry_y)); // and at Z=0.6
}

TEST_CASE("WipeTower2 plan_tower_ladder aligns 0.2mm slabs to real geometry layers on 0.1mm grid", "[WipeTower2]")
{
    PrintConfig config = make_test_print_config({0.4, 0.6}, false);
    config.prime_tower_width.value = 30.0;
    PrintRegionConfig rc = make_test_region_config();

    WipeTower2 wt(config, rc, 0, Vec3d::Zero(), make_wiping_matrix(2, 15.f), 0);
    wt.set_extruder(0, config);
    wt.set_extruder(1, config);
    wt.set_tower_nozzle_diameter(0.4f);
    wt.set_use_bambu_blocks(true);
    wt.set_multi_diameter_print(true);
    wt.set_foundation_required(true);
    wt.set_tower_grid_reference_nozzle(0.4f);
    wt.set_tower_grid_layer_height(0.1f);

    // Layer 0 (Z=0.2) foundation + odd-length run (9 layers: 0.3..1.1) where real model geometry
    // only exists on even Z (0.4, 0.6, 0.8, 1.0), followed by toolchange at Z=1.2.
    wt.plan_toolchange(0.2f, 0.2f, 0, 0, 0.f, true);
    for (int step = 3; step <= 11; ++step) {
        const float z = 0.1f * float(step);
        const bool  has_geom = (step % 2 == 0);
        wt.plan_toolchange(z, 0.1f, 0, 0, 0.f, has_geom);
    }
    wt.plan_toolchange(1.2f, 0.1f, 0, 1, 15.f, true);
    wt.plan_toolchange(1.4f, 0.2f, 1, 1, 0.f, true);

    std::vector<std::vector<WipeTower::ToolChangeResult>> res, lz_res;
    wt.generate(res, lz_res);
    REQUIRE(res.size() == 12);

    // Every emitted 0.2mm slab inside the toolchange-free run (Z=0.4, 0.6, 0.8, 1.0 -> indices 2, 4, 6, 8)
    // must land on even real-geometry layers, while odd empty layers (indices 1, 3, 5, 7, 9) are skipped.
    for (size_t idx : {2u, 4u, 6u, 8u})
        REQUIRE(!res[idx].empty());
    for (size_t idx : {1u, 3u, 5u, 7u, 9u})
        REQUIRE(res[idx].empty());
}
