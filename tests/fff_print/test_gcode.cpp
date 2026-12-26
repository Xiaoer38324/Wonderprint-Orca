#include <catch2/catch_all.hpp>

#include <cctype>
#include <memory>
#include <sstream>
#include <string>

#include "libslic3r/GCode.hpp"
#include "libslic3r/GCode/CoolingBuffer.hpp"
#include "libslic3r/GCode/GCodeProcessor.hpp"
#include "libslic3r/Model.hpp"
#include "libslic3r/Print.hpp"
#include "libslic3r/PrintConfig.hpp"
#include "libslic3r/TriangleSelector.hpp"
#include "test_data.hpp"

#include <boost/filesystem.hpp>
#include <fstream>

using namespace Slic3r;

static std::string make_test_layer_gcode(unsigned int extruder_id, double feedrate_mm_min, double move_len_mm,
                                         bool with_toolchange, bool with_wipe_tower)
{
	std::string gcode;
	if (with_toolchange) {
		gcode += "T" + std::to_string(extruder_id) + "\n";
	}
	if (with_wipe_tower) {
		gcode += "; WIPE_TOWER_START\n";
		gcode += "G1 X10 Y10 E1 F3000\n";
		gcode += "G1 X110 Y10 E5 F600\n";
		gcode += "G1 X110 Y20 E5 F600\n";
		gcode += "; WIPE_TOWER_END\n";
	}
	gcode += ";TYPE:Inner wall\n";
	gcode += "G1 X0 Y0 F9000\n";
	gcode += "G1 X" + std::to_string(int(move_len_mm)) + " Y0 E2 F" + std::to_string(int(feedrate_mm_min)) + " ;_EXTRUDE_SET_SPEED\n";
	gcode += ";_EXTRUDE_END\n";
	return gcode;
}

SCENARIO("CoolingBuffer accounts for wipe tower, toolchange time, and multi-extruder cooling intervals", "[CoolingBuffer][GCode]")
{
	GIVEN("a 2-extruder GCode generator with slow_down_layer_time = 12s and machine_tool_change_time = 10s") {
		Slic3r::GCode gcodegen;
		PrintConfig cfg;
		cfg.nozzle_diameter.values              = {0.4, 0.6};
		cfg.slow_down_for_layer_cooling.values  = {true, true};
		cfg.slow_down_layer_time.values         = {12.0, 12.0};
		cfg.slow_down_min_speed.values          = {10.0, 10.0};
		cfg.fan_min_speed.values                = {0, 0};
		cfg.fan_max_speed.values                = {100, 100};
		cfg.close_fan_the_first_x_layers.values = {0, 0};
		cfg.machine_tool_change_time.value      = 10.0;
		gcodegen.apply_print_config(cfg);
		gcodegen.writer().set_extruders({0, 1});

		CoolingBuffer cb(gcodegen);
		cb.set_current_extruder(0);

		WHEN("layer has a wipe tower + toolchange taking > 12s before a fast short model extrusion") {
			std::string layer1 = make_test_layer_gcode(1, 6000.0, 50.0, true, true);
			std::string out = cb.process_layer(std::move(layer1), 5, true);
			THEN("the model extrusion keeps F6000 instead of dropping to F600") {
				REQUIRE(out.find("F6000") != std::string::npos);
			}
		}

		WHEN("extruder 0 prints a short layer after extruder 1 printed long layers in between") {
			std::string layer5 = make_test_layer_gcode(0, 6000.0, 50.0, false, false);
			cb.process_layer(std::move(layer5), 5, true);

			std::string layer6 = make_test_layer_gcode(1, 300.0, 100.0, true, false); // 20s on extruder 1
			cb.process_layer(std::move(layer6), 6, true);

			std::string layer7 = make_test_layer_gcode(0, 6000.0, 50.0, true, false);
			std::string out7 = cb.process_layer(std::move(layer7), 7, true);
			THEN("extruder 0 does not falsely clamp to F600") {
				REQUIRE(out7.find("F6000") != std::string::npos);
			}
		}
	}

	GIVEN("a single-extruder GCode generator printing consecutive small layers") {
		Slic3r::GCode gcodegen;
		PrintConfig cfg;
		cfg.nozzle_diameter.values              = {0.4};
		cfg.slow_down_for_layer_cooling.values  = {true};
		cfg.slow_down_layer_time.values         = {12.0};
		cfg.slow_down_min_speed.values          = {10.0};
		cfg.close_fan_the_first_x_layers.values = {0};
		gcodegen.apply_print_config(cfg);
		gcodegen.writer().set_extruders({0});

		CoolingBuffer cb(gcodegen);
		cb.set_current_extruder(0);

		WHEN("layer has a 0.5s extrusion with no wipe tower or toolchange") {
			std::string layer5 = make_test_layer_gcode(0, 6000.0, 50.0, false, false);
			std::string out = cb.process_layer(std::move(layer5), 5, true);
			THEN("single-extruder cooling slowdown still lowers feedrate to slow_down_min_speed (F600)") {
				REQUIRE(out.find("F600 ") != std::string::npos);
			}
		}
	}
}

SCENARIO("Origin manipulation", "[GCode]") {
	Slic3r::GCode gcodegen;
	WHEN("set_origin to (10,0)") {
    	gcodegen.set_origin(Vec2d(10,0));
    	REQUIRE(gcodegen.origin() == Vec2d(10, 0));
    }
	WHEN("set_origin to (10,0) and translate by (5, 5)") {
		gcodegen.set_origin(Vec2d(10,0));
		gcodegen.set_origin(gcodegen.origin() + Vec2d(5, 5));
		THEN("origin returns reference to point") {
    		REQUIRE(gcodegen.origin() == Vec2d(15,5));
    	}
    }
}

SCENARIO("Toggling dithering_local_z_infill invalidates wipe tower and re-exports without toolchange mismatch", "[GCode][LocalZ]")
{
    DynamicPrintConfig config;
    config.apply_only(FullPrintConfig::defaults(), FullPrintConfig::defaults().keys());
    for (const auto &kvp : print_config_def.options)
        if (kvp.second.shortcut.empty())
            config.option(kvp.first, true);
    config.set_num_extruders(2);
    config.set_num_filaments(2);
    config.set_deserialize_strict({
        { "printer_technology",               "FFF" },
        { "gcode_flavor",                     "klipper" },
        { "printer_variant",                  "0.4" },
        { "machine_start_gcode",              "" },
        { "machine_end_gcode",                "" },
        { "before_layer_change_gcode",        "" },
        { "layer_change_gcode",               "" },
        { "multi_nozzle_diameter_mode",       false },
        { "initial_layer_print_height",       0.2 },
        { "layer_height",                     0.2 },
        { "line_width",                       "0.42" },
        { "outer_wall_line_width",            "0.42" },
        { "inner_wall_line_width",            "0.45" },
        { "enable_prime_tower",               true },
        { "wipe_tower_type",                  "type2" },
        { "single_extruder_multi_material",   false },
        { "use_relative_e_distances",         true },
        { "brim_width",                       0.0 },
        { "skirt_loops",                      0 },
        { "prime_tower_brim_width",           0.0 },
        { "prime_tower_width",                20.0 },
        { "dithering_local_z_mode",           true },
        { "dithering_local_z_infill",         false },
        { "sparse_infill_density",            "20%" },
        { "mixed_filament_safe_local_layer_height", 0.1 },
        { "mixed_filament_definitions",       "1,2,1,1,50,0,m0,z2,u1,r1/0.8/0.2" }
    });
    config.option<ConfigOptionPoints>("printable_area", true)->values                    = {{0., 0.}, {250., 0.}, {250., 250.}, {0., 250.}};
    config.option<ConfigOptionFloats>("wipe_tower_x", true)->values                      = {30.0};
    config.option<ConfigOptionFloats>("wipe_tower_y", true)->values                      = {30.0};
    config.option<ConfigOptionFloats>("nozzle_diameter", true)->values                   = {0.4, 0.4};
    config.option<ConfigOptionFloats>("min_layer_height", true)->values                  = {0.08, 0.08};
    config.option<ConfigOptionFloats>("max_layer_height", true)->values                  = {0.28, 0.28};
    config.option<ConfigOptionFloats>("retraction_length", true)->values                 = {0.8, 0.8};
    config.option<ConfigOptionBools>("retract_when_changing_layer", true)->values        = {true, true};
    config.option<ConfigOptionFloats>("z_hop", true)->values                             = {0.4, 0.4};
    config.option<ConfigOptionFloats>("filament_diameter", true)->values                 = {1.75, 1.75};
    config.option<ConfigOptionFloats>("filament_density", true)->values                  = {1.26, 1.26};
    config.option<ConfigOptionStrings>("filament_colour", true)->values                  = {"#FFFFFF", "#FF0000"};
    config.option<ConfigOptionStrings>("filament_type", true)->values                    = {"PLA", "PLA"};
    config.option<ConfigOptionBools>("filament_soluble", true)->values                   = {false, false};
    config.option<ConfigOptionFloats>("filament_max_volumetric_speed", true)->values     = {15.0, 15.0};
    config.option<ConfigOptionFloats>("filament_minimal_purge_on_wipe_tower", true)->values = {15.0, 15.0};
    config.option<ConfigOptionInts>("nozzle_temperature", true)->values                  = {210, 210};
    config.option<ConfigOptionInts>("nozzle_temperature_initial_layer", true)->values    = {210, 210};
    config.option<ConfigOptionInts>("nozzle_temperature_range_high", true)->values       = {240, 240};
    config.option<ConfigOptionInts>("filament_adhesiveness_category", true)->values      = {0, 0};
    config.option<ConfigOptionFloats>("pressure_advance", true)->values                  = {0.034, 0.034};
    config.option<ConfigOptionBools>("enable_pressure_advance", true)->values            = {true, true};
    config.option<ConfigOptionInts>("filament_self_index", true)->values                 = {1, 2};
    config.option<ConfigOptionStrings>("filament_extruder_variant", true)->values        = {"Direct Drive Standard", "Direct Drive Standard"};
    config.option<ConfigOptionFloats>("flush_volumes_matrix", true)->values              = {0., 140., 140., 0.};
    config.option<ConfigOptionFloats>("flush_volumes_vector", true)->values              = {140., 140., 140., 140.};
    config.option<ConfigOptionInts>("filament_map", true)->values                        = {1, 2};
    config.set_deserialize_strict({
        { "z_hop_types",        "Spiral Lift,Auto Lift" },
        { "extruder_type",      "Direct Drive,Direct Drive" },
        { "nozzle_volume_type", "Standard,Standard" }
    });

    Slic3r::Model model;
    TriangleMesh mesh = Slic3r::make_cube(20.0, 20.0, 6.0);
    ModelObject *obj  = model.add_object();
    obj->name         = "local_z_toggle_cube.stl";
    obj->add_volume(std::move(mesh));
    ModelInstance *inst = obj->add_instance();
    inst->set_offset(Vec3d(100.0, 100.0, 0.0));
    obj->config.set("extruder", 3);
    obj->ensure_on_bed();

    Slic3r::Print print;
    print.is_BBL_printer() = false;
    print.set_status_silent();

    auto run_export = [&print](const char *stage) -> std::string {
        INFO("stage=" << stage << " phase=validate");
        StringObjectException warning;
        const StringObjectException status = print.validate(&warning);
        INFO("validate_status=" << status.string << " warning=" << warning.string);
        REQUIRE(status.string.empty());
        INFO("stage=" << stage << " phase=process");
        print.process();
        INFO("stage=" << stage << " phase=export_gcode");
        const boost::filesystem::path temp_path =
            boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("test_lz_infill_toggle_%%%%-%%%%.gcode");
        GCodeProcessorResult gcode_result;
        const std::string exported_path = print.export_gcode(temp_path.string(), &gcode_result, nullptr);
        std::ifstream t(exported_path);
        std::string out((std::istreambuf_iterator<char>(t)), std::istreambuf_iterator<char>());
        t.close();
        boost::system::error_code ec;
        boost::filesystem::remove(exported_path, ec);
        return out;
    };

    auto verify_cycle = [&](const char *mode_label) {
        // 1) Fresh slice starting with dithering_local_z_infill = true
        {
            DynamicPrintConfig fresh_cfg = config;
            fresh_cfg.set_deserialize_strict({ { "dithering_local_z_infill", true } });
            Slic3r::Print fresh_print;
            fresh_print.is_BBL_printer() = false;
            fresh_print.set_status_silent();
            fresh_print.apply(model, fresh_cfg);

            INFO("mode=" << mode_label << " phase=fresh_true_validate");
            StringObjectException warning;
            const StringObjectException status = fresh_print.validate(&warning);
            INFO("validate_status=" << status.string << " warning=" << warning.string);
            REQUIRE(status.string.empty());
            INFO("mode=" << mode_label << " phase=fresh_true_process");
            REQUIRE_NOTHROW(fresh_print.process());
            const boost::filesystem::path temp_path =
                boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("test_lz_infill_fresh_%%%%-%%%%.gcode");
            GCodeProcessorResult gcode_result;
            std::string exported_path;
            INFO("mode=" << mode_label << " phase=fresh_true_export");
            REQUIRE_NOTHROW(exported_path = fresh_print.export_gcode(temp_path.string(), &gcode_result, nullptr));
            std::ifstream t(exported_path);
            std::string gcode_fresh((std::istreambuf_iterator<char>(t)), std::istreambuf_iterator<char>());
            t.close();
            boost::system::error_code ec;
            boost::filesystem::remove(exported_path, ec);
            REQUIRE(gcode_fresh.find("; local-z pass") != std::string::npos);
            REQUIRE(fresh_print.is_step_done(psWipeTower));
        }

        // 2) Reuse Print instance and toggle false -> true -> false
        INFO("mode=" << mode_label << " step=apply(initial infill=false)");
        print.apply(model, config);
        std::string gcode_false;
        REQUIRE_NOTHROW(gcode_false = run_export("initial_false"));
        REQUIRE(gcode_false.find("; local-z pass") != std::string::npos);
        REQUIRE(print.is_step_done(psWipeTower));

        // Toggle dithering_local_z_infill false -> true on the same Print instance:
        // must invalidate psWipeTower so WipeTowerIntegration matches the infill-split G-code passes.
        INFO("mode=" << mode_label << " step=apply(toggle infill=true)");
        config.set_deserialize_strict({ { "dithering_local_z_infill", true } });
        print.apply(model, config);
        REQUIRE_FALSE(print.is_step_done(psWipeTower));

        std::string gcode_true;
        REQUIRE_NOTHROW(gcode_true = run_export("toggled_true"));
        REQUIRE(gcode_true.find("; local-z pass") != std::string::npos);
        REQUIRE(print.is_step_done(psWipeTower));

        // Toggle dithering_local_z_infill true -> false back again cleanly.
        INFO("mode=" << mode_label << " step=apply(toggle infill=false)");
        config.set_deserialize_strict({ { "dithering_local_z_infill", false } });
        print.apply(model, config);
        REQUIRE_FALSE(print.is_step_done(psWipeTower));

        std::string gcode_back;
        REQUIRE_NOTHROW(gcode_back = run_export("toggled_false_back"));
        REQUIRE(gcode_back.find("; local-z pass") != std::string::npos);
    };

    auto count_trailing_toolchanges = [](const std::string &gcode, size_t &out_layers_with_passes, size_t &out_total_toolchanges) {
        out_layers_with_passes = 0;
        out_total_toolchanges  = 0;
        size_t trailing_tc     = 0;
        const std::string layer_tag = ";" + GCodeProcessor::reserved_tag(GCodeProcessor::ETags::Layer_Change);
        bool after_lz_end = false;
        std::istringstream iss(gcode);
        std::string line;
        while (std::getline(iss, line)) {
            if (!line.empty() && line.back() == '\r')
                line.pop_back();
            const bool is_tc = (line.size() >= 2 && line[0] == 'T' && std::isdigit(static_cast<unsigned char>(line[1])) &&
                                (line.size() == 2 || line[2] == ' ' || line[2] == ';'));
            if (is_tc) {
                ++out_total_toolchanges;
                if (after_lz_end)
                    ++trailing_tc;
            }
            if (line.rfind(layer_tag, 0) == 0) {
                after_lz_end = false;
            } else if (line == "; local-z sublayer passes end") {
                ++out_layers_with_passes;
                after_lz_end = true;
            }
        }
        return trailing_tc;
    };

    SECTION("Multi-extruder type2 prime tower")
    {
        verify_cycle("multi_extruder_type2");
    }

    SECTION("Single-extruder multi-material (SEMM/AMS) prime tower")
    {
        config.set_deserialize_strict({ { "single_extruder_multi_material", true } });
        verify_cycle("semm_type2");
    }

    SECTION("Local-Z nominal infill follows upper pass extruder when dithering_local_z_infill is false")
    {
        auto slice_and_check = [&](const char *tag, bool infill_split, size_t &out_layers_with_passes, size_t &out_total_tc) {
            config.set_deserialize_strict({ { "dithering_local_z_infill", infill_split } });
            Slic3r::Print p;
            p.is_BBL_printer() = false;
            p.set_status_silent();
            p.apply(model, config);
            StringObjectException warning;
            const StringObjectException status = p.validate(&warning);
            INFO(tag << " validate=" << status.string);
            REQUIRE(status.string.empty());
            p.process();
            const boost::filesystem::path temp_path =
                boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("test_lz_infill_order_%%%%-%%%%.gcode");
            GCodeProcessorResult res;
            const std::string exported = p.export_gcode(temp_path.string(), &res, nullptr);
            std::ifstream t(exported);
            std::string gcode((std::istreambuf_iterator<char>(t)), std::istreambuf_iterator<char>());
            t.close();
            boost::system::error_code ec;
            boost::filesystem::remove(exported, ec);
            return count_trailing_toolchanges(gcode, out_layers_with_passes, out_total_tc);
        };

        // 1) Multi-period + silent-layer gradient (80% -> 20%): zero trailing toolchanges after Local-Z passes end.
        {
            size_t lz_layers = 0, tc_false = 0;
            const size_t trailing = slice_and_check("multi_k_infill_false", false, lz_layers, tc_false);
            REQUIRE(lz_layers > 0);
            REQUIRE(trailing == 0);
            REQUIRE(tc_false > 0);
        }

        // 2) Single-layer (k = 1) 60%/40% gradient: zero trailing toolchanges after Local-Z passes end.
        {
            config.set_deserialize_strict({
                { "mixed_filament_safe_local_layer_height", 0.06 },
                { "mixed_filament_definitions",             "1,2,1,1,50,0,m0,z2,u1,r1/0.6/0.4" }
            });
            config.option<ConfigOptionFloats>("min_layer_height", true)->values = {0.06, 0.06};
            size_t lz_layers = 0, tc_k1 = 0;
            const size_t trailing = slice_and_check("k1_infill_false", false, lz_layers, tc_k1);
            REQUIRE(lz_layers > 0);
            REQUIRE(trailing == 0);
        }
    }

    SECTION("Partial painted Local-Z patch exports cleanly with dithering_local_z_infill false and true")
    {
        // Restore 80->20 gradient and set base object to physical F1 (extruder = 1), painting only the X=0 face with virtual F3.
        config.set_deserialize_strict({
            { "mixed_filament_definitions",     "1,2,1,1,50,0,m0,z2,u1,r1/0.8/0.2" },
            { "mmu_segmented_region_max_width", 6.0 }
        });
        obj->config.set("extruder", 1);
        ModelVolume *vol = obj->volumes.front();
        const indexed_triangle_set &its = vol->mesh().its;
        TriangleSelector selector(vol->mesh(), 2.0f);
        int painted_facets = 0;
        for (size_t fi = 0; fi < its.indices.size(); ++fi) {
            const Vec3i32 &tri = its.indices[fi];
            const Vec3f &v0 = its.vertices[tri[0]];
            const Vec3f &v1 = its.vertices[tri[1]];
            const Vec3f &v2 = its.vertices[tri[2]];
            if (v0.x() < 0.1f && v1.x() < 0.1f && v2.x() < 0.1f) {
                const Vec3f center = (v0 + v1 + v2) / 3.f;
                auto cursor = std::make_unique<TriangleSelector::Sphere>(
                    center, Vec3f(-50.f, center.y(), center.z()), 0.01f, Transform3d::Identity(), TriangleSelector::ClippingPlane());
                selector.select_patch(int(fi), std::move(cursor), EnforcerBlockerType(3), Transform3d::Identity(), false);
                ++painted_facets;
            }
        }
        REQUIRE(painted_facets > 0);
        vol->mmu_segmentation_facets.set(selector);
        REQUIRE_FALSE(vol->mmu_segmentation_facets.empty());

        verify_cycle("partial_painted_patch");

        // Switch to k = 1 60%/40% gradient where every split layer ends with upper pass F1 (T0), matching the
        // F1 background: verify nominal infill on the painted patch follows T0 with zero trailing switches.
        config.set_deserialize_strict({
            { "dithering_local_z_infill",               false },
            { "mixed_filament_safe_local_layer_height", 0.06 },
            { "mixed_filament_definitions",             "1,2,1,1,50,0,m0,z2,u1,r1/0.6/0.4" }
        });
        config.option<ConfigOptionFloats>("min_layer_height", true)->values = {0.06, 0.06};
        print.apply(model, config);
        std::string gcode_patch_false;
        REQUIRE_NOTHROW(gcode_patch_false = run_export("partial_patch_k1_false_check"));
        size_t lz_layers = 0, total_tc = 0;
        const size_t trailing = count_trailing_toolchanges(gcode_patch_false, lz_layers, total_tc);
        REQUIRE(lz_layers > 0);
        REQUIRE(trailing == 0);
    }

    SECTION("Dynamic flip threshold X orders thicker bottom and thinner top in exported G-code")
    {
        config.set_deserialize_strict({
            { "dithering_local_z_infill",               false },
            { "mixed_filament_safe_local_layer_height", 0.04 },
            { "mixed_filament_definitions",             "1,2,1,1,50,0,m0,z2,u1,r1/0.75/0.25" }
        });
        config.option<ConfigOptionFloats>("min_layer_height", true)->values = {0.04, 0.04};

        auto slice_flip_layers = [&](int threshold_pct) -> std::vector<std::vector<int>> {
            config.set_deserialize_strict({ { "mixed_filament_local_z_flip_threshold", threshold_pct } });
            Slic3r::Print p;
            p.is_BBL_printer() = false;
            p.set_status_silent();
            p.apply(model, config);
            StringObjectException warning;
            const StringObjectException status = p.validate(&warning);
            INFO("threshold=" << threshold_pct << " validate=" << status.string);
            REQUIRE(status.string.empty());
            p.process();
            const boost::filesystem::path temp_path =
                boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("test_lz_flip_%%%%-%%%%.gcode");
            GCodeProcessorResult res;
            const std::string exported = p.export_gcode(temp_path.string(), &res, nullptr);
            std::ifstream t(exported);
            std::string gcode((std::istreambuf_iterator<char>(t)), std::istreambuf_iterator<char>());
            t.close();
            boost::system::error_code ec;
            boost::filesystem::remove(exported, ec);

            size_t lz_layers = 0, total_tc = 0;
            REQUIRE(count_trailing_toolchanges(gcode, lz_layers, total_tc) == 0);

            std::vector<std::vector<int>> pass_tools_per_layer;
            std::istringstream iss(gcode);
            std::string line;
            int  current_tool   = 0;
            bool in_lz_block    = false;
            bool in_pass        = false;
            std::vector<int> cur_layer_tools;
            while (std::getline(iss, line)) {
                if (!line.empty() && line.back() == '\r')
                    line.pop_back();
                if (line.size() >= 2 && line[0] == 'T' && std::isdigit(static_cast<unsigned char>(line[1])) &&
                    (line.size() == 2 || line[2] == ' ' || line[2] == ';')) {
                    current_tool = line[1] - '0';
                }
                if (line == "; local-z sublayer passes begin") {
                    in_lz_block = true;
                    in_pass     = false;
                    cur_layer_tools.clear();
                } else if (in_lz_block && line.rfind("; local-z pass", 0) == 0) {
                    if (in_pass)
                        cur_layer_tools.push_back(current_tool);
                    in_pass = true;
                } else if (in_lz_block && line == "; local-z sublayer passes end") {
                    if (in_pass)
                        cur_layer_tools.push_back(current_tool);
                    if (!cur_layer_tools.empty())
                        pass_tools_per_layer.push_back(std::move(cur_layer_tools));
                    in_lz_block = false;
                    in_pass     = false;
                }
            }
            return pass_tools_per_layer;
        };

        // X = 0%: feature disabled, all k=1 layers print default T1 (B) bottom then T0 (A) top.
        {
            const auto layers = slice_flip_layers(0);
            REQUIRE(layers.size() >= 20);
            REQUIRE(layers.front() == std::vector<int>{1, 0});
            REQUIRE(layers[layers.size() / 2] == std::vector<int>{1, 0});
            REQUIRE(layers.back() == std::vector<int>{1, 0});
        }

        // X = 50%: full dynamic flip -> A-dominant bottom half prints T0 bottom / T1 top; B-dominant top half prints T1 bottom / T0 top.
        {
            const auto layers = slice_flip_layers(50);
            REQUIRE(layers.size() >= 20);
            REQUIRE(layers.front() == std::vector<int>{0, 1});
            REQUIRE(layers.back() == std::vector<int>{1, 0});
        }

        // X = 30%: bottom tail (~74% > 70%) flips to T0->T1; middle (~50% inside [30%, 70%]) keeps T1->T0; top tail (~26% < 30%) prints T1->T0.
        {
            const auto layers = slice_flip_layers(30);
            REQUIRE(layers.size() >= 20);
            REQUIRE(layers.front() == std::vector<int>{0, 1});
            REQUIRE(layers[layers.size() / 2] == std::vector<int>{1, 0});
            REQUIRE(layers.back() == std::vector<int>{1, 0});
        }
    }
}

SCENARIO("Exported G-code total_layer_count matches actual emitted layers when mixed nozzles merge layers", "[GCode]")
{
    DynamicPrintConfig config;
    config.apply_only(FullPrintConfig::defaults(), FullPrintConfig::defaults().keys());
    for (const auto &kvp : print_config_def.options)
        if (kvp.second.shortcut.empty())
            config.option(kvp.first, true);
    config.set_num_extruders(2);
    config.set_num_filaments(2);
    config.set_deserialize_strict({
        { "printer_technology",             "FFF" },
        { "gcode_flavor",                   "klipper" },
        { "printer_variant",                "0.4" },
        { "file_start_gcode",               "" },
        { "machine_start_gcode",            "SET_PRINT_STATS_INFO TOTAL_LAYER=[total_layer_count]" },
        { "machine_end_gcode",              "" },
        { "before_layer_change_gcode",      "" },
        { "layer_change_gcode",             "; LAYER_PROGRESS {layer_num+1}/[total_layer_count]" },
        { "multi_nozzle_diameter_mode",     true },
        { "initial_layer_print_height",     0.2 },
        { "layer_height",                   0.2 },
        { "enable_prime_tower",             false },
        { "single_extruder_multi_material", false },
        { "use_relative_e_distances",       true },
        { "brim_width",                     0.0 },
        { "skirt_loops",                    0 },
        { "extruder_clearance_radius",      20.0 },
        { "extruder_clearance_height_to_rod", 20.0 }
    });
    config.option<ConfigOptionPoints>("printable_area", true)->values                    = {{0., 0.}, {250., 0.}, {250., 250.}, {0., 250.}};
    config.option<ConfigOptionFloats>("nozzle_diameter", true)->values                   = {0.4, 0.8};
    config.option<ConfigOptionFloats>("min_layer_height", true)->values                  = {0.08, 0.16};
    config.option<ConfigOptionFloats>("max_layer_height", true)->values                  = {0.28, 0.56};
    config.option<ConfigOptionFloats>("retraction_length", true)->values                 = {0.8, 0.8};
    config.option<ConfigOptionBools>("retract_when_changing_layer", true)->values        = {true, true};
    config.option<ConfigOptionFloats>("z_hop", true)->values                             = {0.4, 0.4};
    config.option<ConfigOptionFloats>("filament_diameter", true)->values                 = {1.75, 1.75};
    config.option<ConfigOptionFloats>("filament_density", true)->values                  = {1.26, 1.26};
    config.option<ConfigOptionStrings>("filament_colour", true)->values                  = {"#FFFFFF", "#FF0000"};
    config.option<ConfigOptionStrings>("filament_type", true)->values                    = {"PLA", "PLA"};
    config.option<ConfigOptionBools>("filament_soluble", true)->values                   = {false, false};
    config.option<ConfigOptionFloats>("filament_max_volumetric_speed", true)->values     = {15.0, 15.0};
    config.option<ConfigOptionFloats>("filament_minimal_purge_on_wipe_tower", true)->values = {15.0, 15.0};
    config.option<ConfigOptionInts>("nozzle_temperature", true)->values                  = {210, 210};
    config.option<ConfigOptionInts>("nozzle_temperature_initial_layer", true)->values    = {210, 210};
    config.option<ConfigOptionInts>("nozzle_temperature_range_high", true)->values       = {240, 240};
    config.option<ConfigOptionInts>("filament_adhesiveness_category", true)->values      = {0, 0};
    config.option<ConfigOptionFloats>("pressure_advance", true)->values                  = {0.034, 0.034};
    config.option<ConfigOptionBools>("enable_pressure_advance", true)->values            = {true, true};
    config.option<ConfigOptionInts>("filament_self_index", true)->values                 = {1, 2};
    config.option<ConfigOptionStrings>("filament_extruder_variant", true)->values        = {"Direct Drive Standard", "Direct Drive Standard"};
    config.option<ConfigOptionFloats>("flush_volumes_matrix", true)->values              = {0., 140., 140., 0.};
    config.option<ConfigOptionFloats>("flush_volumes_vector", true)->values              = {140., 140., 140., 140.};
    config.option<ConfigOptionInts>("filament_map", true)->values                        = {1, 2};
    config.set_deserialize_strict({
        { "z_hop_types",        "Spiral Lift,Auto Lift" },
        { "extruder_type",      "Direct Drive,Direct Drive" },
        { "nozzle_volume_type", "Standard,Standard" }
    });

    auto verify_exported_layer_counts = [](const DynamicPrintConfig &cfg, const Model &model, bool expect_merged_layers) {
        Slic3r::Print print;
        print.is_BBL_printer() = false;
        print.set_status_silent();
        print.apply(model, cfg);

        StringObjectException warning;
        const StringObjectException status = print.validate(&warning);
        INFO("validate_status=" << status.string << " warning=" << warning.string);
        REQUIRE(status.string.empty());
        REQUIRE_NOTHROW(print.process());

        bool any_merged_out = false;
        size_t raw_layer_count = 0;
        if (cfg.opt_enum<PrintSequence>("print_sequence") == PrintSequence::ByObject) {
            for (const PrintObject *po : print.objects()) {
                for (const Layer *l : po->layers())
                    any_merged_out |= l->is_adaptive_merged_out();
                std::vector<coordf_t> zs;
                for (const Layer *l : po->layers())
                    zs.push_back(l->print_z);
                for (const SupportLayer *l : po->support_layers())
                    zs.push_back(l->print_z);
                std::sort(zs.begin(), zs.end());
                zs.erase(std::unique(zs.begin(), zs.end(), [](coordf_t a, coordf_t b) { return std::abs(a - b) < EPSILON; }), zs.end());
                raw_layer_count += po->instances().size() * zs.size();
            }
        } else {
            std::vector<coordf_t> zs;
            for (const PrintObject *po : print.objects()) {
                for (const Layer *l : po->layers()) {
                    any_merged_out |= l->is_adaptive_merged_out();
                    zs.push_back(l->print_z);
                }
                for (const SupportLayer *l : po->support_layers())
                    zs.push_back(l->print_z);
            }
            std::sort(zs.begin(), zs.end());
            zs.erase(std::unique(zs.begin(), zs.end(), [](coordf_t a, coordf_t b) { return std::abs(a - b) < EPSILON; }), zs.end());
            raw_layer_count = zs.size();
        }
        if (expect_merged_layers)
            REQUIRE(any_merged_out);

        const boost::filesystem::path temp_path =
            boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("test_mixed_layer_count_%%%%-%%%%.gcode");
        GCodeProcessorResult gcode_result;
        const std::string exported_path = print.export_gcode(temp_path.string(), &gcode_result, nullptr);
        std::ifstream t(exported_path);
        std::string gcode((std::istreambuf_iterator<char>(t)), std::istreambuf_iterator<char>());
        t.close();
        boost::system::error_code ec;
        boost::filesystem::remove(exported_path, ec);

        size_t actual_layer_changes = 0;
        int header_total_layers     = -1;
        int start_total_layers      = -1;
        int footer_total_layers     = -1;
        std::vector<std::pair<int, int>> layer_progress;

        std::istringstream iss(gcode);
        std::string line;
        while (std::getline(iss, line)) {
            if (!line.empty() && line.back() == '\r')
                line.pop_back();
            if (line == ";LAYER_CHANGE") {
                ++actual_layer_changes;
            } else if (line.rfind("; total layer number: ", 0) == 0) {
                header_total_layers = std::stoi(line.substr(std::string("; total layer number: ").size()));
            } else if (line.rfind("SET_PRINT_STATS_INFO TOTAL_LAYER=", 0) == 0) {
                start_total_layers = std::stoi(line.substr(std::string("SET_PRINT_STATS_INFO TOTAL_LAYER=").size()));
            } else if (line.rfind("; total layers count = ", 0) == 0) {
                footer_total_layers = std::stoi(line.substr(std::string("; total layers count = ").size()));
            } else if (line.rfind("; LAYER_PROGRESS ", 0) == 0) {
                const std::string rest = line.substr(std::string("; LAYER_PROGRESS ").size());
                const size_t slash = rest.find('/');
                REQUIRE(slash != std::string::npos);
                layer_progress.emplace_back(std::stoi(rest.substr(0, slash)), std::stoi(rest.substr(slash + 1)));
            }
        }

        INFO("actual_layer_changes=" << actual_layer_changes << " raw_layer_count=" << raw_layer_count);
        REQUIRE(actual_layer_changes > 0);
        if (expect_merged_layers)
            REQUIRE(actual_layer_changes < raw_layer_count);
        REQUIRE(header_total_layers == int(actual_layer_changes));
        REQUIRE(start_total_layers == int(actual_layer_changes));
        REQUIRE(footer_total_layers == int(actual_layer_changes));
        REQUIRE(layer_progress.size() == actual_layer_changes);
        for (size_t i = 0; i < layer_progress.size(); ++i) {
            REQUIRE(layer_progress[i].first == int(i + 1));
            REQUIRE(layer_progress[i].second == int(actual_layer_changes));
        }
    };

    Slic3r::Model model;
    {
        // Short object printed with the 0.4mm nozzle (keeps 0.2mm grid layers up to Z=1.0mm).
        ModelObject *fine_obj = model.add_object();
        fine_obj->name = "fine_cube.stl";
        fine_obj->add_volume(Slic3r::make_cube(20.0, 20.0, 1.0));
        ModelInstance *fine_inst = fine_obj->add_instance();
        fine_inst->set_offset(Vec3d(60.0, 100.0, 0.0));
        fine_obj->config.set("extruder", 1);
        fine_obj->ensure_on_bed();

        // Taller object printed with the 0.8mm nozzle (merges pairs of 0.2mm grid layers to 0.4mm).
        ModelObject *coarse_obj = model.add_object();
        coarse_obj->name = "coarse_cube.stl";
        coarse_obj->add_volume(Slic3r::make_cube(20.0, 20.0, 6.0));
        ModelInstance *coarse_inst = coarse_obj->add_instance();
        coarse_inst->set_offset(Vec3d(140.0, 100.0, 0.0));
        coarse_obj->config.set("extruder", 2);
        coarse_obj->ensure_on_bed();
    }

    SECTION("ByLayer print reports merged actual layer count everywhere")
    {
        verify_exported_layer_counts(config, model, true);
    }

    SECTION("ByObject sequential print reports merged actual layer count everywhere")
    {
        DynamicPrintConfig seq_cfg = config;
        seq_cfg.set_deserialize_strict({ { "print_sequence", "by object" } });
        verify_exported_layer_counts(seq_cfg, model, true);
    }
}

TEST_CASE("preheat_before_toolchange gates PARK_CURRENT_TOOL and pre-Tn M109 injection", "[GCode]")
{
    auto make_base_config = [](bool multi_extruder, bool preheat_before_toolchange) {
        const unsigned int count = multi_extruder ? 2u : 1u;
        DynamicPrintConfig cfg;
        cfg.apply_only(FullPrintConfig::defaults(), FullPrintConfig::defaults().keys());
        for (const auto &kvp : print_config_def.options)
            if (kvp.second.shortcut.empty())
                cfg.option(kvp.first, true);
        cfg.set_num_extruders(count);
        cfg.set_num_filaments(count);
        cfg.set_deserialize_strict({
            { "printer_technology",             "FFF" },
            { "gcode_flavor",                   "klipper" },
            { "printer_variant",                "0.4" },
            { "file_start_gcode",               "" },
            { "machine_start_gcode",            "" },
            { "machine_end_gcode",              "" },
            { "before_layer_change_gcode",      "" },
            { "layer_change_gcode",             "" },
            { "change_filament_gcode",          "" },
            { "initial_layer_print_height",     0.2 },
            { "layer_height",                   0.2 },
            { "enable_prime_tower",             false },
            { "single_extruder_multi_material", false },
            { "manual_filament_change",         false },
            { "ooze_prevention",                true },
            { "standby_temperature_delta",      -20 },
            { "preheat_time",                   0.0 },
            { "preheat_before_toolchange",      preheat_before_toolchange ? "1" : "0" },
            { "use_relative_e_distances",       true },
            { "brim_width",                     0.0 },
            { "skirt_loops",                    0 },
            { "extruder_clearance_radius",      20.0 },
            { "extruder_clearance_height_to_rod", 20.0 }
        });
        cfg.option<ConfigOptionPoints>("printable_area", true)->values = {{0., 0.}, {250., 0.}, {250., 250.}, {0., 250.}};
        if (multi_extruder) {
            cfg.option<ConfigOptionFloats>("nozzle_diameter", true)->values                   = {0.4, 0.4};
            cfg.option<ConfigOptionFloats>("min_layer_height", true)->values                  = {0.08, 0.08};
            cfg.option<ConfigOptionFloats>("max_layer_height", true)->values                  = {0.28, 0.28};
            cfg.option<ConfigOptionFloats>("retraction_length", true)->values                 = {0.8, 0.8};
            cfg.option<ConfigOptionBools>("retract_when_changing_layer", true)->values        = {true, true};
            cfg.option<ConfigOptionFloats>("z_hop", true)->values                             = {0.4, 0.4};
            cfg.option<ConfigOptionFloats>("filament_diameter", true)->values                 = {1.75, 1.75};
            cfg.option<ConfigOptionFloats>("filament_density", true)->values                  = {1.26, 1.26};
            cfg.option<ConfigOptionStrings>("filament_colour", true)->values                  = {"#FFFFFF", "#FF0000"};
            cfg.option<ConfigOptionStrings>("filament_type", true)->values                    = {"PLA", "PLA"};
            cfg.option<ConfigOptionBools>("filament_soluble", true)->values                   = {false, false};
            cfg.option<ConfigOptionFloats>("filament_max_volumetric_speed", true)->values     = {15.0, 15.0};
            cfg.option<ConfigOptionFloats>("filament_minimal_purge_on_wipe_tower", true)->values = {15.0, 15.0};
            cfg.option<ConfigOptionInts>("nozzle_temperature", true)->values                  = {210, 215};
            cfg.option<ConfigOptionInts>("nozzle_temperature_initial_layer", true)->values    = {210, 215};
            cfg.option<ConfigOptionInts>("nozzle_temperature_range_high", true)->values       = {240, 240};
            cfg.option<ConfigOptionInts>("filament_adhesiveness_category", true)->values      = {0, 0};
            cfg.option<ConfigOptionFloats>("pressure_advance", true)->values                  = {0.0, 0.0};
            cfg.option<ConfigOptionBools>("enable_pressure_advance", true)->values            = {false, false};
            cfg.option<ConfigOptionInts>("idle_temperature", true)->values                    = {0, 0};
            cfg.option<ConfigOptionStrings>("filament_start_gcode", true)->values             = {"", ""};
            cfg.option<ConfigOptionStrings>("filament_end_gcode", true)->values               = {"", ""};
            cfg.option<ConfigOptionInts>("filament_self_index", true)->values                 = {1, 2};
            cfg.option<ConfigOptionStrings>("filament_extruder_variant", true)->values        = {"Direct Drive Standard", "Direct Drive Standard"};
            cfg.option<ConfigOptionFloats>("flush_volumes_matrix", true)->values              = {0., 140., 140., 0.};
            cfg.option<ConfigOptionFloats>("flush_volumes_vector", true)->values              = {140., 140., 140., 140.};
            cfg.option<ConfigOptionInts>("filament_map", true)->values                        = {1, 2};
            cfg.set_deserialize_strict({
                { "z_hop_types",        "Normal Lift,Normal Lift" },
                { "extruder_type",      "Direct Drive,Direct Drive" },
                { "nozzle_volume_type", "Standard,Standard" }
            });
        } else {
            cfg.option<ConfigOptionFloats>("nozzle_diameter", true)->values                   = {0.4};
            cfg.option<ConfigOptionFloats>("min_layer_height", true)->values                  = {0.08};
            cfg.option<ConfigOptionFloats>("max_layer_height", true)->values                  = {0.28};
            cfg.option<ConfigOptionFloats>("retraction_length", true)->values                 = {0.8};
            cfg.option<ConfigOptionBools>("retract_when_changing_layer", true)->values        = {true};
            cfg.option<ConfigOptionFloats>("z_hop", true)->values                             = {0.4};
            cfg.option<ConfigOptionFloats>("filament_diameter", true)->values                 = {1.75};
            cfg.option<ConfigOptionFloats>("filament_density", true)->values                  = {1.26};
            cfg.option<ConfigOptionStrings>("filament_colour", true)->values                  = {"#FFFFFF"};
            cfg.option<ConfigOptionStrings>("filament_type", true)->values                    = {"PLA"};
            cfg.option<ConfigOptionBools>("filament_soluble", true)->values                   = {false};
            cfg.option<ConfigOptionFloats>("filament_max_volumetric_speed", true)->values     = {15.0};
            cfg.option<ConfigOptionFloats>("filament_minimal_purge_on_wipe_tower", true)->values = {15.0};
            cfg.option<ConfigOptionInts>("nozzle_temperature", true)->values                  = {210};
            cfg.option<ConfigOptionInts>("nozzle_temperature_initial_layer", true)->values    = {210};
            cfg.option<ConfigOptionInts>("nozzle_temperature_range_high", true)->values       = {240};
            cfg.option<ConfigOptionInts>("filament_adhesiveness_category", true)->values      = {0};
            cfg.option<ConfigOptionFloats>("pressure_advance", true)->values                  = {0.0};
            cfg.option<ConfigOptionBools>("enable_pressure_advance", true)->values            = {false};
            cfg.option<ConfigOptionInts>("idle_temperature", true)->values                    = {0};
            cfg.option<ConfigOptionStrings>("filament_start_gcode", true)->values             = {""};
            cfg.option<ConfigOptionStrings>("filament_end_gcode", true)->values               = {""};
            cfg.option<ConfigOptionInts>("filament_self_index", true)->values                 = {1};
            cfg.option<ConfigOptionStrings>("filament_extruder_variant", true)->values        = {"Direct Drive Standard"};
            cfg.option<ConfigOptionInts>("filament_map", true)->values                        = {1};
            cfg.set_deserialize_strict({
                { "z_hop_types",        "Normal Lift" },
                { "extruder_type",      "Direct Drive" },
                { "nozzle_volume_type", "Standard" }
            });
        }
        return cfg;
    };

    auto make_model = [](bool two_extruders) {
        Slic3r::Model model;
        ModelObject *obj0 = model.add_object();
        obj0->name = "cube0.stl";
        obj0->add_volume(Slic3r::make_cube(10.0, 10.0, 0.6));
        ModelInstance *inst0 = obj0->add_instance();
        inst0->set_offset(Vec3d(60.0, 100.0, 0.0));
        obj0->config.set("extruder", 1);
        obj0->ensure_on_bed();

        if (two_extruders) {
            ModelObject *obj1 = model.add_object();
            obj1->name = "cube1.stl";
            obj1->add_volume(Slic3r::make_cube(10.0, 10.0, 0.6));
            ModelInstance *inst1 = obj1->add_instance();
            inst1->set_offset(Vec3d(120.0, 100.0, 0.0));
            obj1->config.set("extruder", 2);
            obj1->ensure_on_bed();
        }
        return model;
    };

    auto export_lines = [](const DynamicPrintConfig &cfg, const Model &model) {
        Slic3r::Print print;
        print.is_BBL_printer() = false;
        print.set_status_silent();
        print.apply(model, cfg);

        StringObjectException warning;
        const StringObjectException status = print.validate(&warning);
        INFO("validate_status=" << status.string << " warning=" << warning.string);
        REQUIRE(status.string.empty());
        REQUIRE_NOTHROW(print.process());

        const boost::filesystem::path temp_path =
            boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("test_preheat_%%%%-%%%%.gcode");
        GCodeProcessorResult gcode_result;
        const std::string exported_path = print.export_gcode(temp_path.string(), &gcode_result, nullptr);
        std::ifstream ifs(exported_path);
        std::vector<std::string> lines;
        std::string line;
        while (std::getline(ifs, line)) {
            if (!line.empty() && line.back() == '\r')
                line.pop_back();
            lines.push_back(std::move(line));
        }
        ifs.close();
        boost::system::error_code ec;
        boost::filesystem::remove(exported_path, ec);
        return lines;
    };

    auto find_exact_line = [](const std::vector<std::string> &lines, const std::string &target, size_t start = 0) -> size_t {
        for (size_t i = start; i < lines.size(); ++i) {
            if (lines[i] == target)
                return i;
        }
        return std::string::npos;
    };

    auto is_m109_t1_line = [](const std::string &line) {
        return line.rfind("M109 ", 0) == 0 && line.find("T1") != std::string::npos && line.find("S215") != std::string::npos;
    };

    SECTION("Multi-extruder with preheat_before_toolchange=true injects PARK_CURRENT_TOOL + M109 before T1 without duplicate after T1")
    {
        const auto lines = export_lines(make_base_config(true, true), make_model(true));
        // Find the first toolchange from T0 to T1 after printing starts (i.e. after ;LAYER_CHANGE).
        const size_t first_layer = find_exact_line(lines, ";LAYER_CHANGE");
        REQUIRE(first_layer != std::string::npos);
        const size_t t1_idx = find_exact_line(lines, "T1", first_layer);
        REQUIRE(t1_idx != std::string::npos);
        REQUIRE(t1_idx >= 2);
        CHECK(lines[t1_idx - 2] == "PARK_CURRENT_TOOL");
        CHECK(is_m109_t1_line(lines[t1_idx - 1]));

        // Ensure no duplicate M109 S215 T1 is emitted right after T1 before the next extrusion/toolchange.
        bool found_m109_after_t1 = false;
        for (size_t i = t1_idx + 1; i < lines.size(); ++i) {
            if (lines[i] == "T0" || lines[i].rfind("G1 ", 0) == 0 && lines[i].find(" E") != std::string::npos)
                break;
            if (is_m109_t1_line(lines[i])) {
                found_m109_after_t1 = true;
                break;
            }
        }
        CHECK_FALSE(found_m109_after_t1);
    }

    SECTION("Multi-extruder with preheat_before_toolchange=false skips pre-Tn park/M109 and emits ooze-prevention M109 after T1")
    {
        const auto lines = export_lines(make_base_config(true, false), make_model(true));
        const size_t first_layer = find_exact_line(lines, ";LAYER_CHANGE");
        REQUIRE(first_layer != std::string::npos);
        const size_t t1_idx = find_exact_line(lines, "T1", first_layer);
        REQUIRE(t1_idx != std::string::npos);

        // No PARK_CURRENT_TOOL anywhere before T1.
        for (size_t i = 0; i < lines.size(); ++i)
            CHECK(lines[i] != "PARK_CURRENT_TOOL");

        // No M109 for T1 injected immediately before T1 (after previous move/cooldown).
        bool found_m109_before_t1 = false;
        for (size_t i = first_layer; i < t1_idx; ++i) {
            if (is_m109_t1_line(lines[i])) {
                found_m109_before_t1 = true;
                break;
            }
        }
        CHECK_FALSE(found_m109_before_t1);

        // Ooze-prevention post_toolchange should emit M109 S215 T1 after T1.
        bool found_m109_after_t1 = false;
        for (size_t i = t1_idx + 1; i < lines.size(); ++i) {
            if (lines[i] == "T0" || lines[i].rfind("G1 ", 0) == 0 && lines[i].find(" E") != std::string::npos)
                break;
            if (is_m109_t1_line(lines[i])) {
                found_m109_after_t1 = true;
                break;
            }
        }
        CHECK(found_m109_after_t1);
    }

    SECTION("Single extruder with preheat_before_toolchange=true never emits PARK_CURRENT_TOOL")
    {
        const auto lines = export_lines(make_base_config(false, true), make_model(false));
        for (const std::string &l : lines)
            CHECK(l != "PARK_CURRENT_TOOL");
    }

    SECTION("Multi-extruder with preheat_time>0 and empty machine_start_gcode does not crash in ExportLines backtrace")
    {
        for (bool enable_preheat_before_tc : { true, false }) {
            DynamicPrintConfig cfg = make_base_config(true, enable_preheat_before_tc);
            cfg.set_deserialize_strict({
                { "preheat_time",        30.0 },
                { "preheat_steps",       2 },
                { "machine_start_gcode", "" }
            });
            const auto lines = export_lines(cfg, make_model(true));
            REQUIRE_FALSE(lines.empty());
            const size_t first_layer = find_exact_line(lines, ";LAYER_CHANGE");
            REQUIRE(first_layer != std::string::npos);
            const size_t t1_idx = find_exact_line(lines, "T1", first_layer);
            REQUIRE(t1_idx != std::string::npos);

            const bool has_park = (find_exact_line(lines, "PARK_CURRENT_TOOL") != std::string::npos);
            CHECK(has_park == enable_preheat_before_tc);
        }
    }
}
