#include <catch2/catch_test_macros.hpp>
#include <catch2/catch_approx.hpp>

#include "libslic3r/AdaptiveLayerMerge.hpp"
#include "libslic3r/LocalZCycleSolver.hpp"
#include "libslic3r/MixedFilament.hpp"
#include "libslic3r/PrintConfig.hpp"

using namespace Slic3r;

TEST_CASE("LocalZCycleSolver: 0.4mm nozzle with 0.20mm base height and 0.10mm safe height", "[LocalZCycleSolver]")
{
    LocalZCycleInput input;
    input.base_layer_height       = 0.20;
    input.nozzle_min_layer_height = 0.08;
    input.nozzle_max_layer_height = 0.28;
    input.safe_local_layer_height = 0.10;
    input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

    SECTION("50/50 takes k=1 single-layer fast path")
    {
        input.ratio_a = 0.50;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(sol.used_single_layer_fast_path);
        REQUIRE(sol.period_layers == 1);
        REQUIRE(sol.period_height == Catch::Approx(0.20));
        REQUIRE(sol.passes_a == 1);
        REQUIRE(sol.passes_b == 1);
        REQUIRE(sol.pass_height_a == Catch::Approx(0.10));
        REQUIRE(sol.pass_height_b == Catch::Approx(0.10));
    }

    SECTION("25/75 merges k=2 layers and splits thick B pass")
    {
        input.ratio_a = 0.25;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(!sol.used_single_layer_fast_path);
        REQUIRE(sol.period_layers == 2);
        REQUIRE(sol.period_height == Catch::Approx(0.40));
        REQUIRE(sol.passes_a == 1);
        REQUIRE(sol.passes_b == 2);
        REQUIRE(sol.pass_height_a == Catch::Approx(0.10));
        REQUIRE(sol.pass_height_b == Catch::Approx(0.15));
    }

    SECTION("20/80 merges k=3 layers and emits thick 0.24mm B passes (> 0.20mm base)")
    {
        input.ratio_a = 0.20;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(!sol.used_single_layer_fast_path);
        REQUIRE(sol.period_layers == 3);
        REQUIRE(sol.period_height == Catch::Approx(0.60));
        REQUIRE(sol.passes_a == 1);
        REQUIRE(sol.passes_b == 2);
        REQUIRE(sol.pass_height_a == Catch::Approx(0.12));
        REQUIRE(sol.pass_height_b == Catch::Approx(0.24));
    }

    SECTION("5/95 extreme ratio degrades cleanly without ConfigInvalid")
    {
        input.ratio_a = 0.05;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::NoSolutionWithinMaxPeriod);
    }

    SECTION("safe_local_layer_height = 0 ignores nozzle min floor and splits within k=1")
    {
        input.safe_local_layer_height = 0.0;

        input.ratio_a = 0.80;
        const LocalZCycleSolution sol_80 = LocalZCycleSolver::solve(input);
        REQUIRE(sol_80.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_80.used_single_layer_fast_path);
        REQUIRE(sol_80.effective_h_min == Catch::Approx(0.0));
        REQUIRE(sol_80.period_layers == 1);
        REQUIRE(sol_80.pass_height_a == Catch::Approx(0.16));
        REQUIRE(sol_80.pass_height_b == Catch::Approx(0.04));

        input.ratio_a = 0.95;
        const LocalZCycleSolution sol_95 = LocalZCycleSolver::solve(input);
        REQUIRE(sol_95.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_95.used_single_layer_fast_path);
        REQUIRE(sol_95.period_layers == 1);
        REQUIRE(sol_95.pass_height_a == Catch::Approx(0.19));
        REQUIRE(sol_95.pass_height_b == Catch::Approx(0.01));

        input.safe_local_layer_height = -0.01;
        REQUIRE(LocalZCycleSolver::solve(input).status == LocalZCycleStatus::ConfigInvalid);
    }
}

TEST_CASE("LocalZCycleSolver: 0.6mm and 0.8mm large nozzles use k=1 fast path", "[LocalZCycleSolver]")
{
    SECTION("0.6mm nozzle with 0.30mm base height")
    {
        LocalZCycleInput input;
        input.base_layer_height       = 0.30;
        input.ratio_a                 = 0.40;
        input.nozzle_min_layer_height = 0.12;
        input.nozzle_max_layer_height = 0.42;
        input.safe_local_layer_height = 0.10;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(sol.used_single_layer_fast_path);
        REQUIRE(sol.effective_h_min == Catch::Approx(0.12));
        REQUIRE(sol.period_layers == 1);
        REQUIRE(sol.pass_height_a == Catch::Approx(0.12));
        REQUIRE(sol.pass_height_b == Catch::Approx(0.18));
    }

    SECTION("0.8mm nozzle with 0.40mm base height")
    {
        LocalZCycleInput input;
        input.base_layer_height       = 0.40;
        input.ratio_a                 = 0.50;
        input.nozzle_min_layer_height = 0.16;
        input.nozzle_max_layer_height = 0.56;
        input.safe_local_layer_height = 0.10;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(sol.used_single_layer_fast_path);
        REQUIRE(sol.effective_h_min == Catch::Approx(0.16));
        REQUIRE(sol.period_layers == 1);
        REQUIRE(sol.pass_height_a == Catch::Approx(0.20));
        REQUIRE(sol.pass_height_b == Catch::Approx(0.20));
    }
}

TEST_CASE("LocalZCycleSolver: 0.2mm nozzle dead-zone skip and invalid safe height", "[LocalZCycleSolver]")
{
    LocalZCycleInput input;
    input.base_layer_height       = 0.10;
    input.nozzle_min_layer_height = 0.04;
    input.nozzle_max_layer_height = 0.14;
    input.safe_local_layer_height = 0.10;
    input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

    SECTION("35/65 skips k=3 dead-zone hole (0.195 -> 0.0975 < 0.10) and solves at k=4")
    {
        input.ratio_a = 0.35;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(sol.period_layers == 4);
        REQUIRE(sol.period_height == Catch::Approx(0.40));
        REQUIRE(sol.passes_a == 1);
        REQUIRE(sol.passes_b == 2);
        REQUIRE(sol.pass_height_a == Catch::Approx(0.14));
        REQUIRE(sol.pass_height_b == Catch::Approx(0.13));
    }

    SECTION("safe height exceeding 0.2mm nozzle max triggers ConfigInvalid")
    {
        input.ratio_a                 = 0.50;
        input.safe_local_layer_height = 0.16;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::ConfigInvalid);
    }
}

TEST_CASE("LocalZCycleSolver: period-mean ratio, tail bounds, cadence, and pass builder", "[LocalZCycleSolver]")
{
    LocalZCycleInput input;
    input.base_layer_height       = 0.20;
    input.nozzle_min_layer_height = 0.08;
    input.nozzle_max_layer_height = 0.28;
    input.safe_local_layer_height = 0.10;
    input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

    SECTION("Multi-period solver averages gradient ratios across the k layers")
    {
        const std::vector<double> heights = { 0.20, 0.20, 0.20, 0.20 };
        const std::vector<double> ratios  = { 0.18, 0.20, 0.22, 0.24 };
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input, heights, ratios);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(sol.period_layers == 3);
        REQUIRE(sol.resolved_ratio_a == Catch::Approx(0.20));
        REQUIRE(sol.passes_a == 1);
        REQUIRE(sol.passes_b == 2);
        REQUIRE(sol.pass_height_a == Catch::Approx(0.12));
        REQUIRE(sol.pass_height_b == Catch::Approx(0.24));
    }

    SECTION("End-of-range truncation does not exceed available layers")
    {
        const std::vector<double> heights = { 0.20, 0.20 };
        const std::vector<double> ratios  = { 0.20, 0.20 };
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input, heights, ratios);
        REQUIRE(sol.status == LocalZCycleStatus::NoSolutionWithinMaxPeriod);
    }

    SECTION("Fixed cadence mode validates and solves under safe height constraints")
    {
        double ratio_a = 0.0;
        REQUIRE(resolve_fixed_cadence_ratio(0.10, 0.30, 0.20, ratio_a) == LocalZCadenceKind::FixedCadenceValid);
        REQUIRE(ratio_a == Catch::Approx(0.25));
        input.ratio_a = ratio_a;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(sol.period_layers == 2);

        REQUIRE(resolve_fixed_cadence_ratio(0.25, 0.0, 0.20, ratio_a) == LocalZCadenceKind::FixedCadenceInvalid);
        REQUIRE(resolve_fixed_cadence_ratio(0.01, 0.19, 0.20, ratio_a) == LocalZCadenceKind::FixedCadenceValid);
        input.ratio_a = ratio_a;
        REQUIRE(LocalZCycleSolver::solve(input).status == LocalZCycleStatus::NoSolutionWithinMaxPeriod);
    }

    SECTION("build_cycle_passes groups same-color passes, honors continuity, and snaps top Z")
    {
        input.ratio_a = 0.125; // k=4 (0.80mm) -> T_A=0.10 (1 pass), T_B=0.70 -> 3 passes * 0.233333...
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(sol.period_layers == 4);
        REQUIRE(sol.passes_a == 1);
        REQUIRE(sol.passes_b == 3);

        const std::vector<LocalZCyclePass> passes =
            LocalZCycleSolver::build_cycle_passes(sol, 0.20, 1.00, true);
        REQUIRE(passes.size() == 4);
        REQUIRE(passes[0].is_component_a == true);
        REQUIRE(passes[1].is_component_a == false);
        REQUIRE(passes[2].is_component_a == false);
        REQUIRE(passes[3].is_component_a == false);
        REQUIRE(passes.front().z_lo == Catch::Approx(0.20));
        REQUIRE(passes.back().z_hi == Catch::Approx(1.00));

        double total_h = 0.0;
        for (size_t i = 0; i < passes.size(); ++i) {
            total_h += passes[i].height;
            if (i > 0)
                REQUIRE(passes[i].z_lo == Catch::Approx(passes[i - 1].z_hi));
        }
        REQUIRE(total_h == Catch::Approx(0.80));
    }
}

TEST_CASE("LocalZCycleSolver: Nozzle bounds helper and MixedFilament preview integration", "[LocalZCycleSolver]")
{
    PrintConfig cfg;
    cfg.nozzle_diameter.values = { 0.4, 0.4 };
    cfg.min_layer_height.values = { 0.0, 0.0 };
    cfg.max_layer_height.values = { 0.0, 0.0 };
    const NozzleLayerHeightBounds fallback_bounds = nozzle_layer_height_bounds(cfg, 1, 2);
    REQUIRE(fallback_bounds.min_height == Catch::Approx(0.08));
    REQUIRE(fallback_bounds.max_height == Catch::Approx(0.28));

    MixedFilament mf;
    mf.component_a = 1;
    mf.component_b = 2;

    MixedFilamentPreviewSettings preview;
    preview.local_z_mode            = true;
    preview.nominal_layer_height    = 0.20;
    preview.safe_local_layer_height = 0.10;
    preview.nozzle_min_layer_height = 0.08;
    preview.nozzle_max_layer_height = 0.28;

    mf.mix_b_percent = 50;
    REQUIRE(mixed_filament_effective_local_z_preview_mix_b_percent(mf, preview) == 50);

    mf.mix_b_percent = 75;
    REQUIRE(mixed_filament_effective_local_z_preview_mix_b_percent(mf, preview) == 75);

    mf.mix_b_percent = 95;
    REQUIRE(mixed_filament_effective_local_z_preview_mix_b_percent(mf, preview) == 100);
}

TEST_CASE("LocalZCycleSolver: AMS multi-diameter bounds and band-ladder alignment", "[LocalZCycleSolver]")
{
    SECTION("AMS multi-diameter derives bounds from each filament's mapped nozzle diameter")
    {
        PrintConfig cfg;
        cfg.nozzle_diameter.values             = { 0.4, 0.2 };
        cfg.min_layer_height.values            = { 0.08 };
        cfg.max_layer_height.values            = { 0.28 };
        cfg.multi_nozzle_diameter_mode.value   = true;
        cfg.multi_nozzle_ams_mode.value        = true;
        cfg.filament_diameter_map.values       = { "0.2", "0.2", "0.4" };

        const NozzleLayerHeightBounds bounds_02 = nozzle_layer_height_bounds(cfg, 1, 2, true);
        REQUIRE(bounds_02.min_height == Catch::Approx(0.04));
        REQUIRE(bounds_02.max_height == Catch::Approx(0.14));

        const NozzleLayerHeightBounds bounds_04 = nozzle_layer_height_bounds(cfg, 3, 3, true);
        REQUIRE(bounds_04.min_height == Catch::Approx(0.08));
        REQUIRE(bounds_04.max_height == Catch::Approx(0.28));
    }

    const double grid_lh      = 0.10;
    const double min_nozzle   = 0.2;
    const double safe_local_h = 0.10;
    const std::vector<double> grid_heights(24, grid_lh);

    SECTION("0.4mm bands on 0.10mm grid align cycle periods to merged band boundaries")
    {
        const double nozzle = 0.4;
        const size_t band_size = adaptive_layer_band_size(nozzle, min_nozzle, grid_lh);
        REQUIRE(band_size == 2);
        const AdaptiveLayerHeightRange range = adaptive_layer_height_range(nozzle);
        const std::vector<AdaptiveLayerBand> bands = build_adaptive_layer_bands(grid_heights, band_size, range);
        REQUIRE(bands.size() == 12);

        std::vector<double> band_heights;
        for (const AdaptiveLayerBand &b : bands)
            band_heights.push_back(b.merged_height);

        LocalZCycleInput input;
        input.base_layer_height       = band_heights.front();
        input.nozzle_min_layer_height = range.min_height;
        input.nozzle_max_layer_height = range.max_height;
        input.safe_local_layer_height = safe_local_h;
        input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

        const std::vector<double> ratios_50(band_heights.size(), 0.50);
        const LocalZCycleSolution sol_50 = LocalZCycleSolver::solve(input, band_heights, ratios_50);
        REQUIRE(sol_50.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_50.period_layers == 1);
        REQUIRE(sol_50.period_height == Catch::Approx(0.20));

        const std::vector<double> ratios_25(band_heights.size(), 0.25);
        const LocalZCycleSolution sol_25 = LocalZCycleSolver::solve(input, band_heights, ratios_25);
        REQUIRE(sol_25.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_25.period_layers == 2);
        REQUIRE(sol_25.period_height == Catch::Approx(0.40));
        REQUIRE(sol_25.passes_a == 1);
        REQUIRE(sol_25.passes_b == 2);
        REQUIRE(sol_25.pass_height_a == Catch::Approx(0.10));
        REQUIRE(sol_25.pass_height_b == Catch::Approx(0.15));

        const std::vector<double> ratios_20(band_heights.size(), 0.20);
        const LocalZCycleSolution sol_20 = LocalZCycleSolver::solve(input, band_heights, ratios_20);
        REQUIRE(sol_20.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_20.period_layers == 3);
        REQUIRE(sol_20.period_height == Catch::Approx(0.60));
        REQUIRE(sol_20.passes_a == 1);
        REQUIRE(sol_20.passes_b == 2);
        REQUIRE(sol_20.pass_height_a == Catch::Approx(0.12));
        REQUIRE(sol_20.pass_height_b == Catch::Approx(0.24));

        double fixed_ratio_a = 0.0;
        REQUIRE(resolve_fixed_cadence_ratio(0.12, 0.0, band_heights.front(), fixed_ratio_a) ==
                LocalZCadenceKind::FixedCadenceValid);
        REQUIRE(fixed_ratio_a == Catch::Approx(0.60));
    }

    SECTION("0.2mm grid layers on 0.10mm grid solve multi-period cycles and catch invalid safe height")
    {
        const double nozzle = 0.2;
        REQUIRE(adaptive_layer_band_size(nozzle, min_nozzle, grid_lh) == 1);
        const AdaptiveLayerHeightRange range = adaptive_layer_height_range(nozzle);

        LocalZCycleInput input;
        input.base_layer_height       = grid_lh;
        input.nozzle_min_layer_height = range.min_height;
        input.nozzle_max_layer_height = range.max_height;
        input.safe_local_layer_height = safe_local_h;
        input.ratio_a                 = 0.35;
        input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE(sol.period_layers == 4);
        REQUIRE(sol.period_height == Catch::Approx(0.40));
        REQUIRE(sol.passes_a == 1);
        REQUIRE(sol.passes_b == 2);
        REQUIRE(sol.pass_height_a == Catch::Approx(0.14));
        REQUIRE(sol.pass_height_b == Catch::Approx(0.13));

        input.safe_local_layer_height = 0.16;
        REQUIRE(LocalZCycleSolver::solve(input).status == LocalZCycleStatus::ConfigInvalid);
    }

    SECTION("0.6mm and 0.8mm bands solve on their respective band ladders")
    {
        {
            const double nozzle = 0.6;
            const size_t band_size = adaptive_layer_band_size(nozzle, min_nozzle, grid_lh);
            REQUIRE(band_size == 3);
            const AdaptiveLayerHeightRange range = adaptive_layer_height_range(nozzle);
            const std::vector<AdaptiveLayerBand> bands = build_adaptive_layer_bands(grid_heights, band_size, range);
            REQUIRE(!bands.empty());

            LocalZCycleInput input;
            input.base_layer_height       = bands.front().merged_height;
            input.nozzle_min_layer_height = range.min_height;
            input.nozzle_max_layer_height = range.max_height;
            input.safe_local_layer_height = safe_local_h;
            input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

            input.ratio_a = 0.40;
            const LocalZCycleSolution sol_40 = LocalZCycleSolver::solve(input);
            REQUIRE(sol_40.status == LocalZCycleStatus::Solved);
            REQUIRE(sol_40.used_single_layer_fast_path);
            REQUIRE(sol_40.period_layers == 1);
            REQUIRE(sol_40.pass_height_a == Catch::Approx(0.12));
            REQUIRE(sol_40.pass_height_b == Catch::Approx(0.18));

            input.ratio_a = 0.20;
            const LocalZCycleSolution sol_20 = LocalZCycleSolver::solve(input);
            REQUIRE(sol_20.status == LocalZCycleStatus::Solved);
            REQUIRE(sol_20.period_layers == 2);
            REQUIRE(sol_20.period_height == Catch::Approx(0.60));
            REQUIRE(sol_20.passes_a == 1);
            REQUIRE(sol_20.passes_b == 2);
            REQUIRE(sol_20.pass_height_a == Catch::Approx(0.12));
            REQUIRE(sol_20.pass_height_b == Catch::Approx(0.24));
        }

        {
            const double nozzle = 0.8;
            const size_t band_size = adaptive_layer_band_size(nozzle, min_nozzle, grid_lh);
            REQUIRE(band_size == 4);
            const AdaptiveLayerHeightRange range = adaptive_layer_height_range(nozzle);
            const std::vector<AdaptiveLayerBand> bands = build_adaptive_layer_bands(grid_heights, band_size, range);
            REQUIRE(!bands.empty());

            LocalZCycleInput input;
            input.base_layer_height       = bands.front().merged_height;
            input.nozzle_min_layer_height = range.min_height;
            input.nozzle_max_layer_height = range.max_height;
            input.safe_local_layer_height = safe_local_h;
            input.ratio_a                 = 0.50;
            input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

            const LocalZCycleSolution sol_50 = LocalZCycleSolver::solve(input);
            REQUIRE(sol_50.status == LocalZCycleStatus::Solved);
            REQUIRE(sol_50.used_single_layer_fast_path);
            REQUIRE(sol_50.period_layers == 1);
            REQUIRE(sol_50.pass_height_a == Catch::Approx(0.20));
            REQUIRE(sol_50.pass_height_b == Catch::Approx(0.20));
        }
    }
}

TEST_CASE("LocalZCycleSolver: Mode A base-grid stepping and Mode B continuous stepping", "[LocalZCycleSolver]")
{
    SECTION("Base-grid subdivision and step height follow multi-diameter anchor")
    {
        REQUIRE(local_z_base_grid_subdivision(0.2) == 1);
        REQUIRE(local_z_base_grid_subdivision(0.4) == 2);
        REQUIRE(local_z_base_grid_subdivision(0.6) == 3);
        REQUIRE(local_z_base_grid_subdivision(0.8) == 4);

        REQUIRE(local_z_base_grid_step_height(0.4, 0.20) == Catch::Approx(0.10));
        REQUIRE(local_z_base_grid_step_height(0.4, 0.16) == Catch::Approx(0.08));
        REQUIRE(local_z_base_grid_step_height(0.6, 0.30) == Catch::Approx(0.10));
        REQUIRE(local_z_base_grid_step_height(0.8, 0.40) == Catch::Approx(0.10));
    }

    SECTION("Mode A solve_stepped uses fine base steps across single-diameter layers")
    {
        LocalZCycleInput input;
        input.base_layer_height       = 0.20;
        input.nozzle_min_layer_height = 0.08;
        input.nozzle_max_layer_height = 0.28;
        input.safe_local_layer_height = 0.10;
        input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

        const int                 sub = local_z_base_grid_subdivision(0.4);
        const std::vector<double> steps_010(8, local_z_base_grid_step_height(0.4, 0.20));

        const LocalZCycleSolution sol_50 =
            LocalZCycleSolver::solve_stepped(input, steps_010, std::vector<double>(8, 0.50), sub);
        REQUIRE(sol_50.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_50.used_single_layer_fast_path);
        REQUIRE(sol_50.period_layers == 2);
        REQUIRE(sol_50.period_height == Catch::Approx(0.20));

        const LocalZCycleSolution sol_35 =
            LocalZCycleSolver::solve_stepped(input, steps_010, std::vector<double>(8, 0.35), sub);
        REQUIRE(sol_35.status == LocalZCycleStatus::Solved);
        REQUIRE(!sol_35.used_single_layer_fast_path);
        REQUIRE(sol_35.period_layers == 3);
        REQUIRE(sol_35.period_height == Catch::Approx(0.30));
        REQUIRE(sol_35.passes_a == 1);
        REQUIRE(sol_35.passes_b == 1);
        REQUIRE(sol_35.pass_height_a == Catch::Approx(0.105));
        REQUIRE(sol_35.pass_height_b == Catch::Approx(0.195));

        const LocalZCycleSolution sol_20 =
            LocalZCycleSolver::solve_stepped(input, steps_010, std::vector<double>(8, 0.20), sub);
        REQUIRE(sol_20.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_20.period_layers == 5);
        REQUIRE(sol_20.period_height == Catch::Approx(0.50));
        REQUIRE(sol_20.passes_a == 1);
        REQUIRE(sol_20.passes_b == 2);
        REQUIRE(sol_20.pass_height_a == Catch::Approx(0.100));
        REQUIRE(sol_20.pass_height_b == Catch::Approx(0.200));

        input.safe_local_layer_height = 0.0;
        const LocalZCycleSolution sol_0_80 =
            LocalZCycleSolver::solve_stepped(input, steps_010, std::vector<double>(8, 0.80), sub);
        REQUIRE(sol_0_80.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_0_80.used_single_layer_fast_path);
        REQUIRE(sol_0_80.period_layers == 2);
        REQUIRE(sol_0_80.period_height == Catch::Approx(0.20));
        REQUIRE(sol_0_80.pass_height_a == Catch::Approx(0.16));
        REQUIRE(sol_0_80.pass_height_b == Catch::Approx(0.04));

        // 0.4mm @ 0.16mm layer height -> step = 0.08mm; 35/65 -> 4 steps = 0.32mm
        input.base_layer_height       = 0.16;
        input.safe_local_layer_height = 0.10;
        const std::vector<double> steps_008(8, local_z_base_grid_step_height(0.4, 0.16));
        const LocalZCycleSolution sol_016_35 =
            LocalZCycleSolver::solve_stepped(input, steps_008, std::vector<double>(8, 0.35), sub);
        REQUIRE(sol_016_35.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_016_35.period_layers == 4);
        REQUIRE(sol_016_35.period_height == Catch::Approx(0.32));

        // 0.6mm @ 0.30mm layer height -> sub = 3, step = 0.10mm; 25/75 -> 5 steps = 0.50mm (0.125A + 0.375B)
        LocalZCycleInput input_06;
        input_06.base_layer_height       = 0.30;
        input_06.nozzle_min_layer_height = 0.12;
        input_06.nozzle_max_layer_height = 0.42;
        input_06.safe_local_layer_height = 0.10;
        input_06.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;
        const int sub_06 = local_z_base_grid_subdivision(0.6);
        const std::vector<double> steps_06(12, local_z_base_grid_step_height(0.6, 0.30));
        const LocalZCycleSolution sol_06_25 =
            LocalZCycleSolver::solve_stepped(input_06, steps_06, std::vector<double>(12, 0.25), sub_06);
        REQUIRE(sol_06_25.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_06_25.period_layers == 5);
        REQUIRE(sol_06_25.period_height == Catch::Approx(0.50));
        REQUIRE(sol_06_25.passes_a == 1);
        REQUIRE(sol_06_25.passes_b == 1);
        REQUIRE(sol_06_25.pass_height_a == Catch::Approx(0.125));
        REQUIRE(sol_06_25.pass_height_b == Catch::Approx(0.375));
    }

    SECTION("Mode B solve_continuous finds exact closed-form min cycle and absorbs slivers")
    {
        LocalZCycleInput input;
        input.base_layer_height       = 0.20;
        input.nozzle_min_layer_height = 0.08;
        input.nozzle_max_layer_height = 0.28;
        input.safe_local_layer_height = 0.10;
        input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

        input.ratio_a = 0.50;
        const LocalZCycleSolution sol_50 = LocalZCycleSolver::solve_continuous(input, 0.80, 0.80);
        REQUIRE(sol_50.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_50.used_single_layer_fast_path);
        REQUIRE(sol_50.period_height == Catch::Approx(0.20));

        input.ratio_a = 0.35;
        const LocalZCycleSolution sol_35 = LocalZCycleSolver::solve_continuous(input, 0.80, 0.80);
        REQUIRE(sol_35.status == LocalZCycleStatus::Solved);
        REQUIRE(!sol_35.used_single_layer_fast_path);
        REQUIRE(sol_35.period_height == Catch::Approx(0.10 / 0.35));
        REQUIRE(sol_35.passes_a == 1);
        REQUIRE(sol_35.passes_b == 1);
        REQUIRE(sol_35.pass_height_a == Catch::Approx(0.10));
        REQUIRE(sol_35.pass_height_b == Catch::Approx(0.10 / 0.35 - 0.10));

        input.ratio_a = 0.22;
        const LocalZCycleSolution sol_22 = LocalZCycleSolver::solve_continuous(input, 0.80, 0.80);
        REQUIRE(sol_22.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_22.period_height == Catch::Approx(0.10 / 0.22));
        REQUIRE(sol_22.passes_a == 1);
        REQUIRE(sol_22.passes_b == 2);
        REQUIRE(sol_22.pass_height_a == Catch::Approx(0.10));
        REQUIRE(sol_22.pass_height_b == Catch::Approx((0.10 / 0.22 - 0.10) / 2.0));

        // 0.2mm nozzle dead-zone jump: 0.10 / 0.35 = 0.2857 -> B = 0.1857 > 0.14 max -> B needs 2x0.10 -> H = 0.20 / 0.65 = 0.3077
        LocalZCycleInput input_02;
        input_02.base_layer_height       = 0.10;
        input_02.nozzle_min_layer_height = 0.04;
        input_02.nozzle_max_layer_height = 0.14;
        input_02.safe_local_layer_height = 0.10;
        input_02.ratio_a                 = 0.35;
        const LocalZCycleSolution sol_02_35 = LocalZCycleSolver::solve_continuous(input_02, 0.40, 0.40);
        REQUIRE(sol_02_35.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_02_35.period_height == Catch::Approx(0.20 / 0.65));
        REQUIRE(sol_02_35.passes_a == 1);
        REQUIRE(sol_02_35.passes_b == 2);
        REQUIRE(sol_02_35.pass_height_a == Catch::Approx((0.20 / 0.65) * 0.35));
        REQUIRE(sol_02_35.pass_height_b == Catch::Approx(0.10));

        // Exact height sliver stretch test
        input.ratio_a = 0.35;
        const LocalZCycleSolution sol_exact = LocalZCycleSolver::solve_continuous_exact_height(input, 0.31);
        REQUIRE(sol_exact.status == LocalZCycleStatus::Solved);
        REQUIRE(sol_exact.period_height == Catch::Approx(0.31));
        REQUIRE(sol_exact.passes_a == 1);
        REQUIRE(sol_exact.passes_b == 1);
        REQUIRE(sol_exact.pass_height_a == Catch::Approx(0.1085));
        REQUIRE(sol_exact.pass_height_b == Catch::Approx(0.2015));
    }
}

TEST_CASE("LocalZCycleSolver: dynamic flip threshold places thinner component on top outside [X, 100%-X]", "[LocalZCycleSolver]")
{
    LocalZCycleInput input;
    input.base_layer_height       = 0.20;
    input.nozzle_min_layer_height = 0.08;
    input.nozzle_max_layer_height = 0.28;
    input.safe_local_layer_height = 0.10;
    input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

    // 1) X = 0%: feature disabled, always keeps default_start_with_a
    for (double p : { 0.20, 0.50, 0.80 }) {
        input.ratio_a = p;
        const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
        REQUIRE(sol.status == LocalZCycleStatus::Solved);
        REQUIRE_FALSE(LocalZCycleSolver::resolve_cycle_start_with_a(sol, false, 0.0));
        REQUIRE(LocalZCycleSolver::resolve_cycle_start_with_a(sol, true, 0.0));
    }

    // 2) X = 50%: dynamic flip active everywhere (thicker bottom, thinner top; exact 50% keeps default)
    {
        input.ratio_a = 0.20; // k=3, passes_a=1 (0.12), passes_b=2 (2x0.24) -> A is thinner -> B bottom, A top
        const LocalZCycleSolution sol_20 = LocalZCycleSolver::solve(input);
        REQUIRE(sol_20.status == LocalZCycleStatus::Solved);
        const bool start_a_20 = LocalZCycleSolver::resolve_cycle_start_with_a(sol_20, true, 50.0);
        REQUIRE_FALSE(start_a_20);
        const auto passes_20 = LocalZCycleSolver::build_cycle_passes(sol_20, 0.0, sol_20.period_height, start_a_20);
        REQUIRE(passes_20.back().is_component_a);

        input.ratio_a = 0.80; // A is thicker (2x0.24), B is thinner (0.12) -> A bottom, B top
        const LocalZCycleSolution sol_80 = LocalZCycleSolver::solve(input);
        REQUIRE(sol_80.status == LocalZCycleStatus::Solved);
        const bool start_a_80 = LocalZCycleSolver::resolve_cycle_start_with_a(sol_80, false, 50.0);
        REQUIRE(start_a_80);
        const auto passes_80 = LocalZCycleSolver::build_cycle_passes(sol_80, 0.0, sol_80.period_height, start_a_80);
        REQUIRE_FALSE(passes_80.back().is_component_a);

        input.ratio_a = 0.50; // exact 50/50 keeps default
        const LocalZCycleSolution sol_50 = LocalZCycleSolver::solve(input);
        REQUIRE(sol_50.status == LocalZCycleStatus::Solved);
        REQUIRE_FALSE(LocalZCycleSolver::resolve_cycle_start_with_a(sol_50, false, 50.0));
        REQUIRE(LocalZCycleSolver::resolve_cycle_start_with_a(sol_50, true, 50.0));
    }

    // 3) X = 25%: keeps default inside [25%, 75%] (boundaries included), flips outside (< 25% or > 75%)
    {
        for (double p : { 0.25, 0.50, 0.75 }) {
            input.ratio_a = p;
            const LocalZCycleSolution sol = LocalZCycleSolver::solve(input);
            REQUIRE(sol.status == LocalZCycleStatus::Solved);
            REQUIRE_FALSE(LocalZCycleSolver::resolve_cycle_start_with_a(sol, false, 25.0));
            REQUIRE(LocalZCycleSolver::resolve_cycle_start_with_a(sol, true, 25.0));
        }

        input.ratio_a = 0.20;
        const LocalZCycleSolution sol_low = LocalZCycleSolver::solve(input);
        REQUIRE(sol_low.status == LocalZCycleStatus::Solved);
        REQUIRE_FALSE(LocalZCycleSolver::resolve_cycle_start_with_a(sol_low, true, 25.0));

        input.ratio_a = 0.80;
        const LocalZCycleSolution sol_high = LocalZCycleSolver::solve(input);
        REQUIRE(sol_high.status == LocalZCycleStatus::Solved);
        REQUIRE(LocalZCycleSolver::resolve_cycle_start_with_a(sol_high, false, 25.0));
    }
}
