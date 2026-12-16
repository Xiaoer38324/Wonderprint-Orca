#pragma once
#ifndef slic3r_LocalZCycleSolver_hpp_
#define slic3r_LocalZCycleSolver_hpp_

#include <vector>

namespace Slic3r {

class PrintConfig;

struct NozzleLayerHeightBounds
{
    double min_height { 0.08 };
    double max_height { 0.28 };
};

NozzleLayerHeightBounds nozzle_layer_height_bounds_from_values(double nozzle_diameter,
                                                               double configured_min,
                                                               double configured_max);

NozzleLayerHeightBounds nozzle_layer_height_bounds(const PrintConfig &print_config,
                                                   unsigned int       component_a,
                                                   unsigned int       component_b,
                                                   bool               multi_diameter = false);

enum class LocalZCadenceKind {
    AutoGradient,
    FixedCadenceValid,
    FixedCadenceInvalid,
};

LocalZCadenceKind resolve_fixed_cadence_ratio(double  preferred_a,
                                              double  preferred_b,
                                              double  base_layer_height,
                                              double &out_ratio_a);

int    local_z_base_grid_subdivision(double nozzle_diameter);
double local_z_base_grid_step_height(double nozzle_diameter, double nominal_layer_height);

struct LocalZCycleInput
{
    double base_layer_height { 0.2 };
    double ratio_a { 0.5 };
    double nozzle_min_layer_height { 0.08 };
    double nozzle_max_layer_height { 0.28 };
    double safe_local_layer_height { 0.1 };
    int    max_period_layers { 4 };
};

enum class LocalZCycleStatus {
    Solved,
    ConfigInvalid,
    NoSolutionWithinMaxPeriod,
};

struct LocalZCycleSolution
{
    LocalZCycleStatus status { LocalZCycleStatus::NoSolutionWithinMaxPeriod };
    int               period_layers { 0 };
    double            period_height { 0.0 };
    double            resolved_ratio_a { 0.0 };
    int               passes_a { 0 };
    int               passes_b { 0 };
    double            pass_height_a { 0.0 };
    double            pass_height_b { 0.0 };
    double            effective_h_min { 0.0 };
    double            effective_h_max { 0.0 };
    bool              used_single_layer_fast_path { false };
};

struct LocalZCyclePass
{
    bool   is_component_a { false };
    double z_lo { 0.0 };
    double z_hi { 0.0 };
    double height { 0.0 };
};

class LocalZCycleSolver
{
public:
    static constexpr int    kDefaultMaxPeriodLayers = 4;
    static constexpr double kHeightEpsilon          = 1e-6;

    // When safe_local_layer_height == 0, ignore nozzle_min_layer_height and return 0.0 (unconstrained min thickness).
    static double effective_min_layer_height(double safe_local_layer_height, double nozzle_min_layer_height);

    static LocalZCycleSolution solve(const LocalZCycleInput &input);
    static LocalZCycleSolution solve(const LocalZCycleInput &input, const std::vector<double> &layer_heights);
    static LocalZCycleSolution solve(const LocalZCycleInput    &input,
                                     const std::vector<double> &layer_heights,
                                     const std::vector<double> &layer_ratios_a);

    // Mode A (Base-Grid Stepping): tries nominal_steps first (1 nominal layer fast path), then searches
    // upward in fine base-grid steps (step_heights) up to max_period_layers * nominal_steps.
    static LocalZCycleSolution solve_stepped(const LocalZCycleInput    &input,
                                             const std::vector<double> &step_heights,
                                             const std::vector<double> &step_ratios_a,
                                             int                        nominal_steps);

    // Mode B (Continuous Stepping): tries 1 nominal layer first, then solves the exact closed-form
    // continuous minimum valid cycle height flush against effective h_min (within min(max_period_height, avail_height)).
    static LocalZCycleSolution solve_continuous(const LocalZCycleInput &input,
                                                double                  max_period_height,
                                                double                  avail_height);

    // Exact-height solvability check for Mode B top-of-span sliver absorption.
    static LocalZCycleSolution solve_continuous_exact_height(const LocalZCycleInput &input,
                                                             double                  exact_period_height);

    // Resolve whether component A should be printed on the bottom (start_with_a) for a solved cycle.
    // flip_threshold_percent in [0, 50]: keeps default_start_with_a inside [X, 100% - X];
    // outside that range (minority share < X), places the thicker component on the bottom and thinner on top.
    static bool resolve_cycle_start_with_a(const LocalZCycleSolution &sol,
                                           bool                       default_start_with_a,
                                           double                     flip_threshold_percent);

    static std::vector<LocalZCyclePass> build_cycle_passes(const LocalZCycleSolution &sol,
                                                           double                     period_z_lo,
                                                           double                     period_z_hi,
                                                           bool                       start_with_a);
};

} // namespace Slic3r

#endif /* slic3r_LocalZCycleSolver_hpp_ */
