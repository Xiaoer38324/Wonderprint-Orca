#include <catch2/catch_all.hpp>

#include "libslic3r/Format/AssemblySourceCache.hpp"

#include <boost/filesystem.hpp>
#include <miniz.h>

#include <string>
#include <vector>

using namespace Slic3r;

namespace {

std::string build_item(int object_id, double tx, double ty, double tz, const char* printable = "1")
{
    return "    <item objectid=\"" + std::to_string(object_id) +
           "\" transform=\"1 0 0 0 1 0 0 0 1 " + std::to_string(tx) + " " + std::to_string(ty) + " " +
           std::to_string(tz) + "\" printable=\"" + printable + "\"/>\n";
}

std::string assemble_item(int object_id, int instance_id, double tx, double ty, double tz,
                          double ox = 0.0, double oy = 0.0, double oz = 0.0)
{
    return "    <assemble_item object_id=\"" + std::to_string(object_id) + "\" instance_id=\"" +
           std::to_string(instance_id) + "\" transform=\"1 0 0 0 1 0 0 0 1 " + std::to_string(tx) + " " +
           std::to_string(ty) + " " + std::to_string(tz) + "\" offset=\"" + std::to_string(ox) + " " +
           std::to_string(oy) + " " + std::to_string(oz) + "\"/>\n";
}

std::string plate_instance(int object_id, int instance_id, int identify_id)
{
    return "  <plate>\n"
           "    <model_instance>\n"
           "      <metadata key=\"object_id\" value=\"" + std::to_string(object_id) + "\"/>\n"
           "      <metadata key=\"instance_id\" value=\"" + std::to_string(instance_id) + "\"/>\n"
           "      <metadata key=\"identify_id\" value=\"" + std::to_string(identify_id) + "\"/>\n"
           "    </model_instance>\n"
           "  </plate>\n";
}

std::string make_model_xml(const std::string& items)
{
    return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
           "<model unit=\"millimeter\">\n"
           "  <build>\n" + items + "  </build>\n"
           "</model>\n";
}

std::string make_settings_xml(const std::string& plates, const std::string& assemble_items)
{
    return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
           "<config>\n" + plates + "  <assemble>\n" + assemble_items + "  </assemble>\n"
           "</config>\n";
}

std::vector<AssemblyCurrentInstance> current_instances(std::initializer_list<int> identify_ids)
{
    std::vector<AssemblyCurrentInstance> result;
    for (int identify_id : identify_ids)
        result.push_back(AssemblyCurrentInstance{ identify_id });
    return result;
}

bool load_cache(AssemblySourceCache& cache, const std::string& model_xml, const std::string& settings_xml)
{
    std::string error;
    REQUIRE(cache.load_from_raw_xml(model_xml, settings_xml, error));
    REQUIRE(cache.raw_3dmodel_xml == model_xml);
    REQUIRE(cache.raw_model_settings_xml == settings_xml);
    REQUIRE(cache.has_valid_files);
    return true;
}

} // namespace

TEST_CASE("Assembly source cache accepts a non-flat 3D assembly", "[AssemblySourceCache]")
{
    AssemblySourceCache cache;
    const std::string model_xml = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0) +
        build_item(3, 120.0, 100.0, 10.0));
    const std::string settings_xml = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
        assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0));

    REQUIRE(load_cache(cache, model_xml, settings_xml));
    REQUIRE(cache.build_items().size() == 2);
    REQUIRE(cache.assemble_items().size() == 2);
    REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102 })));
    REQUIRE(cache.is_assembly_eligible);
    REQUIRE(cache.ineligible_reason.empty());
}

TEST_CASE("Assembly source cache rejects separate anchors from flat multi-plate exports", "[AssemblySourceCache]")
{
    AssemblySourceCache cache;
    const std::string model_xml = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0) +
        build_item(3, 120.0, 100.0, 10.0));
    const std::string settings_xml = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 0.0) +
        assemble_item(3, 0, 60.0, 50.0, 10.0));

    REQUIRE(load_cache(cache, model_xml, settings_xml));
    REQUIRE_FALSE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102 })));
    REQUIRE_THAT(cache.ineligible_reason, Catch::Matchers::ContainsSubstring("unified 3D assembly"));
}

TEST_CASE("Assembly source cache rejects a flattened Z layout", "[AssemblySourceCache]")
{
    AssemblySourceCache cache;
    const std::string model_xml = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0) +
        build_item(3, 120.0, 100.0, 1.0));
    const std::string settings_xml = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 0.0) +
        assemble_item(3, 0, 50.0, 50.0, 1.0));

    REQUIRE(load_cache(cache, model_xml, settings_xml));
    REQUIRE_FALSE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102 })));
    REQUIRE_THAT(cache.ineligible_reason, Catch::Matchers::ContainsSubstring("flat plate-layout"));
}

TEST_CASE("Assembly source cache rejects singular transform matrices", "[AssemblySourceCache]")
{
    AssemblySourceCache cache;
    const std::string model_xml =
        "<model unit=\"millimeter\">\n"
        "  <build>\n"
        "    <item objectid=\"2\" transform=\"0 0 0 0 0 0 0 0 1 100 100 0\" printable=\"1\"/>\n"
        "    <item objectid=\"3\" transform=\"1 0 0 0 1 0 0 0 1 120 100 10\" printable=\"1\"/>\n"
        "  </build>\n"
        "</model>\n";
    const std::string settings_xml = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
        assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0));

    REQUIRE(load_cache(cache, model_xml, settings_xml));
    REQUIRE_FALSE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102 })));
    REQUIRE_THAT(cache.ineligible_reason, Catch::Matchers::ContainsSubstring("singular"));
}

TEST_CASE("Assembly source cache maps build instance ids by build occurrence", "[AssemblySourceCache]")
{
    AssemblySourceCache cache;
    const std::string model_xml = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0) +
        build_item(3, 120.0, 100.0, 10.0) +
        build_item(2, 140.0, 100.0, 20.0));
    const std::string settings_xml = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(2, 1, 102) +
        plate_instance(3, 0, 103),
        assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
        assemble_item(2, 1, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0) +
        assemble_item(3, 0, 50.0, 50.0, 30.0, 0.0, 0.0, 30.0));

    REQUIRE(load_cache(cache, model_xml, settings_xml));
    REQUIRE(cache.build_items().size() == 3);
    REQUIRE(cache.build_items()[0].instance_id == 0);
    REQUIRE(cache.build_items()[1].instance_id == 0);
    REQUIRE(cache.build_items()[2].instance_id == 1);
    REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102, 103 })));
}

TEST_CASE("Assembly source cache rejects added external, unprintable, and missing objects", "[AssemblySourceCache]")
{
    AssemblySourceCache cache;
    const std::string model_xml = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0) +
        build_item(3, 120.0, 100.0, 10.0));
    const std::string settings_xml = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
        assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0));

    REQUIRE(load_cache(cache, model_xml, settings_xml));
    REQUIRE_FALSE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102, 999 })));
    REQUIRE_THAT(cache.ineligible_reason, Catch::Matchers::ContainsSubstring("cannot be matched"));

    AssemblySourceCache unprintable_cache;
    const std::string unprintable_model = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0, "0") +
        build_item(3, 120.0, 100.0, 10.0));
    REQUIRE(load_cache(unprintable_cache, unprintable_model, settings_xml));
    REQUIRE_FALSE(evaluate_assembly_eligibility(unprintable_cache, current_instances({ 101, 102 })));

    AssemblySourceCache missing_assemble_cache;
    const std::string one_assemble = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0));
    REQUIRE(load_cache(missing_assemble_cache, model_xml, one_assemble));
    REQUIRE_FALSE(evaluate_assembly_eligibility(missing_assemble_cache, current_instances({ 101, 102 })));
    REQUIRE_THAT(missing_assemble_cache.ineligible_reason, Catch::Matchers::ContainsSubstring("fewer than two"));
}

TEST_CASE("Assembly source cache reads the raw model and settings through _rels/.rels", "[AssemblySourceCache]")
{
    const std::string model_xml = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0) +
        build_item(3, 120.0, 100.0, 10.0));
    const std::string settings_xml = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
        assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0));

    const boost::filesystem::path archive_path =
        boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("orca_assembly_source_%%%%-%%%%.3mf");
    {
        mz_zip_archive archive;
        mz_zip_zero_struct(&archive);
        REQUIRE(mz_zip_writer_init_file(&archive, archive_path.string().c_str(), 0) == MZ_TRUE);
        const std::string rels =
            "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            "<Relationships>\n"
            "  <Relationship Target=\"/3D/custom.model\" Type=\"http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel\"/>\n"
            "</Relationships>\n";
        REQUIRE(mz_zip_writer_add_mem(&archive, "_rels/.rels", rels.data(), rels.size(), MZ_DEFAULT_COMPRESSION) == MZ_TRUE);
        REQUIRE(mz_zip_writer_add_mem(&archive, "3D/custom.model", model_xml.data(), model_xml.size(), MZ_DEFAULT_COMPRESSION) == MZ_TRUE);
        REQUIRE(mz_zip_writer_add_mem(&archive, "Metadata/model_settings.config", settings_xml.data(),
                                      settings_xml.size(), MZ_DEFAULT_COMPRESSION) == MZ_TRUE);
        REQUIRE(mz_zip_writer_finalize_archive(&archive) == MZ_TRUE);
        REQUIRE(mz_zip_writer_end(&archive) == MZ_TRUE);
    }

    AssemblySourceCache cache;
    std::string error;
    REQUIRE(cache.load_from_3mf_file(archive_path.string(), error));
    REQUIRE(cache.raw_3dmodel_xml == model_xml);
    REQUIRE(cache.raw_model_settings_xml == settings_xml);
    REQUIRE(cache.has_valid_files);
    REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102 })));
    REQUIRE(cache.is_assembly_eligible);

    boost::system::error_code ec;
    boost::filesystem::remove(archive_path, ec);
}
