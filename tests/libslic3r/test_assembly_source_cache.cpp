#include <catch2/catch_all.hpp>

#include "libslic3r/Format/AssemblySourceCache.hpp"
#include "libslic3r/Format/bbs_3mf.hpp"
#include "libslic3r/Format/STL.hpp"
#include "libslic3r/Model.hpp"
#include "libslic3r/PrintConfig.hpp"

#include <boost/filesystem.hpp>
#include <miniz.h>

#include <sstream>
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

std::string snapshot_item(int identify_id, double build_tz, double assemble_tz, double offset_z,
                          double assemble_tx = 50.0, double assemble_ty = 50.0)
{
    std::ostringstream out;
    out << "  <item identify_id=\"" << identify_id << "\" printable=\"1\""
        << " build_transform=\"1 0 0 0 1 0 0 0 1 100 100 " << build_tz << "\""
        << " assemble_transform=\"1 0 0 0 1 0 0 0 1 " << assemble_tx << ' ' << assemble_ty << ' ' << assemble_tz << "\""
        << " offset=\"0 0 " << offset_z << "\"/>\n";
    return out.str();
}

std::string make_snapshot_xml(const std::string& items)
{
    return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
           "<wonderprint_assembly version=\"1\">\n" + items + "</wonderprint_assembly>\n";
}

bool write_archive(const boost::filesystem::path& path,
                   const std::string&             model_xml,
                   const std::string&             settings_xml,
                   const std::string*             snapshot_xml = nullptr)
{
    mz_zip_archive archive;
    mz_zip_zero_struct(&archive);
    if (mz_zip_writer_init_file(&archive, path.string().c_str(), 0) != MZ_TRUE)
        return false;
    bool ok = mz_zip_writer_add_mem(&archive, "3D/3dmodel.model", model_xml.data(), model_xml.size(), MZ_DEFAULT_COMPRESSION)
              == MZ_TRUE;
    if (ok)
        ok = mz_zip_writer_add_mem(&archive, "Metadata/model_settings.config", settings_xml.data(), settings_xml.size(),
                                   MZ_DEFAULT_COMPRESSION)
             == MZ_TRUE;
    if (ok && snapshot_xml != nullptr)
        ok = mz_zip_writer_add_mem(&archive, ASSEMBLY_SNAPSHOT_FILE, snapshot_xml->data(), snapshot_xml->size(),
                                   MZ_DEFAULT_COMPRESSION)
             == MZ_TRUE;
    if (ok)
        ok = mz_zip_writer_finalize_archive(&archive) == MZ_TRUE;
    mz_zip_writer_end(&archive);
    return ok;
}

Transform3d translation_transform(double x, double y, double z)
{
    Transform3d transform = Transform3d::Identity();
    transform(0, 3) = x;
    transform(1, 3) = y;
    transform(2, 3) = z;
    return transform;
}

// One model instance with the assembly placement stored on it.
ModelInstance* add_assembly_instance(Model& model, size_t loaded_id, const Vec3d& build_offset, const Vec3d& assemble_offset,
                                     const Vec3d& offset_to_assembly)
{
    ModelObject*   object   = model.add_object();
    ModelInstance* instance = object->add_instance();
    instance->loaded_id     = loaded_id;
    instance->set_offset(build_offset);
    instance->set_assemble_from_transform(translation_transform(assemble_offset(0), assemble_offset(1), assemble_offset(2)));
    instance->set_offset_to_assembly(offset_to_assembly);
    return instance;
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
    REQUIRE_THAT(cache.ineligible_reason, Catch::Matchers::ContainsSubstring("flat plate-layout"));
}

TEST_CASE("Assembly source cache accepts 3D assemblies with separate-anchor replacement parts", "[AssemblySourceCache]")
{
    // Main assembly (2 parts sharing anchor (50, 50, 0)) plus a replacement part placed on the side.
    {
        AssemblySourceCache cache;
        const std::string model_xml = make_model_xml(
            build_item(2, 100.0, 100.0, 0.0) +
            build_item(3, 120.0, 100.0, 10.0) +
            build_item(4, 180.0, 50.0, 5.0));
        const std::string settings_xml = make_settings_xml(
            plate_instance(2, 0, 101) +
            plate_instance(3, 0, 102) +
            plate_instance(4, 0, 103),
            assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
            assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0) +
            assemble_item(4, 0, 180.0, 50.0, 5.0, 0.0, 0.0, 0.0));

        REQUIRE(load_cache(cache, model_xml, settings_xml));
        REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102, 103 })));
        REQUIRE(cache.is_assembly_eligible);
        REQUIRE(cache.ineligible_reason.empty());
    }

    // Two separate 3D assembly clusters at distinct anchors.
    {
        AssemblySourceCache cache;
        const std::string model_xml = make_model_xml(
            build_item(2, 100.0, 100.0, 0.0) +
            build_item(3, 120.0, 100.0, 0.0) +
            build_item(4, 180.0, 100.0, 0.0) +
            build_item(5, 200.0, 100.0, 0.0));
        const std::string settings_xml = make_settings_xml(
            plate_instance(2, 0, 101) +
            plate_instance(3, 0, 102) +
            plate_instance(4, 0, 103) +
            plate_instance(5, 0, 104),
            assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
            assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0) +
            assemble_item(4, 0, 180.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
            assemble_item(5, 0, 180.0, 50.0, 25.0, 0.0, 0.0, 25.0));

        REQUIRE(load_cache(cache, model_xml, settings_xml));
        REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102, 103, 104 })));
        REQUIRE(cache.is_assembly_eligible);
        REQUIRE(cache.ineligible_reason.empty());
    }

    // Zero offsets with one elevated part (assemble_z != build_z) and differing anchors.
    {
        AssemblySourceCache cache;
        const std::string model_xml = make_model_xml(
            build_item(2, 100.0, 100.0, 0.0) +
            build_item(3, 120.0, 100.0, 0.0));
        const std::string settings_xml = make_settings_xml(
            plate_instance(2, 0, 101) +
            plate_instance(3, 0, 102),
            assemble_item(2, 0, 50.0, 50.0, 0.0, 0.0, 0.0, 0.0) +
            assemble_item(3, 0, 180.0, 50.0, 15.0, 0.0, 0.0, 0.0));

        REQUIRE(load_cache(cache, model_xml, settings_xml));
        REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102 })));
        REQUIRE(cache.is_assembly_eligible);
        REQUIRE(cache.ineligible_reason.empty());
    }

    // Negative Z offset in a real 3D assembly must not be mistaken for zero.
    {
        AssemblySourceCache cache;
        const std::string model_xml = make_model_xml(
            build_item(2, 100.0, 100.0, 0.0) +
            build_item(3, 120.0, 100.0, 0.0));
        const std::string settings_xml = make_settings_xml(
            plate_instance(2, 0, 101) +
            plate_instance(3, 0, 102),
            assemble_item(2, 0, 50.0, 50.0, 0.0, 0.0, 0.0, -10.0) +
            assemble_item(3, 0, 180.0, 50.0, 0.0, 0.0, 0.0, 0.0));

        REQUIRE(load_cache(cache, model_xml, settings_xml));
        REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102 })));
        REQUIRE(cache.is_assembly_eligible);
        REQUIRE(cache.ineligible_reason.empty());
    }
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

TEST_CASE("Assembly snapshot XML is a standalone assembly source", "[AssemblySourceCache]")
{
    const std::string snapshot = make_snapshot_xml(
        snapshot_item(101, 0.0, 10.0, 10.0) +
        snapshot_item(102, 10.0, 20.0, 20.0));
    AssemblySourceCache cache;
    std::string error;
    REQUIRE(cache.load_from_snapshot_xml(snapshot, error));
    REQUIRE(cache.is_loaded_from_snapshot());
    REQUIRE(cache.has_valid_files);
    REQUIRE(cache.build_items().size() == 2);
    REQUIRE(cache.assemble_items().size() == 2);
    REQUIRE_FALSE(cache.raw_3dmodel_xml.empty());
    REQUIRE_FALSE(cache.raw_model_settings_xml.empty());
    REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102 })));

    AssemblySourceCache rejected;
    REQUIRE_FALSE(rejected.load_from_snapshot_xml("<wonderprint_assembly version=\"2\"/>", error));
    REQUIRE_FALSE(error.empty());
}

TEST_CASE("Assembly source cache prefers the dedicated snapshot over regular settings", "[AssemblySourceCache]")
{
    const std::string model_xml = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0) +
        build_item(3, 120.0, 100.0, 10.0));
    // The regular settings have no <assemble> items, so parsing them alone is ineligible.
    const std::string settings_without_assemble = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102), "");
    const std::string snapshot = make_snapshot_xml(
        snapshot_item(101, 0.0, 10.0, 10.0) +
        snapshot_item(102, 10.0, 20.0, 20.0));

    const boost::filesystem::path dir = boost::filesystem::temp_directory_path();
    const boost::filesystem::path snapshot_path = dir / boost::filesystem::unique_path("orca_assembly_snapshot_%%%%-%%%%.3mf");
    const boost::filesystem::path fallback_path = dir / boost::filesystem::unique_path("orca_assembly_fallback_%%%%-%%%%.3mf");
    const boost::filesystem::path invalid_path = dir / boost::filesystem::unique_path("orca_assembly_invalid_%%%%-%%%%.3mf");
    REQUIRE(write_archive(snapshot_path, model_xml, settings_without_assemble, &snapshot));
    REQUIRE(write_archive(fallback_path, model_xml, settings_without_assemble));

    AssemblySourceCache preferred;
    std::string error;
    REQUIRE(preferred.load_from_3mf_file(snapshot_path.string(), error));
    REQUIRE(preferred.is_loaded_from_snapshot());
    REQUIRE(evaluate_assembly_eligibility(preferred, current_instances({ 101, 102 })));

    AssemblySourceCache fallback;
    REQUIRE(fallback.load_from_3mf_file(fallback_path.string(), error));
    REQUIRE_FALSE(fallback.is_loaded_from_snapshot());
    REQUIRE_FALSE(evaluate_assembly_eligibility(fallback, current_instances({ 101, 102 })));
    REQUIRE_THAT(fallback.ineligible_reason, Catch::Matchers::ContainsSubstring("fewer than two"));

    // An invalid snapshot must not prevent the original data files from being parsed.
    const std::string settings_with_assemble = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
        assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0));
    const std::string invalid_snapshot = "<wonderprint_assembly version=\"1\"><item identify_id=\"x\"/></wonderprint_assembly>";
    REQUIRE(write_archive(invalid_path, model_xml, settings_with_assemble, &invalid_snapshot));
    AssemblySourceCache invalid;
    REQUIRE(invalid.load_from_3mf_file(invalid_path.string(), error));
    REQUIRE_FALSE(invalid.is_loaded_from_snapshot());
    REQUIRE(evaluate_assembly_eligibility(invalid, current_instances({ 101, 102 })));

    boost::system::error_code ec;
    boost::filesystem::remove(snapshot_path, ec);
    boost::filesystem::remove(fallback_path, ec);
    boost::filesystem::remove(invalid_path, ec);
}

TEST_CASE("Assembly snapshot prefers the live assembly and falls back to the cached source", "[AssemblySourceCache]")
{
    const std::string source_model = make_model_xml(
        build_item(2, 100.0, 100.0, 0.0) +
        build_item(3, 120.0, 100.0, 10.0));
    const std::string source_settings = make_settings_xml(
        plate_instance(2, 0, 101) +
        plate_instance(3, 0, 102),
        assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0) +
        assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0));
    AssemblySourceCache source;
    std::string error;
    REQUIRE(source.load_from_raw_xml(source_model, source_settings, error));

    Model model;
    ModelInstance* first = add_assembly_instance(model, 101, Vec3d(100.0, 100.0, 0.0), Vec3d(50.0, 50.0, 10.0),
                                                 Vec3d(0.0, 0.0, 10.0));
    ModelInstance* second = add_assembly_instance(model, 102, Vec3d(120.0, 100.0, 10.0), Vec3d(50.0, 50.0, 20.0),
                                                  Vec3d(0.0, 0.0, 20.0));
    const int first_saved_id  = static_cast<int>(first->id().id);
    const int second_saved_id = static_cast<int>(second->id().id);
    REQUIRE(first_saved_id > 0);
    REQUIRE(second_saved_id > 0);
    REQUIRE(first_saved_id != second_saved_id);

    std::string snapshot_xml;
    REQUIRE(source.make_snapshot_xml(model, false, snapshot_xml));
    AssemblySourceCache saved;
    REQUIRE(saved.load_from_snapshot_xml(snapshot_xml, error));
    REQUIRE(evaluate_assembly_eligibility(saved, current_instances({ first_saved_id, second_saved_id })));
    REQUIRE(saved.assemble_items().size() == 2);
    REQUIRE_THAT(saved.assemble_items()[0].transform[9], Catch::Matchers::WithinAbs(50.0, 0.001));
    REQUIRE_THAT(saved.assemble_items()[0].offset[2], Catch::Matchers::WithinAbs(10.0, 0.001));

    // UseLoadedId keeps the original identify ids, matching the exporter's rule.
    std::string loaded_id_snapshot;
    REQUIRE(source.make_snapshot_xml(model, true, loaded_id_snapshot));
    AssemblySourceCache saved_loaded_ids;
    REQUIRE(saved_loaded_ids.load_from_snapshot_xml(loaded_id_snapshot, error));
    REQUIRE(evaluate_assembly_eligibility(saved_loaded_ids, current_instances({ 101, 102 })));

    // Flattened live assemblies (plate layout only) fall back to the cached source.
    first->set_assemble_transformation(first->get_transformation());
    first->set_offset_to_assembly(Vec3d::Zero());
    second->set_assemble_transformation(second->get_transformation());
    second->set_offset_to_assembly(Vec3d::Zero());
    std::string fallback_xml;
    REQUIRE(source.make_snapshot_xml(model, false, fallback_xml));
    AssemblySourceCache fallback;
    REQUIRE(fallback.load_from_snapshot_xml(fallback_xml, error));
    REQUIRE(evaluate_assembly_eligibility(fallback, current_instances({ first_saved_id, second_saved_id })));
    REQUIRE_THAT(fallback.assemble_items()[0].offset[2], Catch::Matchers::WithinAbs(10.0, 0.001));
    REQUIRE_THAT(fallback.assemble_items()[1].offset[2], Catch::Matchers::WithinAbs(20.0, 0.001));

    // Valid edits in the assembly view are what gets persisted.
    first->set_assemble_from_transform(translation_transform(60.0, 60.0, 10.0));
    first->set_offset_to_assembly(Vec3d(0.0, 0.0, 10.0));
    second->set_assemble_from_transform(translation_transform(60.0, 60.0, 20.0));
    second->set_offset_to_assembly(Vec3d(0.0, 0.0, 20.0));
    std::string edited_xml;
    REQUIRE(source.make_snapshot_xml(model, false, edited_xml));
    AssemblySourceCache edited;
    REQUIRE(edited.load_from_snapshot_xml(edited_xml, error));
    REQUIRE(evaluate_assembly_eligibility(edited, current_instances({ first_saved_id, second_saved_id })));
    REQUIRE_THAT(edited.assemble_items()[0].transform[9], Catch::Matchers::WithinAbs(60.0, 0.001));
    REQUIRE_THAT(edited.assemble_items()[0].transform[10], Catch::Matchers::WithinAbs(60.0, 0.001));

    // Without cached assembly data no snapshot is produced.
    AssemblySourceCache empty_source;
    std::string empty_xml = "unchanged";
    REQUIRE_FALSE(empty_source.make_snapshot_xml(model, false, empty_xml));
    REQUIRE(empty_xml.empty());
}

TEST_CASE("Assembly source cache restores live instances from a snapshot", "[AssemblySourceCache]")
{
    const std::string snapshot = make_snapshot_xml(
        snapshot_item(101, 0.0, 10.0, 10.0) +
        snapshot_item(102, 10.0, 20.0, 20.0));
    AssemblySourceCache cache;
    std::string error;
    REQUIRE(cache.load_from_snapshot_xml(snapshot, error));

    Model model;
    ModelInstance* first = add_assembly_instance(model, 101, Vec3d(100.0, 100.0, 0.0), Vec3d::Zero(), Vec3d::Zero());
    ModelInstance* second = add_assembly_instance(model, 102, Vec3d(120.0, 100.0, 10.0), Vec3d::Zero(), Vec3d::Zero());
    first->set_assemble_transformation(first->get_transformation());
    second->set_assemble_transformation(second->get_transformation());

    REQUIRE(cache.apply_to_model(model) == 2);
    REQUIRE(first->is_assemble_initialized());
    REQUIRE(second->is_assemble_initialized());
    REQUIRE_THAT(first->get_assemble_transformation().get_matrix()(0, 3), Catch::Matchers::WithinAbs(50.0, 0.001));
    REQUIRE_THAT(first->get_assemble_transformation().get_matrix()(2, 3), Catch::Matchers::WithinAbs(10.0, 0.001));
    REQUIRE_THAT(first->get_offset_to_assembly()(2), Catch::Matchers::WithinAbs(10.0, 0.001));
    REQUIRE_THAT(second->get_assemble_transformation().get_matrix()(2, 3), Catch::Matchers::WithinAbs(20.0, 0.001));
    REQUIRE_THAT(second->get_offset_to_assembly()(2), Catch::Matchers::WithinAbs(20.0, 0.001));

    // Instances that are not part of the snapshot stay untouched.
    ModelInstance* unmatched = add_assembly_instance(model, 999, Vec3d(10.0, 10.0, 0.0), Vec3d::Zero(), Vec3d::Zero());
    unmatched->set_assemble_transformation(unmatched->get_transformation());
    const Vec3d unmatched_before = unmatched->get_offset_to_assembly();
    REQUIRE(cache.apply_to_model(model) == 2);
    REQUIRE(unmatched->get_offset_to_assembly().isApprox(unmatched_before));
    REQUIRE_THAT(unmatched->get_assemble_transformation().get_matrix()(2, 3), Catch::Matchers::WithinAbs(0.0, 0.001));
}

TEST_CASE("3MF export stores the assembly snapshot that loading prefers", "[AssemblySourceCache][3mf]")
{
    Model model;
    const std::string src_file = std::string(TEST_DATA_DIR) + "/test_3mf/Prusa.stl";
    REQUIRE(load_stl(src_file.c_str(), &model));
    const boost::filesystem::path backup_dir =
        boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("orca_assembly_export_backup_%%%%-%%%%");
    boost::filesystem::create_directories(backup_dir);
    model.set_backup_path(backup_dir.string());
    REQUIRE_FALSE(model.objects.empty());
    model.add_default_instances();
    REQUIRE_FALSE(model.objects[0]->instances.empty());

    ModelObject*   second_object = model.add_object(*model.objects[0]);
    REQUIRE(second_object != nullptr);
    REQUIRE_FALSE(second_object->instances.empty());
    ModelInstance* first  = model.objects[0]->instances[0];
    ModelInstance* second = second_object->instances[0];
    first->loaded_id      = 101;
    second->loaded_id     = 102;
    first->set_offset(Vec3d(100.0, 100.0, 0.0));
    first->set_assemble_from_transform(translation_transform(50.0, 50.0, 10.0));
    first->set_offset_to_assembly(Vec3d(0.0, 0.0, 10.0));
    second->set_offset(Vec3d(120.0, 100.0, 10.0));
    second->set_assemble_from_transform(translation_transform(50.0, 50.0, 20.0));
    second->set_offset_to_assembly(Vec3d(0.0, 0.0, 20.0));

    AssemblySourceCache source;
    std::string error;
    REQUIRE(source.load_from_raw_xml(
        make_model_xml(build_item(2, 100.0, 100.0, 0.0) + build_item(3, 120.0, 100.0, 10.0)),
        make_settings_xml(plate_instance(2, 0, 101) + plate_instance(3, 0, 102),
                          assemble_item(2, 0, 50.0, 50.0, 10.0, 0.0, 0.0, 10.0)
                              + assemble_item(3, 0, 50.0, 50.0, 20.0, 0.0, 0.0, 20.0)),
        error));
    std::string snapshot_xml;
    REQUIRE(source.make_snapshot_xml(model, true, snapshot_xml));
    REQUIRE_FALSE(snapshot_xml.empty());

    // Only the options touched by the non-sliced project export path are needed here.
    DynamicPrintConfig config;
    config.set_key_value("timelapse_type", new ConfigOptionEnum<TimelapseType>(tlTraditional));
    auto* filament_map = new ConfigOptionInts();
    filament_map->values = { 1 };
    config.set_key_value("filament_map", filament_map);
    PlateData*        plate  = new PlateData();
    plate->plate_index       = 0;
    plate->objects_and_instances = { { 0, 0 }, { 1, 0 } };
    PlateDataPtrs plates{ plate };

    const boost::filesystem::path archive_path =
        boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("orca_assembly_export_%%%%-%%%%.3mf");
    const std::string archive_path_str = archive_path.string();
    StoreParams store;
    store.path                  = archive_path_str.c_str();
    store.model                 = &model;
    store.plate_data_list       = plates;
    store.config                = &config;
    store.strategy              = SaveStrategy::Silence | SaveStrategy::SkipStatic | SaveStrategy::UseLoadedId | SaveStrategy::Zip64;
    store.assembly_snapshot_xml = snapshot_xml;
    REQUIRE(store_bbs_3mf(store));

    AssemblySourceCache exported;
    REQUIRE(exported.load_from_3mf_file(archive_path_str, error));
    REQUIRE(exported.is_loaded_from_snapshot());
    REQUIRE(exported.assemble_items().size() == 2);
    REQUIRE(evaluate_assembly_eligibility(exported, current_instances({ 101, 102 })));
    REQUIRE_THAT(exported.assemble_items()[0].transform[9], Catch::Matchers::WithinAbs(50.0, 0.001));
    REQUIRE_THAT(exported.assemble_items()[1].offset[2], Catch::Matchers::WithinAbs(20.0, 0.001));

    release_PlateData_list(plates);
    boost::system::error_code ec;
    boost::filesystem::remove(archive_path, ec);
    boost::filesystem::remove_all(backup_dir, ec);
}

TEST_CASE("Assembly source-only export keeps build and plate metadata without mesh resources",
          "[AssemblySourceCache][3mf]")
{
    Model model;
    const std::string src_file = std::string(TEST_DATA_DIR) + "/test_3mf/Prusa.stl";
    REQUIRE(load_stl(src_file.c_str(), &model));
    REQUIRE_FALSE(model.objects.empty());
    model.add_default_instances();
    REQUIRE_FALSE(model.objects[0]->instances.empty());
    model.objects[0]->instances[0]->loaded_id = 101;

    DynamicPrintConfig config;
    config.set_key_value("timelapse_type", new ConfigOptionEnum<TimelapseType>(tlTraditional));
    auto* filament_map = new ConfigOptionInts();
    filament_map->values = { 1 };
    config.set_key_value("filament_map", filament_map);

    PlateData* plate = new PlateData();
    plate->plate_index = 0;
    plate->objects_and_instances = { { 0, 0 } };
    PlateDataPtrs plates{ plate };

    const boost::filesystem::path archive_path =
        boost::filesystem::temp_directory_path() / boost::filesystem::unique_path("orca_assembly_source_only_%%%%-%%%%.3mf");
    const std::string archive_path_str = archive_path.string();
    StoreParams store;
    store.path            = archive_path_str.c_str();
    store.model           = &model;
    store.plate_data_list = plates;
    store.config          = &config;
    store.strategy        = SaveStrategy::Silence | SaveStrategy::SkipStatic | SaveStrategy::UseLoadedId |
                            SaveStrategy::Zip64 | SaveStrategy::AssemblySourceOnly;
    REQUIRE(store_bbs_3mf(store));

    AssemblySourceCache exported;
    std::string error;
    REQUIRE(exported.load_from_3mf_file(archive_path_str, error));
    REQUIRE_FALSE(exported.is_loaded_from_snapshot());
    REQUIRE(exported.build_items().size() == 1);
    CHECK(exported.raw_3dmodel_xml.find("<mesh") == std::string::npos);
    CHECK(exported.raw_3dmodel_xml.find("<component") == std::string::npos);
    CHECK(exported.raw_3dmodel_xml.find("<build>") != std::string::npos);
    CHECK(exported.raw_model_settings_xml.find("<model_instance>") != std::string::npos);

    int object_id = -1;
    int instance_id = -1;
    CHECK(exported.resolve_identify_id(101, object_id, instance_id));

    release_PlateData_list(plates);
    boost::system::error_code ec;
    boost::filesystem::remove(archive_path, ec);
}

TEST_CASE("Assembly source cache composes Bambu volume-level assemble items", "[AssemblySourceCache]")
{
    auto object_with_matrix = [](int object_id, const std::string& matrix_4x4) {
        return "  <object id=\"" + std::to_string(object_id) + "\">\n"
               "    <part id=\"" + std::to_string(object_id - 1) + "\" subtype=\"normal_part\">\n"
               "      <metadata key=\"matrix\" value=\"" + matrix_4x4 + "\"/>\n"
               "    </part>\n"
               "  </object>\n";
    };
    auto volume_assemble_item = [](int object_id, const std::string& transform_12) {
        return "    <assemble_item object_id=\"" + std::to_string(object_id) + "\" volume_id=\"0\" transform=\"" +
               transform_12 + "\"/>\n";
    };

    const std::string objects_xml =
        object_with_matrix(32, "1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1") +
        object_with_matrix(18, "1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1") +
        object_with_matrix(22, "1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1") +
        object_with_matrix(38, "1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1") +
        object_with_matrix(42, "1 0 0 0 0 1 0 0 0 0 1 1.74 0 0 0 1");

    const std::string plates_xml =
        plate_instance(32, 0, 101) +
        plate_instance(18, 0, 102) +
        plate_instance(22, 0, 103) +
        plate_instance(38, 0, 104) +
        plate_instance(42, 0, 105);

    const std::string model_xml = make_model_xml(
        build_item(32, 0.0, 0.0, 0.0) +
        build_item(18, 10.0, 0.0, 0.0) +
        build_item(22, 20.0, 0.0, 0.0) +
        build_item(38, 141.52, 0.0, 15.17) +
        build_item(42, 40.0, 0.0, 0.0));

    const std::string assemble_xml =
        // Main model parts share instance transform (0, 0, 110) and differ in volume_id="0".
        assemble_item(32, 0, 0.0, 0.0, 110.0, 0.0, 0.0, 0.0) +
        volume_assemble_item(32, "1 0 0 0 1 0 0 0 1 0 0 -102.87") +
        assemble_item(18, 0, 0.0, 0.0, 110.0, 0.0, 0.0, 0.0) +
        volume_assemble_item(18, "1 0 0 0 1 0 0 0 1 -7.37 -21.60 -86.58") +
        assemble_item(22, 0, 0.0, 0.0, 110.0, 0.0, 0.0, 0.0) +
        volume_assemble_item(22, "1 0 0 0 1 0 0 0 1 0.59 -25.71 82.38") +
        // Side replacement head with identity part matrix and volume_id="0" = identity.
        assemble_item(38, 0, 141.52, 0.0, 15.17, 0.0, 0.0, 0.0) +
        volume_assemble_item(38, "1 0 0 0 1 0 0 0 1 0 0 0") +
        // Part with non-zero <part><metadata key="matrix"> Z offset (+1.74).
        assemble_item(42, 0, 0.0, 0.0, 110.0, 0.0, 0.0, 0.0) +
        volume_assemble_item(42, "1 0 0 0 1 0 0 0 1 0 0 1.74");

    const std::string settings_xml =
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
        "<config>\n" + objects_xml + plates_xml + "  <assemble>\n" + assemble_xml + "  </assemble>\n</config>\n";

    AssemblySourceCache cache;
    std::string error;
    REQUIRE(cache.load_from_raw_xml(model_xml, settings_xml, error));
    REQUIRE(evaluate_assembly_eligibility(cache, current_instances({ 101, 102, 103, 104, 105 })));
    REQUIRE(cache.is_assembly_eligible);

    auto find_item = [&cache](int object_id) -> const AssemblyAssembleItem& {
        for (const auto& item : cache.assemble_items()) {
            if (item.object_id == object_id)
                return item;
        }
        FAIL("assemble item not found");
        return cache.assemble_items().front();
    };

    const auto& base = find_item(32);
    CHECK(base.has_volume_assemble);
    CHECK_THAT(base.transform[9], Catch::Matchers::WithinAbs(0.0, 1e-4));
    CHECK_THAT(base.transform[10], Catch::Matchers::WithinAbs(0.0, 1e-4));
    CHECK_THAT(base.transform[11], Catch::Matchers::WithinAbs(7.13, 1e-4));

    const auto& shoe = find_item(18);
    CHECK_THAT(shoe.transform[9], Catch::Matchers::WithinAbs(-7.37, 1e-4));
    CHECK_THAT(shoe.transform[10], Catch::Matchers::WithinAbs(-21.60, 1e-4));
    CHECK_THAT(shoe.transform[11], Catch::Matchers::WithinAbs(23.42, 1e-4));

    const auto& head = find_item(22);
    CHECK_THAT(head.transform[9], Catch::Matchers::WithinAbs(0.59, 1e-4));
    CHECK_THAT(head.transform[10], Catch::Matchers::WithinAbs(-25.71, 1e-4));
    CHECK_THAT(head.transform[11], Catch::Matchers::WithinAbs(192.38, 1e-4));

    const auto& side_head = find_item(38);
    CHECK_THAT(side_head.transform[9], Catch::Matchers::WithinAbs(141.52, 1e-4));
    CHECK_THAT(side_head.transform[10], Catch::Matchers::WithinAbs(0.0, 1e-4));
    CHECK_THAT(side_head.transform[11], Catch::Matchers::WithinAbs(15.17, 1e-4));

    const auto& floor = find_item(42);
    CHECK_THAT(floor.transform[9], Catch::Matchers::WithinAbs(0.0, 1e-4));
    CHECK_THAT(floor.transform[10], Catch::Matchers::WithinAbs(0.0, 1e-4));
    CHECK_THAT(floor.transform[11], Catch::Matchers::WithinAbs(110.0, 1e-4));

    // Verify apply_to_model uses live volume matrix (handles both folded Identity and non-Identity).
    {
        Model model;
        ModelInstance* inst_base = add_assembly_instance(model, 101, Vec3d::Zero(), Vec3d::Zero(), Vec3d::Zero());
        ModelInstance* inst_shoe = add_assembly_instance(model, 102, Vec3d::Zero(), Vec3d::Zero(), Vec3d::Zero());
        ModelInstance* inst_head = add_assembly_instance(model, 103, Vec3d::Zero(), Vec3d::Zero(), Vec3d::Zero());
        ModelInstance* inst_side = add_assembly_instance(model, 104, Vec3d::Zero(), Vec3d::Zero(), Vec3d::Zero());
        ModelInstance* inst_floor = add_assembly_instance(model, 105, Vec3d(40.0, 0.0, 1.74), Vec3d::Zero(), Vec3d::Zero());
        // Simulate a volume whose offset was folded into the instance (live_vol = Identity).
        inst_floor->get_object()->add_volume(TriangleMesh{});

        REQUIRE(cache.apply_to_model(model) == 5);
        CHECK_THAT(inst_base->get_assemble_transformation().get_matrix()(2, 3), Catch::Matchers::WithinAbs(7.13, 1e-4));
        CHECK_THAT(inst_shoe->get_assemble_transformation().get_matrix()(0, 3), Catch::Matchers::WithinAbs(-7.37, 1e-4));
        CHECK_THAT(inst_shoe->get_assemble_transformation().get_matrix()(2, 3), Catch::Matchers::WithinAbs(23.42, 1e-4));
        CHECK_THAT(inst_head->get_assemble_transformation().get_matrix()(2, 3), Catch::Matchers::WithinAbs(192.38, 1e-4));
        CHECK_THAT(inst_side->get_assemble_transformation().get_matrix()(0, 3), Catch::Matchers::WithinAbs(141.52, 1e-4));
        CHECK_THAT(inst_floor->get_assemble_transformation().get_matrix()(2, 3), Catch::Matchers::WithinAbs(111.74, 1e-4));

        // make_snapshot_xml() live path must preserve the composed 3D assembly.
        std::string live_snapshot;
        REQUIRE(cache.make_snapshot_xml(model, true, live_snapshot));
        AssemblySourceCache live_saved;
        REQUIRE(live_saved.load_from_snapshot_xml(live_snapshot, error));
        REQUIRE(evaluate_assembly_eligibility(live_saved, current_instances({ 101, 102, 103, 104, 105 })));

        // Flatten live assembly transforms to exercise cached fallback with folded live volume.
        for (ModelObject* obj : model.objects) {
            for (ModelInstance* inst : obj->instances) {
                inst->set_assemble_transformation(inst->get_transformation());
                inst->set_offset_to_assembly(Vec3d::Zero());
            }
        }
        std::string fallback_snapshot;
        REQUIRE(cache.make_snapshot_xml(model, true, fallback_snapshot));
        AssemblySourceCache fallback_saved;
        REQUIRE(fallback_saved.load_from_snapshot_xml(fallback_snapshot, error));
        REQUIRE(evaluate_assembly_eligibility(fallback_saved, current_instances({ 101, 102, 103, 104, 105 })));
        // Item 4 is floor (object 42, identify_id 105): folded live_vol=Identity -> assemble Z = 111.74, build Z = 1.74.
        CHECK_THAT(fallback_saved.assemble_items()[4].transform[11], Catch::Matchers::WithinAbs(111.74, 1e-4));
        CHECK_THAT(fallback_saved.build_items()[4].transform[11], Catch::Matchers::WithinAbs(1.74, 1e-4));
    }

    // Verify apply_to_model when live volume still carries a non-identity matrix.
    {
        Model model;
        ModelInstance* inst_floor = add_assembly_instance(model, 105, Vec3d(40.0, 0.0, 0.0), Vec3d::Zero(), Vec3d::Zero());
        ModelVolume* vol = inst_floor->get_object()->add_volume(TriangleMesh{});
        vol->set_offset(Vec3d(0.0, 0.0, 1.74));
        REQUIRE(cache.apply_to_model(model) == 1);
        CHECK_THAT(inst_floor->get_assemble_transformation().get_matrix()(2, 3), Catch::Matchers::WithinAbs(110.0, 1e-4));
    }

    // Order independence: volume_id="0" appearing before instance_id="0" gives identical result.
    {
        const std::string reversed_settings =
            "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            "<config>\n" + objects_xml + plates_xml + "  <assemble>\n" +
            volume_assemble_item(32, "1 0 0 0 1 0 0 0 1 0 0 -102.87") +
            assemble_item(32, 0, 0.0, 0.0, 110.0, 0.0, 0.0, 0.0) +
            volume_assemble_item(18, "1 0 0 0 1 0 0 0 1 -7.37 -21.60 -86.58") +
            assemble_item(18, 0, 0.0, 0.0, 110.0, 0.0, 0.0, 0.0) +
            "  </assemble>\n</config>\n";
        AssemblySourceCache reversed_cache;
        REQUIRE(reversed_cache.load_from_raw_xml(
            make_model_xml(build_item(32, 0.0, 0.0, 0.0) + build_item(18, 10.0, 0.0, 0.0)),
            reversed_settings, error));
        REQUIRE(evaluate_assembly_eligibility(reversed_cache, current_instances({ 101, 102 })));
        CHECK_THAT(reversed_cache.assemble_items()[0].transform[11], Catch::Matchers::WithinAbs(7.13, 1e-4));
        CHECK_THAT(reversed_cache.assemble_items()[1].transform[11], Catch::Matchers::WithinAbs(23.42, 1e-4));
    }

    // Singular volume_id="0" transform must make assembly ineligible.
    {
        const std::string singular_settings =
            "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            "<config>\n" + objects_xml + plates_xml + "  <assemble>\n" +
            assemble_item(32, 0, 0.0, 0.0, 110.0, 0.0, 0.0, 0.0) +
            volume_assemble_item(32, "0 0 0 0 0 0 0 0 1 0 0 -102.87") +
            assemble_item(18, 0, 0.0, 0.0, 110.0, 0.0, 0.0, 0.0) +
            volume_assemble_item(18, "1 0 0 0 1 0 0 0 1 -7.37 -21.60 -86.58") +
            "  </assemble>\n</config>\n";
        AssemblySourceCache singular_cache;
        REQUIRE(singular_cache.load_from_raw_xml(
            make_model_xml(build_item(32, 0.0, 0.0, 0.0) + build_item(18, 10.0, 0.0, 0.0)),
            singular_settings, error));
        REQUIRE_FALSE(evaluate_assembly_eligibility(singular_cache, current_instances({ 101, 102 })));
        REQUIRE_THAT(singular_cache.ineligible_reason, Catch::Matchers::ContainsSubstring("singular"));
    }
}
