#include <catch2/catch_all.hpp>

#include <cmath>
#include <limits>

#include "libslic3r/GCode/GCodeProcessor.hpp"

using namespace Slic3r;

namespace {

GCodeProcessorResult::MoveVertex make_move(unsigned int gcode_id, EMoveType type, float duration_sec,
                                           unsigned char extruder_id = 0, unsigned int layer_id = 0)
{
    GCodeProcessorResult::MoveVertex mv;
    mv.gcode_id    = gcode_id;
    mv.type        = type;
    mv.extruder_id = extruder_id;
    mv.layer_id    = layer_id;
    mv.time[static_cast<size_t>(PrintEstimatedStatistics::ETimeMode::Normal)] = duration_sec;
    return mv;
}

} // namespace

TEST_CASE("CommandRate: empty and non-motion moves keep zero rate", "[CommandRate][GCodeProcessor]")
{
    GCodeProcessorResult result;
    result.compute_command_rates(0.5f);
    REQUIRE(result.moves.empty());
    REQUIRE(result.cmd_rate_window == Catch::Approx(0.5f));

    result.moves.push_back(make_move(1, EMoveType::Noop, 0.25f));
    result.moves.push_back(make_move(2, EMoveType::Tool_change, 1.5f));
    result.moves.push_back(make_move(3, EMoveType::Seam, 0.1f));
    result.moves.push_back(make_move(4, EMoveType::Extrude, 0.0f));
    result.compute_command_rates(0.5f);

    for (const auto &mv : result.moves)
        REQUIRE(mv.cmd_rate == 0.0f);
}

TEST_CASE("CommandRate: fixed windows and residual tail window", "[CommandRate][GCodeProcessor]")
{
    GCodeProcessorResult result;
    // Window 1: 2 moves of 0.30s each -> acc_time = 0.60s >= 0.50s -> 2 / 0.60 = 3.3333 cmds/s
    result.moves.push_back(make_move(10, EMoveType::Extrude, 0.30f));
    result.moves.push_back(make_move(11, EMoveType::Extrude, 0.30f));
    // Tail window: 1 move of 0.20s -> 1 / 0.20 = 5.0 cmds/s
    result.moves.push_back(make_move(12, EMoveType::Travel, 0.20f));

    result.compute_command_rates(0.5f);

    REQUIRE(result.moves[0].cmd_rate == Catch::Approx(2.0f / 0.60f).epsilon(1e-5));
    REQUIRE(result.moves[1].cmd_rate == Catch::Approx(2.0f / 0.60f).epsilon(1e-5));
    REQUIRE(result.moves[2].cmd_rate == Catch::Approx(5.0f).epsilon(1e-5));
}

TEST_CASE("CommandRate: discretized G2/G3 arc moves with shared gcode_id count as one command", "[CommandRate][GCodeProcessor]")
{
    GCodeProcessorResult result;
    // 4 discretized segments from a single G2/G3 command (all share gcode_id=100), total 0.40s
    for (int i = 0; i < 4; ++i)
        result.moves.push_back(make_move(100, EMoveType::Extrude, 0.10f));
    // Followed by one G1 move (gcode_id=101) taking 0.20s -> closes 0.50s window at acc_time=0.60s with 2 commands
    result.moves.push_back(make_move(101, EMoveType::Extrude, 0.20f));

    result.compute_command_rates(0.5f);

    const float expected_rate = 2.0f / 0.60f;
    for (const auto &mv : result.moves)
        REQUIRE(mv.cmd_rate == Catch::Approx(expected_rate).epsilon(1e-5));
}

TEST_CASE("CommandRate: non-finite window and NaN/negative move durations do not propagate NaN", "[CommandRate][GCodeProcessor]")
{
    GCodeProcessorResult result;
    result.moves.push_back(make_move(1, EMoveType::Extrude, std::numeric_limits<float>::quiet_NaN()));
    result.moves.push_back(make_move(2, EMoveType::Extrude, -0.5f));
    result.moves.push_back(make_move(3, EMoveType::Extrude, 0.25f));
    result.moves.push_back(make_move(4, EMoveType::Travel, 0.25f));

    result.compute_command_rates(std::numeric_limits<float>::quiet_NaN());
    REQUIRE(result.cmd_rate_window == Catch::Approx(0.5f));
    for (const auto &mv : result.moves)
        REQUIRE(std::isfinite(mv.cmd_rate));
    REQUIRE(result.moves[2].cmd_rate == Catch::Approx(2.0f / 0.50f).epsilon(1e-5));
    REQUIRE(result.moves[3].cmd_rate == Catch::Approx(2.0f / 0.50f).epsilon(1e-5));

    // Zero or negative window_sec clamps to 0.001s safely without divide-by-zero
    result.compute_command_rates(0.0f);
    REQUIRE(result.cmd_rate_window == Catch::Approx(0.001f));
    for (const auto &mv : result.moves)
        REQUIRE(std::isfinite(mv.cmd_rate));
}

TEST_CASE("CommandRate: mixed multi-extruder toolchange sequence across nozzles", "[CommandRate][GCodeProcessor]")
{
    GCodeProcessorResult result;
    // Extruder 0 prints then toolchanges (Tool_change itself does not count as motion command)
    result.moves.push_back(make_move(1, EMoveType::Extrude, 0.20f, 0, 0));
    result.moves.push_back(make_move(2, EMoveType::Retract, 0.05f, 0, 0));
    result.moves.push_back(make_move(3, EMoveType::Tool_change, 5.0f, 1, 0));
    result.moves.push_back(make_move(4, EMoveType::Travel, 0.15f, 1, 0));
    result.moves.push_back(make_move(5, EMoveType::Unretract, 0.05f, 1, 0));
    result.moves.push_back(make_move(6, EMoveType::Extrude, 0.10f, 1, 0)); // acc=0.55s >= 0.50s, 5 motion cmds

    result.compute_command_rates(0.5f);

    const float expected_rate = 5.0f / 0.55f;
    for (const auto &mv : result.moves) {
        if (mv.type == EMoveType::Tool_change)
            REQUIRE(mv.cmd_rate == Catch::Approx(expected_rate).epsilon(1e-5)); // inside [window_begin, window_end] span
        else
            REQUIRE(mv.cmd_rate == Catch::Approx(expected_rate).epsilon(1e-5));
    }
}
