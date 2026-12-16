#include "LocalZCycleSolver.hpp"
#include "PrintConfig.hpp"

#include <algorithm>
#include <cmath>

namespace Slic3r {

namespace {

bool split_component(double total, double h_min, double h_max, int &out_n, double &out_h_sub)
{
    if (total < h_min - LocalZCycleSolver::kHeightEpsilon)
        return false;
    if (total <= h_max + LocalZCycleSolver::kHeightEpsilon) {
        out_n     = 1;
        out_h_sub = total;
        return true;
    }

    int n = std::max(2, int(std::ceil((total - LocalZCycleSolver::kHeightEpsilon) / h_max)));
    while (total / double(n) > h_max + LocalZCycleSolver::kHeightEpsilon)
        ++n;

    const double h_sub = total / double(n);
    // Dead-zone hole check: e.g. total in (h_max, 2 * h_min) yields h_sub < h_min.
    if (h_sub < h_min - LocalZCycleSolver::kHeightEpsilon)
        return false;

    out_n     = n;
    out_h_sub = h_sub;
    return true;
}

} // namespace

NozzleLayerHeightBounds nozzle_layer_height_bounds_from_values(double nozzle_diameter,
                                                               double configured_min,
                                                               double configured_max)
{
    const double d     = nozzle_diameter > LocalZCycleSolver::kHeightEpsilon ? nozzle_diameter : 0.4;
    const double min_h = configured_min > LocalZCycleSolver::kHeightEpsilon ? configured_min : (0.2 * d);
    const double max_h = configured_max > LocalZCycleSolver::kHeightEpsilon ? configured_max : (0.7 * d);
    return { min_h, max_h };
}

NozzleLayerHeightBounds nozzle_layer_height_bounds(const PrintConfig &print_config,
                                                   unsigned int       component_a,
                                                   unsigned int       component_b,
                                                   bool               multi_diameter)
{
    const bool use_diameter_derived = multi_diameter ||
                                      multi_nozzle_diameter_mode_enabled(print_config) ||
                                      multi_nozzle_ams_mode_enabled(print_config);
    auto bounds_for_component = [&print_config, use_diameter_derived](unsigned int component) {
        const size_t idx      = component > 0 ? size_t(component - 1) : 0;
        const double nozzle_d = double(nozzle_diameter_for_filament(print_config, component));
        if (use_diameter_derived)
            return nozzle_layer_height_bounds_from_values(nozzle_d, 0.0, 0.0);
        const double cfg_min = print_config.min_layer_height.get_at(idx);
        const double cfg_max = print_config.max_layer_height.get_at(idx);
        return nozzle_layer_height_bounds_from_values(nozzle_d, cfg_min, cfg_max);
    };

    const NozzleLayerHeightBounds bounds_a = bounds_for_component(component_a);
    const NozzleLayerHeightBounds bounds_b = bounds_for_component(component_b);
    return {
        std::max(bounds_a.min_height, bounds_b.min_height),
        std::min(bounds_a.max_height, bounds_b.max_height),
    };
}

LocalZCadenceKind resolve_fixed_cadence_ratio(double  preferred_a,
                                              double  preferred_b,
                                              double  base_layer_height,
                                              double &out_ratio_a)
{
    const bool has_a = preferred_a > LocalZCycleSolver::kHeightEpsilon;
    const bool has_b = preferred_b > LocalZCycleSolver::kHeightEpsilon;
    if (!has_a && !has_b)
        return LocalZCadenceKind::AutoGradient;

    if (has_a && has_b) {
        out_ratio_a = preferred_a / (preferred_a + preferred_b);
        return LocalZCadenceKind::FixedCadenceValid;
    }

    if (base_layer_height <= LocalZCycleSolver::kHeightEpsilon)
        return LocalZCadenceKind::FixedCadenceInvalid;

    if (has_a) {
        if (preferred_a < base_layer_height - LocalZCycleSolver::kHeightEpsilon) {
            out_ratio_a = preferred_a / base_layer_height;
            return LocalZCadenceKind::FixedCadenceValid;
        }
        return LocalZCadenceKind::FixedCadenceInvalid;
    }

    if (preferred_b < base_layer_height - LocalZCycleSolver::kHeightEpsilon) {
        out_ratio_a = 1.0 - preferred_b / base_layer_height;
        return LocalZCadenceKind::FixedCadenceValid;
    }
    return LocalZCadenceKind::FixedCadenceInvalid;
}

int local_z_base_grid_subdivision(double nozzle_diameter)
{
    const double d      = (nozzle_diameter > LocalZCycleSolver::kHeightEpsilon) ? nozzle_diameter : 0.4;
    const double anchor = std::min(d, 0.2);
    return std::max(1, int(d / anchor + 0.5));
}

double local_z_base_grid_step_height(double nozzle_diameter, double nominal_layer_height)
{
    return nominal_layer_height / double(local_z_base_grid_subdivision(nozzle_diameter));
}

double LocalZCycleSolver::effective_min_layer_height(double safe_local_layer_height, double nozzle_min_layer_height)
{
    if (safe_local_layer_height <= kHeightEpsilon)
        return 0.0;
    return std::max(safe_local_layer_height, nozzle_min_layer_height);
}

LocalZCycleSolution LocalZCycleSolver::solve(const LocalZCycleInput &input)
{
    const int k_max = std::max(1, input.max_period_layers);
    std::vector<double> layer_heights(size_t(k_max), input.base_layer_height);
    return solve(input, layer_heights);
}

LocalZCycleSolution LocalZCycleSolver::solve(const LocalZCycleInput &input, const std::vector<double> &layer_heights)
{
    std::vector<double> layer_ratios_a(layer_heights.size(), input.ratio_a);
    return solve(input, layer_heights, layer_ratios_a);
}

LocalZCycleSolution LocalZCycleSolver::solve(const LocalZCycleInput    &input,
                                             const std::vector<double> &layer_heights,
                                             const std::vector<double> &layer_ratios_a)
{
    LocalZCycleSolution sol;
    const double h_min = effective_min_layer_height(input.safe_local_layer_height, input.nozzle_min_layer_height);
    const double h_max = input.nozzle_max_layer_height;
    sol.effective_h_min = h_min;
    sol.effective_h_max = h_max;

    if (input.safe_local_layer_height < -kHeightEpsilon || h_max <= kHeightEpsilon || h_min > h_max + kHeightEpsilon) {
        sol.status = LocalZCycleStatus::ConfigInvalid;
        return sol;
    }

    const double pass_floor = (h_min > kHeightEpsilon) ? h_min : 1e-4;

    const size_t avail_layers = std::min(layer_heights.size(), layer_ratios_a.size());
    if (avail_layers == 0) {
        sol.status = LocalZCycleStatus::NoSolutionWithinMaxPeriod;
        return sol;
    }

    // Fast path for k = 1 single-layer split.
    const double h1 = layer_heights.front();
    const double p1 = layer_ratios_a.front();
    if (h1 > kHeightEpsilon && p1 > kHeightEpsilon && p1 < 1.0 - kHeightEpsilon) {
        const double h_a = p1 * h1;
        const double h_b = h1 - h_a;
        if (h_a >= pass_floor - kHeightEpsilon && h_a <= h_max + kHeightEpsilon &&
            h_b >= pass_floor - kHeightEpsilon && h_b <= h_max + kHeightEpsilon) {
            sol.status                      = LocalZCycleStatus::Solved;
            sol.period_layers               = 1;
            sol.period_height               = h1;
            sol.resolved_ratio_a            = p1;
            sol.passes_a                    = 1;
            sol.passes_b                    = 1;
            sol.pass_height_a               = h_a;
            sol.pass_height_b               = h_b;
            sol.used_single_layer_fast_path = true;
            return sol;
        }
    }

    const int max_k = std::min<int>(std::max(1, input.max_period_layers), int(avail_layers));
    double period_h           = 0.0;
    double weighted_ratio_sum = 0.0;
    for (int k = 1; k <= max_k; ++k) {
        const double lh = layer_heights[size_t(k - 1)];
        if (lh <= kHeightEpsilon)
            break;
        period_h += lh;
        weighted_ratio_sum += lh * std::clamp(layer_ratios_a[size_t(k - 1)], 0.0, 1.0);

        const double p_k = weighted_ratio_sum / period_h;
        if (p_k <= kHeightEpsilon || p_k >= 1.0 - kHeightEpsilon)
            continue;

        const double t_a = p_k * period_h;
        const double t_b = period_h - t_a;
        int    n_a     = 0;
        int    n_b     = 0;
        double h_a_sub = 0.0;
        double h_b_sub = 0.0;
        if (split_component(t_a, pass_floor, h_max, n_a, h_a_sub) &&
            split_component(t_b, pass_floor, h_max, n_b, h_b_sub)) {
            sol.status                      = LocalZCycleStatus::Solved;
            sol.period_layers               = k;
            sol.period_height               = period_h;
            sol.resolved_ratio_a            = p_k;
            sol.passes_a                    = n_a;
            sol.passes_b                    = n_b;
            sol.pass_height_a               = h_a_sub;
            sol.pass_height_b               = h_b_sub;
            sol.used_single_layer_fast_path = (k == 1 && n_a == 1 && n_b == 1);
            return sol;
        }
    }

    sol.status = LocalZCycleStatus::NoSolutionWithinMaxPeriod;
    return sol;
}

LocalZCycleSolution LocalZCycleSolver::solve_stepped(const LocalZCycleInput    &input,
                                                     const std::vector<double> &step_heights,
                                                     const std::vector<double> &step_ratios_a,
                                                     int                        nominal_steps)
{
    LocalZCycleSolution sol;
    const double h_min = effective_min_layer_height(input.safe_local_layer_height, input.nozzle_min_layer_height);
    const double h_max = input.nozzle_max_layer_height;
    sol.effective_h_min = h_min;
    sol.effective_h_max = h_max;

    if (input.safe_local_layer_height < -kHeightEpsilon || h_max <= kHeightEpsilon || h_min > h_max + kHeightEpsilon) {
        sol.status = LocalZCycleStatus::ConfigInvalid;
        return sol;
    }

    const double pass_floor = (h_min > kHeightEpsilon) ? h_min : 1e-4;
    const int    nom        = std::max(1, nominal_steps);
    const size_t avail      = std::min(step_heights.size(), step_ratios_a.size());
    if (avail == 0) {
        sol.status = LocalZCycleStatus::NoSolutionWithinMaxPeriod;
        return sol;
    }

    // Fast path: 1 nominal layer (nom base steps) with a single 1+1 split.
    if (avail >= size_t(nom)) {
        double h_nom     = 0.0;
        double w_nom_sum = 0.0;
        bool   ok_nom    = true;
        for (int i = 0; i < nom; ++i) {
            const double sh = step_heights[size_t(i)];
            if (sh <= kHeightEpsilon) {
                ok_nom = false;
                break;
            }
            h_nom += sh;
            w_nom_sum += sh * std::clamp(step_ratios_a[size_t(i)], 0.0, 1.0);
        }
        if (ok_nom && h_nom > kHeightEpsilon) {
            const double p_nom = w_nom_sum / h_nom;
            if (p_nom > kHeightEpsilon && p_nom < 1.0 - kHeightEpsilon) {
                const double h_a = p_nom * h_nom;
                const double h_b = h_nom - h_a;
                if (h_a >= pass_floor - kHeightEpsilon && h_a <= h_max + kHeightEpsilon &&
                    h_b >= pass_floor - kHeightEpsilon && h_b <= h_max + kHeightEpsilon) {
                    sol.status                      = LocalZCycleStatus::Solved;
                    sol.period_layers               = nom;
                    sol.period_height               = h_nom;
                    sol.resolved_ratio_a            = p_nom;
                    sol.passes_a                    = 1;
                    sol.passes_b                    = 1;
                    sol.pass_height_a               = h_a;
                    sol.pass_height_b               = h_b;
                    sol.used_single_layer_fast_path = true;
                    return sol;
                }
            }
        }
    }

    const int max_k = std::min<int>(int(avail), std::max(1, input.max_period_layers) * nom);
    double period_h           = 0.0;
    double weighted_ratio_sum = 0.0;
    for (int k = 1; k <= max_k; ++k) {
        const double sh = step_heights[size_t(k - 1)];
        if (sh <= kHeightEpsilon)
            break;
        period_h += sh;
        weighted_ratio_sum += sh * std::clamp(step_ratios_a[size_t(k - 1)], 0.0, 1.0);

        if (k < nom)
            continue;

        const double p_k = weighted_ratio_sum / period_h;
        if (p_k <= kHeightEpsilon || p_k >= 1.0 - kHeightEpsilon)
            continue;

        const double t_a = p_k * period_h;
        const double t_b = period_h - t_a;
        int    n_a     = 0;
        int    n_b     = 0;
        double h_a_sub = 0.0;
        double h_b_sub = 0.0;
        if (split_component(t_a, pass_floor, h_max, n_a, h_a_sub) &&
            split_component(t_b, pass_floor, h_max, n_b, h_b_sub)) {
            sol.status                      = LocalZCycleStatus::Solved;
            sol.period_layers               = k;
            sol.period_height               = period_h;
            sol.resolved_ratio_a            = p_k;
            sol.passes_a                    = n_a;
            sol.passes_b                    = n_b;
            sol.pass_height_a               = h_a_sub;
            sol.pass_height_b               = h_b_sub;
            sol.used_single_layer_fast_path = (k == nom && n_a == 1 && n_b == 1);
            return sol;
        }
    }

    sol.status = LocalZCycleStatus::NoSolutionWithinMaxPeriod;
    return sol;
}

LocalZCycleSolution LocalZCycleSolver::solve_continuous(const LocalZCycleInput &input,
                                                        double                  max_period_height,
                                                        double                  avail_height)
{
    LocalZCycleSolution sol;
    const double h_min = effective_min_layer_height(input.safe_local_layer_height, input.nozzle_min_layer_height);
    const double h_max = input.nozzle_max_layer_height;
    sol.effective_h_min = h_min;
    sol.effective_h_max = h_max;

    if (input.safe_local_layer_height < -kHeightEpsilon || h_max <= kHeightEpsilon || h_min > h_max + kHeightEpsilon) {
        sol.status = LocalZCycleStatus::ConfigInvalid;
        return sol;
    }

    const double pass_floor = (h_min > kHeightEpsilon) ? h_min : 1e-4;
    const double p          = std::clamp(input.ratio_a, 0.0, 1.0);
    const double q          = 1.0 - p;
    const double h_limit    = std::min(max_period_height, avail_height);
    if (p <= kHeightEpsilon || q <= kHeightEpsilon || h_limit <= kHeightEpsilon) {
        sol.status = LocalZCycleStatus::NoSolutionWithinMaxPeriod;
        return sol;
    }

    // Fast path: 1 nominal layer if it already accommodates both components cleanly.
    const double h_nom = input.base_layer_height;
    if (h_nom > kHeightEpsilon && h_nom <= h_limit + 1e-4) {
        const double h_a = p * h_nom;
        const double h_b = h_nom - h_a;
        if (h_a >= pass_floor - kHeightEpsilon && h_a <= h_max + kHeightEpsilon &&
            h_b >= pass_floor - kHeightEpsilon && h_b <= h_max + kHeightEpsilon) {
            sol.status                      = LocalZCycleStatus::Solved;
            sol.period_layers               = 1;
            sol.period_height               = h_nom;
            sol.resolved_ratio_a            = p;
            sol.passes_a                    = 1;
            sol.passes_b                    = 1;
            sol.pass_height_a               = h_a;
            sol.pass_height_b               = h_b;
            sol.used_single_layer_fast_path = true;
            return sol;
        }
    }

    const int max_na = std::max(1, int(std::ceil((p * h_limit - kHeightEpsilon) / h_max)) + 1);
    const int max_nb = std::max(1, int(std::ceil((q * h_limit - kHeightEpsilon) / h_max)) + 1);

    bool   found   = false;
    double best_h  = 0.0;
    int    best_na = 0;
    int    best_nb = 0;

    for (int n_a = 1; n_a <= max_na; ++n_a) {
        for (int n_b = 1; n_b <= max_nb; ++n_b) {
            const double h_lo = std::max(double(n_a) * pass_floor / p, double(n_b) * pass_floor / q);
            const double h_hi = std::min({ double(n_a) * h_max / p, double(n_b) * h_max / q, h_limit });
            if (h_lo > h_hi + kHeightEpsilon)
                continue;
            const double h_cand = std::min(h_lo, h_hi);
            const bool better_h = !found || (h_cand < best_h - kHeightEpsilon);
            const bool tied_h   = found && (std::abs(h_cand - best_h) <= kHeightEpsilon) && ((n_a + n_b) < (best_na + best_nb));
            if (better_h || tied_h) {
                found   = true;
                best_h  = h_cand;
                best_na = n_a;
                best_nb = n_b;
            }
        }
    }

    if (!found || best_h <= kHeightEpsilon) {
        sol.status = LocalZCycleStatus::NoSolutionWithinMaxPeriod;
        return sol;
    }

    const double t_a = p * best_h;
    const double t_b = best_h - t_a;
    sol.status                      = LocalZCycleStatus::Solved;
    sol.period_height               = best_h;
    sol.period_layers               = std::max(1, int(std::lround(best_h / std::max(1e-4, h_nom))));
    sol.resolved_ratio_a            = p;
    sol.passes_a                    = best_na;
    sol.passes_b                    = best_nb;
    sol.pass_height_a               = t_a / double(best_na);
    sol.pass_height_b               = t_b / double(best_nb);
    sol.used_single_layer_fast_path = false;
    return sol;
}

LocalZCycleSolution LocalZCycleSolver::solve_continuous_exact_height(const LocalZCycleInput &input,
                                                                     double                  exact_period_height)
{
    LocalZCycleSolution sol;
    const double h_min = effective_min_layer_height(input.safe_local_layer_height, input.nozzle_min_layer_height);
    const double h_max = input.nozzle_max_layer_height;
    sol.effective_h_min = h_min;
    sol.effective_h_max = h_max;

    if (input.safe_local_layer_height < -kHeightEpsilon || h_max <= kHeightEpsilon || h_min > h_max + kHeightEpsilon) {
        sol.status = LocalZCycleStatus::ConfigInvalid;
        return sol;
    }

    const double pass_floor = (h_min > kHeightEpsilon) ? h_min : 1e-4;
    const double p          = std::clamp(input.ratio_a, 0.0, 1.0);
    if (p <= kHeightEpsilon || p >= 1.0 - kHeightEpsilon || exact_period_height <= kHeightEpsilon) {
        sol.status = LocalZCycleStatus::NoSolutionWithinMaxPeriod;
        return sol;
    }

    const double t_a = p * exact_period_height;
    const double t_b = exact_period_height - t_a;
    int    n_a     = 0;
    int    n_b     = 0;
    double h_a_sub = 0.0;
    double h_b_sub = 0.0;
    if (!split_component(t_a, pass_floor, h_max, n_a, h_a_sub) ||
        !split_component(t_b, pass_floor, h_max, n_b, h_b_sub)) {
        sol.status = LocalZCycleStatus::NoSolutionWithinMaxPeriod;
        return sol;
    }

    sol.status                      = LocalZCycleStatus::Solved;
    sol.period_height               = exact_period_height;
    sol.period_layers               = std::max(1, int(std::lround(exact_period_height / std::max(1e-4, input.base_layer_height))));
    sol.resolved_ratio_a            = p;
    sol.passes_a                    = n_a;
    sol.passes_b                    = n_b;
    sol.pass_height_a               = h_a_sub;
    sol.pass_height_b               = h_b_sub;
    sol.used_single_layer_fast_path = (n_a == 1 && n_b == 1 &&
                                       std::abs(exact_period_height - input.base_layer_height) <= 1e-4);
    return sol;
}

bool LocalZCycleSolver::resolve_cycle_start_with_a(const LocalZCycleSolution &sol,
                                                   bool                       default_start_with_a,
                                                   double                     flip_threshold_percent)
{
    const double threshold = std::clamp(flip_threshold_percent, 0.0, 50.0) * 0.01;
    if (threshold <= kHeightEpsilon)
        return default_start_with_a;

    const double p = std::clamp(sol.resolved_ratio_a, 0.0, 1.0);
    if (std::abs(p - 0.5) <= kHeightEpsilon)
        return default_start_with_a;

    const double minority_ratio = std::min(p, 1.0 - p);
    if (minority_ratio < threshold - kHeightEpsilon)
        return p > 0.5;

    return default_start_with_a;
}

std::vector<LocalZCyclePass> LocalZCycleSolver::build_cycle_passes(const LocalZCycleSolution &sol,
                                                                   double                     period_z_lo,
                                                                   double                     period_z_hi,
                                                                   bool                       start_with_a)
{
    std::vector<LocalZCyclePass> passes;
    if (sol.status != LocalZCycleStatus::Solved || sol.passes_a <= 0 || sol.passes_b <= 0)
        return passes;

    const int total_passes = sol.passes_a + sol.passes_b;
    passes.reserve(size_t(total_passes));

    auto append_group = [&passes](bool is_a, int count, double height) {
        for (int i = 0; i < count; ++i)
            passes.push_back(LocalZCyclePass{ is_a, 0.0, 0.0, height });
    };

    if (start_with_a) {
        append_group(true, sol.passes_a, sol.pass_height_a);
        append_group(false, sol.passes_b, sol.pass_height_b);
    } else {
        append_group(false, sol.passes_b, sol.pass_height_b);
        append_group(true, sol.passes_a, sol.pass_height_a);
    }

    double z_cursor = period_z_lo;
    for (size_t i = 0; i < passes.size(); ++i) {
        passes[i].z_lo = z_cursor;
        if (i + 1 == passes.size()) {
            passes[i].z_hi   = period_z_hi;
            passes[i].height = std::max(0.0, period_z_hi - z_cursor);
        } else {
            passes[i].z_hi = std::min(period_z_hi, z_cursor + passes[i].height);
            passes[i].height = std::max(0.0, passes[i].z_hi - passes[i].z_lo);
        }
        z_cursor = passes[i].z_hi;
    }

    return passes;
}

} // namespace Slic3r
