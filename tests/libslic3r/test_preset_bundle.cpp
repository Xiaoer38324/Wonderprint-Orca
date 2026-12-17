#include <catch2/catch_all.hpp>

#include "libslic3r/AppConfig.hpp"
#include "libslic3r/PresetBundle.hpp"
#include "libslic3r/Utils.hpp"

#include <boost/filesystem.hpp>
#include <fstream>
#include <string>

using namespace Slic3r;

namespace {

struct ScopedTempDir
{
    boost::filesystem::path path;

    explicit ScopedTempDir(const std::string &prefix)
    {
        path = boost::filesystem::temp_directory_path() / boost::filesystem::unique_path(prefix + "_%%%%-%%%%");
        boost::filesystem::create_directories(path);
    }

    ~ScopedTempDir()
    {
        boost::system::error_code ec;
        boost::filesystem::remove_all(path, ec);
    }
};

void write_text_file(const boost::filesystem::path &file_path, const std::string &content)
{
    boost::filesystem::create_directories(file_path.parent_path());
    std::ofstream ofs(file_path.string().c_str(), std::ios::binary | std::ios::trunc);
    REQUIRE(ofs.good());
    ofs << content;
    REQUIRE(ofs.good());
}

void write_synthetic_vendor_fixture(const boost::filesystem::path &root_dir, bool include_broken_inherits)
{
    const boost::filesystem::path vendor_dir = root_dir / "TestVendor";

    std::string filament_list = R"(
        {
            "name": "Test PLA @TestModel",
            "sub_path": "filament/Test PLA @TestModel.json"
        })";
    if (include_broken_inherits) {
        filament_list += R"(,
        {
            "name": "Broken Filament",
            "sub_path": "filament/Broken Filament.json"
        })";
    }

    write_text_file(root_dir / "TestVendor.json",
        std::string(R"({
    "name": "TestVendor",
    "version": "01.00.00.00",
    "force_update": "0",
    "description": "Test vendor",
    "machine_model_list": [
        {
            "name": "TestModel",
            "sub_path": "machine/TestModel.json"
        }
    ],
    "process_list": [
        {
            "name": "0.20mm Standard @TestModel",
            "sub_path": "process/0.20mm Standard @TestModel.json"
        }
    ],
    "filament_list": [)") + filament_list + R"(
    ],
    "machine_list": [
        {
            "name": "TestModel 0.4 nozzle",
            "sub_path": "machine/TestModel 0.4 nozzle.json"
        }
    ]
})");

    write_text_file(vendor_dir / "machine" / "TestModel.json", R"({
    "type": "machine_model",
    "name": "TestModel",
    "nozzle_diameter": "0.4"
})");

    write_text_file(vendor_dir / "process" / "0.20mm Standard @TestModel.json", R"({
    "type": "process",
    "from": "system",
    "instantiation": "true",
    "name": "0.20mm Standard @TestModel",
    "layer_height": "0.2"
})");

    write_text_file(vendor_dir / "filament" / "Test PLA @TestModel.json", R"({
    "type": "filament",
    "from": "system",
    "instantiation": "true",
    "name": "Test PLA @TestModel",
    "filament_type": [ "PLA" ],
    "filament_vendor": [ "TestVendor" ]
})");

    if (include_broken_inherits) {
        write_text_file(vendor_dir / "filament" / "Broken Filament.json", R"({
    "type": "filament",
    "from": "system",
    "instantiation": "true",
    "name": "Broken Filament",
    "inherits": "NonExistentParent"
})");
    }

    write_text_file(vendor_dir / "machine" / "TestModel 0.4 nozzle.json", R"({
    "type": "machine",
    "from": "system",
    "instantiation": "true",
    "name": "TestModel 0.4 nozzle",
    "printer_model": "TestModel",
    "printer_variant": "0.4",
    "nozzle_diameter": [ "0.4" ]
})");
}

} // namespace

TEST_CASE("PresetBundle loads vendor printers even when filament_id is missing or one subfile is broken", "[PresetBundle]")
{
    ScopedTempDir temp_dir("orca_preset_bundle_test");

    SECTION("Non-validation mode skips broken subfiles and loads filaments without filament_id plus all printers") {
        write_synthetic_vendor_fixture(temp_dir.path, true);

        PresetBundle bundle;
        REQUIRE_NOTHROW(bundle.load_vendor_configs_from_json(
            temp_dir.path.string(), "TestVendor", PresetBundle::LoadSystem, ForwardCompatibilitySubstitutionRule::EnableSilent));

        REQUIRE(bundle.vendors.count("TestVendor") == 1);
        REQUIRE(bundle.filaments.find_preset("Test PLA @TestModel", false) != nullptr);
        REQUIRE(bundle.filaments.find_preset("Broken Filament", false) == nullptr);

        const Preset *printer = bundle.printers.find_preset("TestModel 0.4 nozzle", false);
        REQUIRE(printer != nullptr);

        AppConfig app_config;
        app_config.set_variant("TestVendor", "TestModel", "0.4", true);
        bundle.load_installed_printers(app_config);
        REQUIRE(printer->is_visible);
    }

    SECTION("Validation mode still rejects filament presets missing filament_id") {
        write_synthetic_vendor_fixture(temp_dir.path, false);

        PresetBundle bundle;
        bundle.set_is_validation_mode(true);
        REQUIRE_THROWS_AS(bundle.load_vendor_configs_from_json(
                              temp_dir.path.string(), "TestVendor", PresetBundle::LoadSystem, ForwardCompatibilitySubstitutionRule::Disable),
                          ConfigurationError);
    }
}

TEST_CASE("PresetBundle loads Snapmaker Artisan printer from repository profiles", "[PresetBundle]")
{
    namespace fs = boost::filesystem;

    const fs::path profiles_dir = fs::path(TEST_DATA_DIR).parent_path().parent_path() / "resources" / "profiles";
    if (!fs::exists(profiles_dir / "OrcaFilamentLibrary.json") || !fs::exists(profiles_dir / "Snapmaker.json"))
        SUCCEED("Repository profiles directory not available; skipping Snapmaker profile check.");

    PresetBundle base_bundle;
    REQUIRE_NOTHROW(base_bundle.load_vendor_configs_from_json(
        profiles_dir.string(), PresetBundle::ORCA_FILAMENT_LIBRARY, PresetBundle::LoadSystem,
        ForwardCompatibilitySubstitutionRule::EnableSilent));

    PresetBundle snapmaker_bundle;
    REQUIRE_NOTHROW(snapmaker_bundle.load_vendor_configs_from_json(
        profiles_dir.string(), "Snapmaker", PresetBundle::LoadSystem,
        ForwardCompatibilitySubstitutionRule::EnableSilent, &base_bundle));

    REQUIRE(snapmaker_bundle.vendors.count("Snapmaker") == 1);
    const Preset *artisan = snapmaker_bundle.printers.find_preset("Snapmaker Artisan (0.4 nozzle)", false);
    REQUIRE(artisan != nullptr);

    AppConfig app_config;
    app_config.set_variant("Snapmaker", "Snapmaker Artisan", "0.4", true);
    snapmaker_bundle.load_installed_printers(app_config);
    REQUIRE(artisan->is_visible);
}
