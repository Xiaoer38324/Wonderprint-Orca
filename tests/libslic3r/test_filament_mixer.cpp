#include <catch2/catch_test_macros.hpp>
#include <catch2/catch_approx.hpp>

#include "libslic3r/MixedFilament.hpp"
#include "libslic3r/filament_mixer.h"
#include "libslic3r/prusa_fdm_mixer.hpp"

#include <algorithm>
#include <array>
#include <cmath>
#include <limits>
#include <numeric>
#include <string>
#include <tuple>
#include <vector>

using namespace Slic3r;

namespace {

std::tuple<unsigned char, unsigned char, unsigned char> lerp_rgb(
    unsigned char r1, unsigned char g1, unsigned char b1,
    unsigned char r2, unsigned char g2, unsigned char b2,
    float t)
{
    unsigned char r = 0, g = 0, b = 0;
    filament_mixer_lerp(r1, g1, b1, r2, g2, b2, t, &r, &g, &b);
    return { r, g, b };
}

std::tuple<unsigned char, unsigned char, unsigned char> mix_multi_rgb(
    const std::vector<FilamentMixerComponent>& comps)
{
    unsigned char r = 0, g = 0, b = 0;
    REQUIRE(filament_mixer_mix_multi(comps, &r, &g, &b));
    return { r, g, b };
}

} // namespace

TEST_CASE("prusa_fdm_mixer upstream reference cases and color-space helpers", "[filament_mixer]")
{
    SECTION("Color-space round-trips and Sharma DE2000")
    {
        const std::vector<std::string> hexes = {
            "#000000", "#ffffff", "#ff0000", "#00ff00", "#0000ff",
            "#aabbcc", "#123456", "#7f7f7f"
        };
        for (const auto& h : hexes) {
            const prusa_fdm_mixer::RGB rgb = prusa_fdm_mixer::hex_to_rgb(h);
            REQUIRE(prusa_fdm_mixer::rgb_to_hex(rgb) == h);

            const prusa_fdm_mixer::LAB lab = prusa_fdm_mixer::rgb_to_lab(rgb);
            const prusa_fdm_mixer::LAB back = prusa_fdm_mixer::rgb_to_lab(prusa_fdm_mixer::lab_to_rgb(lab));
            REQUIRE(prusa_fdm_mixer::delta_e_2000(lab, back) < 1.0);
        }

        const prusa_fdm_mixer::LAB a{ 50.0, 2.6772, -79.7751 };
        const prusa_fdm_mixer::LAB b{ 50.0, 0.0, -82.7485 };
        REQUIRE(prusa_fdm_mixer::delta_e_2000(a, a) < 0.001);
        REQUIRE(prusa_fdm_mixer::delta_e_2000(a, b) == Catch::Approx(2.0425).margin(0.01));
    }

    SECTION("Known 2-color reference predictions")
    {
        struct Ref {
            const char* a_hex;
            double      a_ratio;
            const char* b_hex;
            double      b_ratio;
            const char* expected_hex;
        };
        const Ref refs[] = {
            { "#009bc3", 0.5,  "#f6b921", 0.5,  "#519e5f" },
            { "#c9378c", 0.5,  "#f6b921", 0.5,  "#cc6545" },
            { "#009bc3", 0.5,  "#c9378c", 0.5,  "#4a5e94" },
            { "#252e2e", 0.5,  "#e4e4e5", 0.5,  "#636363" },
            { "#007a9d", 0.5,  "#b32326", 0.5,  "#434446" },
            { "#007a9d", 0.75, "#f6b921", 0.25, "#1e7c6f" },
            { "#347644", 0.75, "#e2deda", 0.25, "#4f7e5a" },
        };
        for (const auto& r : refs) {
            const std::string got = prusa_fdm_mixer::mix({
                { r.a_hex, r.a_ratio },
                { r.b_hex, r.b_ratio },
            });
            const double de = prusa_fdm_mixer::delta_e_2000(
                prusa_fdm_mixer::rgb_to_lab(prusa_fdm_mixer::hex_to_rgb(r.expected_hex)),
                prusa_fdm_mixer::rgb_to_lab(prusa_fdm_mixer::hex_to_rgb(got)));
            REQUIRE(de < 1.0);
        }
    }

    SECTION("3-color CMY sanity and endpoints")
    {
        const std::string cmy = prusa_fdm_mixer::mix({
            { "#009bc3", 1.0 / 3.0 },
            { "#c9378c", 1.0 / 3.0 },
            { "#f6b921", 1.0 / 3.0 },
        });
        const prusa_fdm_mixer::RGB rgb = prusa_fdm_mixer::hex_to_rgb(cmy);
        const int sum = int(rgb.r) + int(rgb.g) + int(rgb.b);
        REQUIRE(sum > 200);
        REQUIRE(sum < 550);

        REQUIRE(prusa_fdm_mixer::mix({ { "#007a9d", 1.0 } }) == "#007a9d");
    }
}

TEST_CASE("prusa_fdm_mixer numeric RgbPart overload matches hex Part API bit-for-bit", "[filament_mixer]")
{
    const std::array<std::string, 8> palette = {
        "#000000", "#ffffff", "#ff0000", "#009bc3",
        "#f6b921", "#c9378c", "#ff7f00", "#0070ff"
    };

    for (size_t i = 0; i < palette.size(); ++i) {
        for (size_t j = 0; j < palette.size(); ++j) {
            for (int pct = 0; pct <= 100; pct += 10) {
                const double r2 = static_cast<double>(pct) / 100.0;
                const double r1 = 1.0 - r2;
                const std::vector<prusa_fdm_mixer::Part> hex_parts = {
                    { palette[i], r1 },
                    { palette[j], r2 },
                };
                const std::vector<prusa_fdm_mixer::RgbPart> rgb_parts = {
                    { prusa_fdm_mixer::hex_to_rgb(palette[i]), r1 },
                    { prusa_fdm_mixer::hex_to_rgb(palette[j]), r2 },
                };
                const prusa_fdm_mixer::RGB expected = prusa_fdm_mixer::mix_rgb(hex_parts);
                const prusa_fdm_mixer::RGB got_vec = prusa_fdm_mixer::mix_rgb(rgb_parts);
                const prusa_fdm_mixer::RGB got_ptr = prusa_fdm_mixer::mix_rgb(rgb_parts.data(), rgb_parts.size());
                REQUIRE(got_vec.r == expected.r);
                REQUIRE(got_vec.g == expected.g);
                REQUIRE(got_vec.b == expected.b);
                REQUIRE(got_ptr.r == expected.r);
                REQUIRE(got_ptr.g == expected.g);
                REQUIRE(got_ptr.b == expected.b);
            }
        }
    }

    for (int wa = 10; wa <= 80; wa += 20) {
        for (int wb = 10; wb <= 90 - wa; wb += 20) {
            const int wc = 100 - wa - wb;
            const std::vector<prusa_fdm_mixer::Part> hex_parts = {
                { "#ffffff", wa / 100.0 },
                { "#ff7f00", wb / 100.0 },
                { "#0070ff", wc / 100.0 },
            };
            const std::vector<prusa_fdm_mixer::RgbPart> rgb_parts = {
                { prusa_fdm_mixer::hex_to_rgb("#ffffff"), wa / 100.0 },
                { prusa_fdm_mixer::hex_to_rgb("#ff7f00"), wb / 100.0 },
                { prusa_fdm_mixer::hex_to_rgb("#0070ff"), wc / 100.0 },
            };
            const prusa_fdm_mixer::RGB expected = prusa_fdm_mixer::mix_rgb(hex_parts);
            const prusa_fdm_mixer::RGB got = prusa_fdm_mixer::mix_rgb(rgb_parts);
            REQUIRE(got.r == expected.r);
            REQUIRE(got.g == expected.g);
            REQUIRE(got.b == expected.b);
        }
    }
}

TEST_CASE("filament_mixer endpoint fidelity and invalid input handling", "[filament_mixer]")
{
    SECTION("filament_mixer_lerp endpoints and NaN")
    {
        REQUIRE(lerp_rgb(12, 34, 56, 200, 150, 100, 0.0f) == std::make_tuple(12, 34, 56));
        REQUIRE(lerp_rgb(12, 34, 56, 200, 150, 100, -0.5f) == std::make_tuple(12, 34, 56));
        REQUIRE(lerp_rgb(12, 34, 56, 200, 150, 100, 1.0f) == std::make_tuple(200, 150, 100));
        REQUIRE(lerp_rgb(12, 34, 56, 200, 150, 100, 1.5f) == std::make_tuple(200, 150, 100));
        REQUIRE(lerp_rgb(12, 34, 56, 200, 150, 100, std::numeric_limits<float>::quiet_NaN()) == std::make_tuple(12, 34, 56));
    }

    SECTION("filament_mixer_mix_multi single active component and invalid weights")
    {
        unsigned char r = 255, g = 255, b = 255;
        REQUIRE_FALSE(filament_mixer_mix_multi(nullptr, 0, &r, &g, &b));
        REQUIRE(std::tie(r, g, b) == std::make_tuple(0, 0, 0));

        const std::vector<FilamentMixerComponent> all_invalid = {
            { 10, 20, 30, 0.0 },
            { 40, 50, 60, -5.0 },
            { 70, 80, 90, std::numeric_limits<double>::quiet_NaN() },
        };
        r = 1; g = 2; b = 3;
        REQUIRE_FALSE(filament_mixer_mix_multi(all_invalid, &r, &g, &b));
        REQUIRE(std::tie(r, g, b) == std::make_tuple(0, 0, 0));

        REQUIRE(mix_multi_rgb({ { 17, 133, 211, 100.0 } }) == std::make_tuple(17, 133, 211));
        REQUIRE(mix_multi_rgb({
            { 255, 0, 0, 0.0 },
            { 17, 133, 211, 42.0 },
            { 0, 255, 0, -3.0 },
            { 0, 0, 255, std::numeric_limits<double>::infinity() },
        }) == std::make_tuple(17, 133, 211));
    }
}

TEST_CASE("filament_mixer commutativity and permutation invariance", "[filament_mixer]")
{
    SECTION("2-color symmetry across 0..100 percent")
    {
        const std::array<std::array<unsigned char, 3>, 4> colors = {{
            {{ 0, 155, 195 }},
            {{ 246, 185, 33 }},
            {{ 255, 127, 0 }},
            {{ 0, 112, 255 }},
        }};

        for (size_t i = 0; i < colors.size(); ++i) {
            for (size_t j = i + 1; j < colors.size(); ++j) {
                for (int pct = 0; pct <= 100; ++pct) {
                    const auto ab = lerp_rgb(colors[i][0], colors[i][1], colors[i][2],
                                             colors[j][0], colors[j][1], colors[j][2],
                                             static_cast<float>(pct) / 100.0f);
                    const auto ba = lerp_rgb(colors[j][0], colors[j][1], colors[j][2],
                                             colors[i][0], colors[i][1], colors[i][2],
                                             static_cast<float>(100 - pct) / 100.0f);
                    REQUIRE(ab == ba);
                }
            }
        }
    }

    SECTION("3-color permutation invariance for white+orange+blue and CMY")
    {
        const std::vector<std::vector<FilamentMixerComponent>> cases = {
            {
                { 255, 255, 255, 19.0 },
                { 255, 127,   0, 18.0 },
                {   0, 112, 255, 64.0 },
            },
            {
                {   0, 155, 195, 1.0 },
                { 201,  55, 140, 1.0 },
                { 246, 185,  33, 1.0 },
            },
        };

        for (const auto& base : cases) {
            std::array<size_t, 3> perm = { 0, 1, 2 };
            const auto ref = mix_multi_rgb(base);
            do {
                const std::vector<FilamentMixerComponent> reordered = {
                    base[perm[0]], base[perm[1]], base[perm[2]]
                };
                REQUIRE(mix_multi_rgb(reordered) == ref);
            } while (std::next_permutation(perm.begin(), perm.end()));
        }
    }

    SECTION("MixedFilamentManager blend_color and blend_color_multi consistency and invariance")
    {
        REQUIRE(MixedFilamentManager::blend_color("#009BC3", "#F6B921", 30, 70)
                == MixedFilamentManager::blend_color("#F6B921", "#009BC3", 70, 30));

        const std::vector<std::pair<std::string, int>> recipe = {
            { "#FFFFFF", 19 },
            { "#FF7F00", 18 },
            { "#0070FF", 64 },
        };
        const std::string ref_hex = MixedFilamentManager::blend_color_multi(recipe);

        std::array<size_t, 3> perm = { 0, 1, 2 };
        do {
            const std::vector<std::pair<std::string, int>> reordered = {
                recipe[perm[0]], recipe[perm[1]], recipe[perm[2]]
            };
            REQUIRE(MixedFilamentManager::blend_color_multi(reordered) == ref_hex);
        } while (std::next_permutation(perm.begin(), perm.end()));

        // White + Orange + Blue must remain bluish/violet-gray, never green/cyan (G <= B and B > R)
        const prusa_fdm_mixer::RGB wob = prusa_fdm_mixer::hex_to_rgb(ref_hex);
        REQUIRE(wob.b > wob.g);
        REQUIRE(wob.b > wob.r);

        // Consistency with filament_mixer_mix_multi
        const auto direct = mix_multi_rgb({
            { 255, 255, 255, 19.0 },
            { 255, 127,   0, 18.0 },
            {   0, 112, 255, 64.0 },
        });
        REQUIRE(std::tie(wob.r, wob.g, wob.b) == direct);

        // 2-color consistency between blend_color and blend_color_multi
        REQUIRE(MixedFilamentManager::blend_color("#009BC3", "#F6B921", 50, 50)
                == MixedFilamentManager::blend_color_multi({ { "#009BC3", 50 }, { "#F6B921", 50 } }));
    }
}
