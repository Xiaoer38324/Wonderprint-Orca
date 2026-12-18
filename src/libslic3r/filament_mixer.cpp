#include "filament_mixer.h"

#include <algorithm>
#include <array>
#include <cmath>
#include <tuple>

#include "prusa_fdm_mixer.hpp"

namespace Slic3r {
namespace {

inline float clamp01(float x)
{
    return std::max(0.0f, std::min(1.0f, x));
}

inline float srgb_to_linear(float x)
{
    return (x >= 0.04045f) ? std::pow((x + 0.055f) / 1.055f, 2.4f) : x / 12.92f;
}

inline float linear_to_srgb(float x)
{
    return (x >= 0.0031308f) ? (1.055f * std::pow(x, 1.0f / 2.4f) - 0.055f) : (12.92f * x);
}

inline unsigned char to_u8(float x)
{
    const float clamped = clamp01(x);
    return static_cast<unsigned char>(clamped * 255.0f + 0.5f);
}

inline float to_f01(unsigned char x)
{
    return static_cast<float>(x) / 255.0f;
}

} // namespace

void filament_mixer_lerp(unsigned char r1, unsigned char g1, unsigned char b1,
                         unsigned char r2, unsigned char g2, unsigned char b2,
                         float t,
                         unsigned char* out_r, unsigned char* out_g, unsigned char* out_b)
{
    auto write_out = [&](unsigned char r, unsigned char g, unsigned char b) {
        if (out_r) *out_r = r;
        if (out_g) *out_g = g;
        if (out_b) *out_b = b;
    };

    if (!std::isfinite(t) || t <= 0.0f) {
        write_out(r1, g1, b1);
        return;
    }
    if (t >= 1.0f) {
        write_out(r2, g2, b2);
        return;
    }

    const double dt = static_cast<double>(t);
    const FilamentMixerComponent comps[2] = {
        { r1, g1, b1, 1.0 - dt },
        { r2, g2, b2, dt }
    };
    filament_mixer_mix_multi(comps, 2, out_r, out_g, out_b);
}

bool filament_mixer_mix_multi(const FilamentMixerComponent* components,
                              std::size_t count,
                              unsigned char* out_r,
                              unsigned char* out_g,
                              unsigned char* out_b)
{
    auto write_out = [&](unsigned char r, unsigned char g, unsigned char b) {
        if (out_r) *out_r = r;
        if (out_g) *out_g = g;
        if (out_b) *out_b = b;
    };

    if (!components || count == 0) {
        write_out(0, 0, 0);
        return false;
    }

    constexpr std::size_t k_stack_cap = 16;
    std::array<FilamentMixerComponent, k_stack_cap> stack_comps{};
    std::vector<FilamentMixerComponent> heap_comps;
    FilamentMixerComponent* buf = stack_comps.data();
    if (count > k_stack_cap) {
        heap_comps.resize(count);
        buf = heap_comps.data();
    }

    std::size_t valid_count = 0;
    for (std::size_t i = 0; i < count; ++i) {
        const FilamentMixerComponent& c = components[i];
        if (std::isfinite(c.weight) && c.weight > 0.0) {
            buf[valid_count++] = c;
        }
    }

    if (valid_count == 0) {
        write_out(0, 0, 0);
        return false;
    }

    if (valid_count == 1) {
        write_out(buf[0].r, buf[0].g, buf[0].b);
        return true;
    }

    auto less_comp = [](const FilamentMixerComponent& a, const FilamentMixerComponent& b) {
        return std::tie(a.r, a.g, a.b, a.weight) < std::tie(b.r, b.g, b.b, b.weight);
    };

    // Canonical ordering guarantees strict permutation invariance across floating-point rounding boundaries.
    if (valid_count == 2) {
        if (less_comp(buf[1], buf[0])) {
            std::swap(buf[0], buf[1]);
        }
    } else {
        std::sort(buf, buf + valid_count, less_comp);
    }

    double total_weight = 0.0;
    for (std::size_t i = 0; i < valid_count; ++i) {
        total_weight += buf[i].weight;
    }
    if (!std::isfinite(total_weight) || total_weight <= 0.0) {
        write_out(0, 0, 0);
        return false;
    }

    std::array<prusa_fdm_mixer::RgbPart, k_stack_cap> stack_parts{};
    std::vector<prusa_fdm_mixer::RgbPart> heap_parts;
    prusa_fdm_mixer::RgbPart* parts_ptr = stack_parts.data();
    if (valid_count > k_stack_cap) {
        heap_parts.resize(valid_count);
        parts_ptr = heap_parts.data();
    }

    for (std::size_t i = 0; i < valid_count; ++i) {
        parts_ptr[i] = prusa_fdm_mixer::RgbPart{
            prusa_fdm_mixer::RGB{ buf[i].r, buf[i].g, buf[i].b },
            buf[i].weight / total_weight
        };
    }

    const prusa_fdm_mixer::RGB mixed = prusa_fdm_mixer::mix_rgb(parts_ptr, valid_count);
    write_out(mixed.r, mixed.g, mixed.b);
    return true;
}

void filament_mixer_lerp_float(float r1, float g1, float b1,
                               float r2, float g2, float b2,
                               float t,
                               float* out_r, float* out_g, float* out_b)
{
    unsigned char ur = 0, ug = 0, ub = 0;
    filament_mixer_lerp(to_u8(r1), to_u8(g1), to_u8(b1),
                        to_u8(r2), to_u8(g2), to_u8(b2),
                        t, &ur, &ug, &ub);
    *out_r = to_f01(ur);
    *out_g = to_f01(ug);
    *out_b = to_f01(ub);
}

void filament_mixer_lerp_linear_float(float r1, float g1, float b1,
                                      float r2, float g2, float b2,
                                      float t,
                                      float* out_r, float* out_g, float* out_b)
{
    const float sr1 = linear_to_srgb(clamp01(r1));
    const float sg1 = linear_to_srgb(clamp01(g1));
    const float sb1 = linear_to_srgb(clamp01(b1));
    const float sr2 = linear_to_srgb(clamp01(r2));
    const float sg2 = linear_to_srgb(clamp01(g2));
    const float sb2 = linear_to_srgb(clamp01(b2));

    float out_sr = 0.0f, out_sg = 0.0f, out_sb = 0.0f;
    filament_mixer_lerp_float(sr1, sg1, sb1, sr2, sg2, sb2, t, &out_sr, &out_sg, &out_sb);

    *out_r = srgb_to_linear(clamp01(out_sr));
    *out_g = srgb_to_linear(clamp01(out_sg));
    *out_b = srgb_to_linear(clamp01(out_sb));
}

} // namespace Slic3r
