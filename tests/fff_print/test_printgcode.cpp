#ifdef WIN32
#ifndef WIN32_LEAN_AND_MEAN
#define WIN32_LEAN_AND_MEAN
#endif
#ifndef NOMINMAX
#define NOMINMAX
#endif
	#include <Windows.h>
#endif

#include <catch2/catch_all.hpp>

#include "libslic3r/libslic3r.h"
#include "libslic3r/GCode/GCodeProcessor.hpp"
#include "libslic3r/GCode/ToolOrdering.hpp"
#include "libslic3r/GCodeReader.hpp"

#include "test_data.hpp"

#include <algorithm>
#include <fstream>
#include <sstream>
#include <boost/filesystem.hpp>
#include <boost/regex.hpp>

using namespace Slic3r;
using namespace Slic3r::Test;

boost::regex perimeters_regex("G1 X[-0-9.]* Y[-0-9.]* E[-0-9.]* ; perimeter");
boost::regex infill_regex("G1 X[-0-9.]* Y[-0-9.]* E[-0-9.]* ; infill");
boost::regex skirt_regex("G1 X[-0-9.]* Y[-0-9.]* E[-0-9.]* ; skirt");

SCENARIO( "PrintGCode basic functionality", "[PrintGCode][.]") {
    GIVEN("A default configuration and a print test object") {
        WHEN("the output is executed with no support material") {
            Slic3r::Print print;
            Slic3r::Model model;
            Slic3r::Test::init_print({TestMesh::cube_20x20x20}, print, model, {
                { "layer_height",					0.2 },
                { "first_layer_height",				0.2 },
                { "first_layer_extrusion_width",	0 },
                { "gcode_comments",					true },
                { "start_gcode",					"" }
                });
            std::string gcode = Slic3r::Test::gcode(print);
            THEN("Some text output is generated.") {
                REQUIRE(gcode.size() > 0);
            }
            THEN("Exported text contains slic3r version") {
                REQUIRE(gcode.find(SLIC3R_VERSION) != std::string::npos);
            }
            //THEN("Exported text contains git commit id") {
            //    REQUIRE(gcode.find("; Git Commit") != std::string::npos);
            //    REQUIRE(gcode.find(SLIC3R_BUILD_ID) != std::string::npos);
            //}
            THEN("Exported text contains extrusion statistics.") {
                REQUIRE(gcode.find("; external perimeters extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; perimeters extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; solid infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; top infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; support material extrusion width") == std::string::npos);
                REQUIRE(gcode.find("; first layer extrusion width") == std::string::npos);
            }
            THEN("Exported text does not contain cooling markers (they were consumed)") {
                REQUIRE(gcode.find(";_EXTRUDE_SET_SPEED") == std::string::npos);
            }

            THEN("GCode preamble is emitted.") {
                REQUIRE(gcode.find("G21 ; set units to millimeters") != std::string::npos);
            }

            THEN("Config options emitted for print config, default region config, default object config") {
                REQUIRE(gcode.find("; first_layer_temperature") != std::string::npos);
                REQUIRE(gcode.find("; layer_height") != std::string::npos);
                REQUIRE(gcode.find("; fill_density") != std::string::npos);
            }
            THEN("Infill is emitted.") {
                boost::smatch has_match;
                REQUIRE(boost::regex_search(gcode, has_match, infill_regex));
            }
            THEN("Perimeters are emitted.") {
				boost::smatch has_match;
                REQUIRE(boost::regex_search(gcode, has_match, perimeters_regex));
            }
            THEN("Skirt is emitted.") {
                boost::smatch has_match;
                REQUIRE(boost::regex_search(gcode, has_match, skirt_regex));
            }
            THEN("final Z height is 20mm") {
                double final_z = 0.0;
                GCodeReader reader;
                reader.apply_config(print.config());
                reader.parse_buffer(gcode, [&final_z] (GCodeReader& self, const GCodeReader::GCodeLine& line) {
                    final_z = std::max<double>(final_z, static_cast<double>(self.z())); // record the highest Z point we reach
                });
                REQUIRE(final_z == Catch::Approx(20.));
            }
        }
        WHEN("output is executed with complete objects and two differently-sized meshes") {
            Slic3r::Print print;
            Slic3r::Model model;
            Slic3r::Test::init_print({TestMesh::cube_20x20x20,TestMesh::cube_20x20x20}, print, model, {
                { "first_layer_extrusion_width",    0 },
                { "first_layer_height",             0.3 },
                { "layer_height",                   0.2 },
                { "support_material",               false },
                { "raft_layers",                    0 },
                { "complete_objects",               true },
                { "gcode_comments",                 true },
                { "between_objects_gcode",          "; between-object-gcode" }
                });
            std::string gcode = Slic3r::Test::gcode(print);
            THEN("Some text output is generated.") {
                REQUIRE(gcode.size() > 0);
            }
            THEN("Infill is emitted.") {
                boost::smatch has_match;
                REQUIRE(boost::regex_search(gcode, has_match, infill_regex));
            }
            THEN("Perimeters are emitted.") {
                boost::smatch has_match;
                REQUIRE(boost::regex_search(gcode, has_match, perimeters_regex));
            }
            THEN("Skirt is emitted.") {
                boost::smatch has_match;
                REQUIRE(boost::regex_search(gcode, has_match, skirt_regex));
            }
            THEN("Between-object-gcode is emitted.") {
                REQUIRE(gcode.find("; between-object-gcode") != std::string::npos);
            }
            THEN("final Z height is 20.1mm") {
                double final_z = 0.0;
                GCodeReader reader;
                reader.apply_config(print.config());
                reader.parse_buffer(gcode, [&final_z] (GCodeReader& self, const GCodeReader::GCodeLine& line) {
                    final_z = std::max(final_z, static_cast<double>(self.z())); // record the highest Z point we reach
                });
                REQUIRE(final_z == Catch::Approx(20.1));
            }
            THEN("Z height resets on object change") {
                double final_z = 0.0;
                bool reset = false;
                GCodeReader reader;
                reader.apply_config(print.config());
                reader.parse_buffer(gcode, [&final_z, &reset] (GCodeReader& self, const GCodeReader::GCodeLine& line) {
                    if (final_z > 0 && std::abs(self.z() - 0.3) < 0.01 ) { // saw higher Z before this, now it's lower
                        reset = true;
                    } else {
                        final_z = std::max(final_z, static_cast<double>(self.z())); // record the highest Z point we reach
                    }
                });
                REQUIRE(reset == true);
            }
            THEN("Shorter object is printed before taller object.") {
                double final_z = 0.0;
                bool reset = false;
                GCodeReader reader;
                reader.apply_config(print.config());
                reader.parse_buffer(gcode, [&final_z, &reset] (GCodeReader& self, const GCodeReader::GCodeLine& line) {
                    if (final_z > 0 && std::abs(self.z() - 0.3) < 0.01 ) { 
                        reset = (final_z > 20.0);
                    } else {
                        final_z = std::max(final_z, static_cast<double>(self.z())); // record the highest Z point we reach
                    }
                });
                REQUIRE(reset == true);
            }
        }
        WHEN("the output is executed with support material") {
            std::string gcode = ::Test::slice({TestMesh::cube_20x20x20}, {
                { "first_layer_extrusion_width",    0 },
                { "support_material",               true },
                { "raft_layers",                    3 },
                { "gcode_comments",                 true }
                });
            THEN("Some text output is generated.") {
                REQUIRE(gcode.size() > 0);
            }
            THEN("Exported text contains extrusion statistics.") {
                REQUIRE(gcode.find("; external perimeters extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; perimeters extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; solid infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; top infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; support material extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; first layer extrusion width") == std::string::npos);
            }
            THEN("Raft is emitted.") {
                REQUIRE(gcode.find("; raft") != std::string::npos);
            }
        }
        WHEN("the output is executed with a separate first layer extrusion width") {
			std::string gcode = ::Test::slice({ TestMesh::cube_20x20x20 }, {
                { "first_layer_extrusion_width", "0.5" }
                });
            THEN("Some text output is generated.") {
                REQUIRE(gcode.size() > 0);
            }
            THEN("Exported text contains extrusion statistics.") {
                REQUIRE(gcode.find("; external perimeters extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; perimeters extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; solid infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; top infill extrusion width") != std::string::npos);
                REQUIRE(gcode.find("; support material extrusion width") == std::string::npos);
                REQUIRE(gcode.find("; first layer extrusion width") != std::string::npos);
            }
        }
        WHEN("Cooling is enabled and the fan is disabled.") {
			std::string gcode = ::Test::slice({ TestMesh::cube_20x20x20 }, {
				{ "cooling",                    true },
                { "disable_fan_first_layers",   5 }
                });
            THEN("GCode to disable fan is emitted."){
                REQUIRE(gcode.find("M107") != std::string::npos);
            }
        }
        WHEN("end_gcode exists with layer_num and layer_z") {
			std::string gcode = ::Test::slice({ TestMesh::cube_20x20x20 }, {
				{ "end_gcode",              "; Layer_num [layer_num]\n; Layer_z [layer_z]" },
                { "layer_height",           0.1 },
                { "first_layer_height",     0.1 }
                });
            THEN("layer_num and layer_z are processed in the end gcode") {
                REQUIRE(gcode.find("; Layer_num 199") != std::string::npos);
                REQUIRE(gcode.find("; Layer_z 20") != std::string::npos);
            }
        }
        WHEN("current_extruder exists in start_gcode") {
            {
				std::string gcode = ::Test::slice({ TestMesh::cube_20x20x20 }, {
					{ "start_gcode", "; Extruder [current_extruder]" }
                });
                THEN("current_extruder is processed in the start gcode and set for first extruder") {
                    REQUIRE(gcode.find("; Extruder 0") != std::string::npos);
                }
            }
			{
                DynamicPrintConfig config = DynamicPrintConfig::full_print_config();
                config.set_num_extruders(4);
                config.set_deserialize_strict({
                    { "start_gcode",                    "; Extruder [current_extruder]" },
                    { "infill_extruder",                2 },
                    { "solid_infill_extruder",          2 },
                    { "perimeter_extruder",             2 },
                    { "support_material_extruder",      2 },
                    { "support_material_interface_extruder", 2 }
                });
                std::string gcode = Slic3r::Test::slice({TestMesh::cube_20x20x20}, config);
                THEN("current_extruder is processed in the start gcode and set for second extruder") {
                    REQUIRE(gcode.find("; Extruder 1") != std::string::npos);
                }
            }
        }

        WHEN("layer_num represents the layer's index from z=0") {
			std::string gcode = ::Test::slice({ TestMesh::cube_20x20x20, TestMesh::cube_20x20x20 }, {
				{ "complete_objects",               true },
                { "gcode_comments",                 true },
                { "layer_gcode",                    ";Layer:[layer_num] ([layer_z] mm)" },
                { "layer_height",                   0.1 },
                { "first_layer_height",             0.1 }
                });
			// End of the 1st object.
            std::string token = ";Layer:199 ";
			size_t pos = gcode.find(token);
			THEN("First and second object last layer is emitted") {
				// First object
				REQUIRE(pos != std::string::npos);
				pos += token.size();
				REQUIRE(pos < gcode.size());
				double z = 0;
				REQUIRE((sscanf(gcode.data() + pos, "(%lf mm)", &z) == 1));
				REQUIRE(z == Catch::Approx(20.));
				// Second object
				pos = gcode.find(";Layer:399 ", pos);
				REQUIRE(pos != std::string::npos);
				pos += token.size();
				REQUIRE(pos < gcode.size());
				REQUIRE((sscanf(gcode.data() + pos, "(%lf mm)", &z) == 1));
				REQUIRE(z == Catch::Approx(20.));
			}
        }
    }
}

TEST_CASE("Multi-nozzle-diameter Type 2 wipe tower emits correct layer Z on first and second layers", "[PrintGCode][WipeTower2][MultiNozzleDiameter]")
{
    auto slice_with_z_hop = [](double t0_z_hop, double t1_z_hop) -> std::string {
        DynamicPrintConfig config;
        config.apply_only(FullPrintConfig::defaults(), FullPrintConfig::defaults().keys());
        for (const auto &kvp : print_config_def.options)
            if (kvp.second.shortcut.empty())
                config.option(kvp.first, true);
        config.set_num_extruders(2);
        config.set_num_filaments(2);
        config.set_deserialize_strict({
            { "gcode_flavor",                       "klipper" },
            { "printer_variant",                    "0.4" },
            { "machine_start_gcode",                "" },
            { "machine_end_gcode",                  "" },
            { "before_layer_change_gcode",          ";BEFORE_LAYER_CHANGE\n;[layer_z]" },
            { "layer_change_gcode",                 "" },
            { "multi_nozzle_diameter_mode",         true },
            { "initial_layer_print_height",         0.2 },
            { "layer_height",                       0.2 },
            { "enable_prime_tower",                 true },
            { "wipe_tower_type",                    "type2" },
            { "single_extruder_multi_material",     false },
            { "use_relative_e_distances",           true },
            { "brim_width",                         0.0 },
            { "skirt_loops",                        0 },
            { "prime_tower_brim_width",             0.0 },
            { "prime_tower_width",                  20.0 }
        });
        config.option<ConfigOptionPoints>("printable_area", true)->values                 = {{0., 0.}, {250., 0.}, {250., 250.}, {0., 250.}};
        config.option<ConfigOptionFloats>("wipe_tower_x", true)->values                   = {30.0};
        config.option<ConfigOptionFloats>("wipe_tower_y", true)->values                   = {30.0};
        config.option<ConfigOptionFloats>("nozzle_diameter", true)->values                = {0.2, 0.4};
        config.option<ConfigOptionFloats>("min_layer_height", true)->values               = {0.04, 0.08};
        config.option<ConfigOptionFloats>("max_layer_height", true)->values               = {0.14, 0.28};
        config.option<ConfigOptionFloats>("retraction_length", true)->values              = {0.7, 0.8};
        config.option<ConfigOptionBools>("retract_when_changing_layer", true)->values     = {true, true};
        config.option<ConfigOptionFloats>("z_hop", true)->values                          = {t0_z_hop, t1_z_hop};
        config.option<ConfigOptionFloats>("filament_diameter", true)->values              = {1.75, 1.75};
        config.option<ConfigOptionFloats>("filament_density", true)->values               = {1.26, 1.26};
        config.option<ConfigOptionStrings>("filament_colour", true)->values               = {"#FFFFFF", "#FF0000"};
        config.option<ConfigOptionStrings>("filament_type", true)->values                 = {"PLA", "PLA"};
        config.option<ConfigOptionBools>("filament_soluble", true)->values                = {false, false};
        config.option<ConfigOptionFloats>("filament_max_volumetric_speed", true)->values  = {15.0, 15.0};
        config.option<ConfigOptionFloats>("filament_minimal_purge_on_wipe_tower", true)->values = {15.0, 15.0};
        config.option<ConfigOptionInts>("nozzle_temperature", true)->values               = {210, 210};
        config.option<ConfigOptionInts>("nozzle_temperature_initial_layer", true)->values = {210, 210};
        config.option<ConfigOptionInts>("nozzle_temperature_range_high", true)->values    = {240, 240};
        config.option<ConfigOptionInts>("filament_adhesiveness_category", true)->values   = {0, 0};
        config.option<ConfigOptionFloats>("pressure_advance", true)->values               = {0.034, 0.034};
        config.option<ConfigOptionBools>("enable_pressure_advance", true)->values         = {true, true};
        config.option<ConfigOptionInts>("filament_self_index", true)->values              = {1, 2};
        config.option<ConfigOptionStrings>("filament_extruder_variant", true)->values     = {"Direct Drive Standard", "Direct Drive Standard"};
        config.option<ConfigOptionFloats>("flush_volumes_matrix", true)->values           = {0., 140., 140., 0.};
        config.option<ConfigOptionFloats>("flush_volumes_vector", true)->values           = {140., 140., 140., 140.};
        config.option<ConfigOptionInts>("filament_map", true)->values                     = {1, 2};
        config.set_deserialize_strict({
            { "z_hop_types",        "Spiral Lift,Auto Lift" },
            { "extruder_type",      "Direct Drive,Direct Drive" },
            { "nozzle_volume_type", "Standard,Standard" }
        });

        Slic3r::Model model;
        auto add_cube = [&](double cx, double cy, int extruder_1based) {
            TriangleMesh mesh = Slic3r::make_cube(10.0, 10.0, 1.0);
            ModelObject *obj  = model.add_object();
            obj->name         = "cube_" + std::to_string(extruder_1based) + ".stl";
            obj->add_volume(std::move(mesh));
            ModelInstance *inst = obj->add_instance();
            inst->set_offset(Vec3d(cx, cy, 0.0));
            obj->config.set("extruder", extruder_1based);
            obj->ensure_on_bed();
        };
        add_cube(80.0, 80.0, 1);
        add_cube(130.0, 80.0, 2);

        Slic3r::Print print;
        print.is_BBL_printer() = false;
        print.set_status_silent();
        print.apply(model, config);
        StringObjectException warning;
        const StringObjectException status = print.validate(&warning);
        INFO(status.string);
        REQUIRE(status.string.empty());
        print.process();
        const boost::filesystem::path temp_path =
            boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("test_multi_nozzle_%%%%-%%%%.gcode");
        GCodeProcessorResult gcode_result;
        const std::string exported_path = print.export_gcode(temp_path.string(), &gcode_result, nullptr);
        std::ifstream t(exported_path);
        std::string out((std::istreambuf_iterator<char>(t)), std::istreambuf_iterator<char>());
        t.close();
        boost::system::error_code ec;
        boost::filesystem::remove(exported_path, ec);
        return out;
    };

    auto verify_first_two_layers = [](const std::string &gcode) {
        std::istringstream iss(gcode);
        std::string        line;
        double             cur_z                = 0.0;
        bool               seen_first_layer_chg = false;
        double             initial_z_before_l1  = -1.0;
        int                current_layer_idx    = 0;
        double             current_layer_tag_z  = -1.0;
        std::vector<double> layer1_extrude_zs;
        std::vector<double> layer2_extrude_zs;

        while (std::getline(iss, line)) {
            if (!line.empty() && line.back() == '\r')
                line.pop_back();

            if (line == ";LAYER_CHANGE") {
                if (!seen_first_layer_chg)
                    seen_first_layer_chg = true;
                ++current_layer_idx;
                continue;
            }
            if (line.rfind(";Z:", 0) == 0) {
                current_layer_tag_z = std::stod(line.substr(3));
                if (current_layer_idx == 1)
                    REQUIRE(current_layer_tag_z == Catch::Approx(0.1).margin(1e-4));
                else if (current_layer_idx == 2)
                    REQUIRE(current_layer_tag_z == Catch::Approx(0.2).margin(1e-4));
                continue;
            }
            if (line.rfind("G0", 0) != 0 && line.rfind("G1", 0) != 0)
                continue;

            bool   has_xy = false;
            bool   has_z  = false;
            bool   has_e  = false;
            double z_val  = cur_z;
            double e_val  = 0.0;

            std::istringstream tok_stream(line);
            std::string        tok;
            while (tok_stream >> tok) {
                if (tok.empty())
                    continue;
                if (tok[0] == ';')
                    break;
                if ((tok[0] == 'X' || tok[0] == 'Y') && tok.size() > 1) {
                    has_xy = true;
                } else if (tok[0] == 'Z' && tok.size() > 1) {
                    z_val = std::stod(tok.substr(1));
                    has_z = true;
                } else if (tok[0] == 'E' && tok.size() > 1) {
                    e_val = std::stod(tok.substr(1));
                    has_e = true;
                }
            }

            if (has_z) {
                cur_z = z_val;
                if (!seen_first_layer_chg)
                    initial_z_before_l1 = cur_z;
            }
            if (has_xy && has_e && e_val > 1e-6) {
                if (current_layer_idx == 1)
                    layer1_extrude_zs.push_back(cur_z);
                else if (current_layer_idx == 2)
                    layer2_extrude_zs.push_back(cur_z);
            }
        }

        REQUIRE(seen_first_layer_chg);
        REQUIRE(initial_z_before_l1 == Catch::Approx(0.1).margin(1e-4));
        REQUIRE(!layer1_extrude_zs.empty());
        for (double z : layer1_extrude_zs)
            REQUIRE(z == Catch::Approx(0.1).margin(1e-4));
        REQUIRE(!layer2_extrude_zs.empty());
        REQUIRE(layer2_extrude_zs.front() == Catch::Approx(0.2).margin(1e-4));
        for (double z : layer2_extrude_zs)
            REQUIRE(z == Catch::Approx(0.2).margin(1e-4));
    };

    SECTION("T0 z_hop == 0 (matches reported 0.2mm+0.4mm multi-diameter failure)")
    {
        verify_first_two_layers(slice_with_z_hop(0.0, 0.4));
    }

    SECTION("Both extruders have non-zero z_hop")
    {
        verify_first_two_layers(slice_with_z_hop(0.4, 0.4));
    }
}

TEST_CASE("Multi-extruder Type 2 wipe tower with flush_into_infill does not create wiping overrides",
          "[PrintGCode][WipeTower2][MultiNozzleDiameter]")
{
    auto run_case = [](bool flush_into_infill, bool flush_into_objects) {
        DynamicPrintConfig config;
        config.apply_only(FullPrintConfig::defaults(), FullPrintConfig::defaults().keys());
        for (const auto &kvp : print_config_def.options)
            if (kvp.second.shortcut.empty())
                config.option(kvp.first, true);
        config.set_num_extruders(2);
        config.set_num_filaments(2);
        config.set_deserialize_strict({
            { "gcode_flavor",                   "klipper" },
            { "printer_variant",                "0.4" },
            { "machine_start_gcode",            "" },
            { "machine_end_gcode",              "" },
            { "before_layer_change_gcode",      "" },
            { "layer_change_gcode",             "" },
            { "multi_nozzle_diameter_mode",     true },
            { "initial_layer_print_height",     0.2 },
            { "layer_height",                   0.2 },
            { "enable_prime_tower",             true },
            { "purge_in_prime_tower",           true },
            { "wipe_tower_type",                "type2" },
            { "single_extruder_multi_material", false },
            { "use_relative_e_distances",       true },
            { "brim_width",                     0.0 },
            { "skirt_loops",                    0 },
            { "prime_tower_brim_width",         0.0 },
            { "prime_tower_width",              20.0 },
            { "sparse_infill_density",          "20%" },
            { "wall_loops",                     2 },
            { "top_shell_layers",               2 },
            { "bottom_shell_layers",            2 }
        });
        config.option<ConfigOptionPoints>("printable_area", true)->values                 = {{0., 0.}, {250., 0.}, {250., 250.}, {0., 250.}};
        config.option<ConfigOptionFloats>("wipe_tower_x", true)->values                   = {30.0};
        config.option<ConfigOptionFloats>("wipe_tower_y", true)->values                   = {30.0};
        config.option<ConfigOptionFloats>("nozzle_diameter", true)->values                = {0.4, 0.8};
        config.option<ConfigOptionFloats>("min_layer_height", true)->values               = {0.08, 0.16};
        config.option<ConfigOptionFloats>("max_layer_height", true)->values               = {0.28, 0.56};
        config.option<ConfigOptionFloats>("retraction_length", true)->values              = {0.7, 0.8};
        config.option<ConfigOptionBools>("retract_when_changing_layer", true)->values     = {true, true};
        config.option<ConfigOptionFloats>("z_hop", true)->values                          = {0.4, 0.4};
        config.option<ConfigOptionFloats>("filament_diameter", true)->values              = {1.75, 1.75};
        config.option<ConfigOptionFloats>("filament_density", true)->values               = {1.26, 1.26};
        config.option<ConfigOptionStrings>("filament_colour", true)->values               = {"#FFFFFF", "#FF0000"};
        config.option<ConfigOptionStrings>("filament_type", true)->values                 = {"PLA", "PLA"};
        config.option<ConfigOptionBools>("filament_soluble", true)->values                = {false, false};
        config.option<ConfigOptionFloats>("filament_max_volumetric_speed", true)->values  = {15.0, 15.0};
        config.option<ConfigOptionFloats>("filament_minimal_purge_on_wipe_tower", true)->values = {15.0, 15.0};
        config.option<ConfigOptionInts>("nozzle_temperature", true)->values               = {210, 210};
        config.option<ConfigOptionInts>("nozzle_temperature_initial_layer", true)->values = {210, 210};
        config.option<ConfigOptionInts>("nozzle_temperature_range_high", true)->values    = {240, 240};
        config.option<ConfigOptionInts>("filament_adhesiveness_category", true)->values   = {0, 0};
        config.option<ConfigOptionFloats>("pressure_advance", true)->values               = {0.034, 0.034};
        config.option<ConfigOptionBools>("enable_pressure_advance", true)->values         = {true, true};
        config.option<ConfigOptionInts>("filament_self_index", true)->values              = {1, 2};
        config.option<ConfigOptionStrings>("filament_extruder_variant", true)->values     = {"Direct Drive Standard", "Direct Drive Standard"};
        config.option<ConfigOptionFloats>("flush_volumes_matrix", true)->values           = {0., 140., 140., 0.};
        config.option<ConfigOptionFloats>("flush_volumes_vector", true)->values           = {140., 140., 140., 140.};
        config.option<ConfigOptionInts>("filament_map", true)->values                     = {1, 2};
        config.set_deserialize_strict({
            { "z_hop_types",        "Spiral Lift,Auto Lift" },
            { "extruder_type",      "Direct Drive,Direct Drive" },
            { "nozzle_volume_type", "Standard,Standard" }
        });

        Slic3r::Model model;
        auto add_cube = [&](double cx, double cy, int extruder_1based, bool enable_infill_flush, bool enable_object_flush) {
            TriangleMesh mesh = Slic3r::make_cube(15.0, 15.0, 2.0);
            ModelObject *obj  = model.add_object();
            obj->name         = "cube_" + std::to_string(extruder_1based) + ".stl";
            obj->add_volume(std::move(mesh));
            ModelInstance *inst = obj->add_instance();
            inst->set_offset(Vec3d(cx, cy, 0.0));
            obj->config.set("extruder", extruder_1based);
            obj->config.set("flush_into_infill", enable_infill_flush);
            obj->config.set("flush_into_objects", enable_object_flush);
            obj->ensure_on_bed();
        };
        add_cube(80.0, 80.0, 1, flush_into_infill, false);
        add_cube(130.0, 80.0, 2, flush_into_infill, flush_into_objects);

        Slic3r::Print print;
        print.is_BBL_printer() = false;
        print.set_status_silent();
        print.apply(model, config);
        StringObjectException warning;
        const StringObjectException status = print.validate(&warning);
        INFO(status.string);
        REQUIRE(status.string.empty());
        print.process();

        for (const LayerTools &lt : print.get_tool_ordering())
            REQUIRE(!const_cast<LayerTools &>(lt).wiping_extrusions().is_anything_overridden());

        const boost::filesystem::path temp_path =
            boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("test_multi_extruder_flush_%%%%-%%%%.gcode");
        GCodeProcessorResult gcode_result;
        const std::string exported_path = print.export_gcode(temp_path.string(), &gcode_result, nullptr);
        std::ifstream t(exported_path);
        std::string out((std::istreambuf_iterator<char>(t)), std::istreambuf_iterator<char>());
        t.close();
        boost::system::error_code ec;
        boost::filesystem::remove(exported_path, ec);
        REQUIRE(!out.empty());
    };

    SECTION("flush_into_infill enabled")
    {
        run_case(true, false);
    }

    SECTION("flush_into_objects enabled")
    {
        run_case(false, true);
    }
}
