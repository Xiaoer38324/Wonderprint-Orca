#include <catch2/catch_all.hpp>

#include "libslic3r/AppConfig.hpp"

#include <fstream>
#include <boost/filesystem.hpp>

using namespace Slic3r;

TEST_CASE("AppConfig network version helpers", "[AppConfig]") {
    AppConfig config;

    SECTION("skipped versions starts empty") {
        auto skipped = config.get_skipped_network_versions();
        REQUIRE(skipped.empty());
    }

    SECTION("add and check skipped version") {
        config.add_skipped_network_version("02.01.01.52");
        REQUIRE(config.is_network_version_skipped("02.01.01.52"));
        REQUIRE_FALSE(config.is_network_version_skipped("02.03.00.62"));
    }

    SECTION("multiple skipped versions") {
        config.add_skipped_network_version("02.01.01.52");
        config.add_skipped_network_version("02.00.02.50");

        auto skipped = config.get_skipped_network_versions();
        REQUIRE(skipped.size() == 2);
        REQUIRE(config.is_network_version_skipped("02.01.01.52"));
        REQUIRE(config.is_network_version_skipped("02.00.02.50"));
    }

    SECTION("clear skipped versions") {
        config.add_skipped_network_version("02.01.01.52");
        config.clear_skipped_network_versions();
        REQUIRE_FALSE(config.is_network_version_skipped("02.01.01.52"));
    }

    SECTION("duplicate add is idempotent") {
        config.add_skipped_network_version("02.01.01.52");
        config.add_skipped_network_version("02.01.01.52");

        auto skipped = config.get_skipped_network_versions();
        REQUIRE(skipped.size() == 1);
        REQUIRE(config.is_network_version_skipped("02.01.01.52"));
    }
}

TEST_CASE("AppConfig printer settings always carry the machine key", "[AppConfig]") {
    AppConfig config;

    // A settings-only write for a printer without an existing entry must still
    // create an entry that AppConfig::load() can match back to its printer.
    config.set_printer_setting("Printer A", "curr_bed_type", "3");

    REQUIRE(config.has_printer_setting("Printer A", "machine"));
    REQUIRE(config.get_printer_setting("Printer A", "machine") == "Printer A");
    REQUIRE(config.get_printer_setting("Printer A", "curr_bed_type") == "3");
}

TEST_CASE("AppConfig load tolerates malformed orca_presets entries", "[AppConfig]") {
    namespace fs = boost::filesystem;

    const fs::path path = fs::temp_directory_path() / fs::unique_path("orca_appconfig_test_%%%%-%%%%.conf");
    std::string    content =
        "{\n"
        "  \"orca_presets\": [\n"
        "    {\"curr_bed_type\": \"3\"},\n"
        "    {\"curr_bed_type\": \"4\", \"machine\": \"Printer A\"},\n"
        "    {\"machine\": \"\"},\n"
        "    \"not an object\"\n"
        "  ]\n"
        "}\n";
#ifdef WIN32
    content += "# MD5 checksum 00000000000000000000000000000000\n";
#endif
    {
        std::ofstream ofs(path.string().c_str(), std::ios::binary | std::ios::trunc);
        REQUIRE(ofs.good());
        ofs << content;
        REQUIRE(ofs.good());
    }

    AppConfig config;
    config.set_loading_path(path.string());
    const std::string error = config.load();
    fs::remove(path);

    // A malformed entry must not abort loading the rest of the configuration.
    REQUIRE(error.empty());
    REQUIRE(config.has_printer_settings("Printer A"));
    REQUIRE(config.get_printer_setting("Printer A", "curr_bed_type") == "4");
    REQUIRE_FALSE(config.has_printer_settings(""));
}
