#include <catch2/catch_approx.hpp>
#include <catch2/catch_test_macros.hpp>

#include "libslic3r/MixedColorGamut.hpp"

#include <cmath>
#include <vector>

using namespace Slic3r;

TEST_CASE("MixedColorGamut CIE xy conversions and spectral locus", "[mixed_color_gamut]")
{
    SECTION("sRGB primaries and white point map to exact CIE xy coordinates")
    {
        const CieXY red   = srgb_to_cie_xy(GamutRgb{ 255, 0, 0 });
        const CieXY green = srgb_to_cie_xy(GamutRgb{ 0, 255, 0 });
        const CieXY blue  = srgb_to_cie_xy(GamutRgb{ 0, 0, 255 });
        const CieXY white = srgb_to_cie_xy(GamutRgb{ 255, 255, 255 });
        const CieXY black = srgb_to_cie_xy(GamutRgb{ 0, 0, 0 });

        REQUIRE(red.x == Catch::Approx(0.6400).margin(0.002));
        REQUIRE(red.y == Catch::Approx(0.3300).margin(0.002));
        REQUIRE(green.x == Catch::Approx(0.3000).margin(0.002));
        REQUIRE(green.y == Catch::Approx(0.6000).margin(0.002));
        REQUIRE(blue.x == Catch::Approx(0.1500).margin(0.002));
        REQUIRE(blue.y == Catch::Approx(0.0600).margin(0.002));
        REQUIRE(white.x == Catch::Approx(kCieD65X).margin(0.002));
        REQUIRE(white.y == Catch::Approx(kCieD65Y).margin(0.002));

        // Pure black must not divide by zero or produce NaN.
        REQUIRE(std::isfinite(black.x));
        REQUIRE(std::isfinite(black.y));
        REQUIRE(black.x == Catch::Approx(kCieD65X).margin(0.002));
        REQUIRE(black.y == Catch::Approx(kCieD65Y).margin(0.002));
    }

    SECTION("Spectral locus contains 65 points and encloses sRGB triangle")
    {
        const std::vector<CieXY>& locus = cie1931_spectral_locus();
        REQUIRE(locus.size() == 65);

        const auto tri = srgb_gamut_triangle();
        for (const CieXY& v : tri)
            REQUIRE(point_in_polygon(v, locus));
    }

    SECTION("Convex hull handles edge cases safely")
    {
        REQUIRE(compute_convex_hull({}).empty());
        REQUIRE(compute_convex_hull({ { 0.2, 0.3 } }).size() == 1);
        REQUIRE(compute_convex_hull({ { 0.2, 0.3 }, { 0.2, 0.3 } }).size() == 1);
        const auto collinear = compute_convex_hull({ { 0.1, 0.1 }, { 0.2, 0.2 }, { 0.3, 0.3 }, { 0.4, 0.4 } });
        REQUIRE(collinear.size() == 2);
        REQUIRE(std::isfinite(collinear[0].x));
        REQUIRE(std::isfinite(collinear[1].x));
    }
}

TEST_CASE("MixedColorGamut analysis detects out-of-gamut colors and lightness bounds", "[mixed_color_gamut]")
{
    SECTION("Three chromatic bases (Red / Yellow / Blue)")
    {
        const std::vector<GamutBaseFilament> bases = {
            { 1, { 220, 30, 30 },  "#DC1E1E", "PLA|400" },
            { 2, { 245, 220, 40 }, "#F5DC28", "PLA|400" },
            { 3, { 30, 60, 210 },  "#1E3CD2", "PLA|400" },
        };

        const std::vector<GamutModelColorSample> samples = {
            // In-gamut orange mix
            { 1, { 235, 130, 35 }, "#EB8223", { 232, 128, 36 }, "#E88024", 1.8, 120.0, "F1 50% + F2 50%", false },
            // Out-of-gamut vivid cyan
            { 2, { 0, 255, 255 },  "#00FFFF", { 95, 145, 135 }, "#5F9187", 28.0, 60.0, "F2 40% + F3 60%", false, 6, { "Body", "Cap" } },
            // Out-of-gamut pure white (too bright)
            { 3, { 255, 255, 255 }, "#FFFFFF", { 245, 220, 40 }, "#F5DC28", 35.0, 30.0, "F2 100%", true },
            // Out-of-gamut pure black (too dark)
            { 4, { 0, 0, 0 },      "#000000", { 30, 60, 210 },  "#1E3CD2", 30.0, 10.0, "F3 100%", true },
        };

        const MixedColorGamutReport report = analyze_mixed_color_gamut(bases, samples);
        REQUIRE(report.has_out_of_gamut());
        REQUIRE(report.out_of_gamut_count == 3);
        REQUIRE(report.regions.size() == 1);
        REQUIRE(report.regions[0].is_polygon);
        REQUIRE(report.regions[0].boundary_xy.size() >= 3);

        REQUIRE_FALSE(report.colors[0].out_of_gamut);
        REQUIRE(report.colors[0].warning_rank == 0);

        REQUIRE(report.colors[1].out_of_gamut);
        REQUIRE(report.colors[1].outside_chromaticity);
        REQUIRE(report.colors[1].sample.assigned_filament_id == 6);
        REQUIRE(report.colors[1].sample.object_names.size() == 2);
        REQUIRE(report.colors[1].sample.object_names[0] == "Body");
        REQUIRE(report.colors[1].sample.object_names[1] == "Cap");

        REQUIRE(report.colors[2].out_of_gamut);
        REQUIRE(report.colors[2].too_bright);
        REQUIRE(report.colors[2].warning_rank == 1); // Highest deltaE = 35.0

        REQUIRE(report.colors[3].out_of_gamut);
        REQUIRE(report.colors[3].too_dark);
    }

    SECTION("Two chromatic bases produce a curve region")
    {
        const std::vector<GamutBaseFilament> bases = {
            { 1, { 0, 155, 195 },  "#009BC3", "PLA|400" },
            { 2, { 246, 185, 33 }, "#F6B921", "PLA|400" },
        };
        const MixedColorGamutReport report = analyze_mixed_color_gamut(bases, {});
        REQUIRE(report.regions.size() == 1);
        REQUIRE_FALSE(report.regions[0].is_polygon);
        REQUIRE(report.regions[0].curve_xy.size() >= 2);
    }

    SECTION("Achromatic Black + White pair produces degenerate point and full L* range")
    {
        const std::vector<GamutBaseFilament> bases = {
            { 1, { 0, 0, 0 },       "#000000", "PLA|400" },
            { 2, { 255, 255, 255 }, "#FFFFFF", "PLA|400" },
        };
        const MixedColorGamutReport report = analyze_mixed_color_gamut(bases, {});
        REQUIRE(report.regions.size() == 1);
        REQUIRE_FALSE(report.regions[0].is_polygon);
        REQUIRE(report.regions[0].boundary_xy.size() == 1);
        REQUIRE(report.min_L == Catch::Approx(0.0).margin(0.5));
        REQUIRE(report.max_L == Catch::Approx(100.0).margin(0.5));
    }
}
