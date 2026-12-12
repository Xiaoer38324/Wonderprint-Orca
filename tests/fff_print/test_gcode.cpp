#include <catch2/catch_all.hpp>

#include <memory>
#include <string>

#include "libslic3r/GCode.hpp"
#include "libslic3r/GCode/CoolingBuffer.hpp"
#include "libslic3r/PrintConfig.hpp"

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
