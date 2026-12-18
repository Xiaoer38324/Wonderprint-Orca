#ifndef slic3r_Format_AssemblySourceCache_hpp_
#define slic3r_Format_AssemblySourceCache_hpp_

#include <array>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

namespace Slic3r {

// One printable item from the original 3D/3dmodel.model <build> node.
struct AssemblyBuildItem
{
    int                object_id       { -1 };
    int                instance_id     { -1 };
    std::array<double, 12> transform  { 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0 };
    bool               printable       { true };
    bool               transform_valid { false };
};

// One item from the original Metadata/model_settings.config <assemble> node.
struct AssemblyAssembleItem
{
    int                object_id       { -1 };
    int                instance_id     { -1 };
    std::array<double, 12> transform  { 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0 };
    std::array<double, 3>  offset     { 0.0, 0.0, 0.0 };
    bool               transform_valid { false };
    bool               offset_valid    { false };
};

// A printable instance that is currently placed on a non-empty printable plate.
// identify_id is ModelInstance::loaded_id, which is the identify_id stored for the
// instance in the original model_settings.config plate data.
struct AssemblyCurrentInstance
{
    int identify_id { 0 };
};

// Raw 3MF source files plus the structured summary parsed from them.
//
// The raw strings are kept in their original archive form because they are also sent
// to GRender for the final assembly. The remaining fields are only a runtime cache.
struct AssemblySourceCache
{
    std::string raw_3dmodel_xml;
    std::string raw_model_settings_xml;
    bool        has_valid_files    { false };
    bool        is_assembly_eligible { false };
    std::string ineligible_reason;

    void clear();

    // Read the main .model file (resolved through _rels/.rels) and
    // Metadata/model_settings.config from a 3MF archive. The files are cached verbatim.
    // Returns false if the files cannot be read; error_out receives a diagnostic.
    bool load_from_3mf_file(const std::string& path, std::string& error_out);

    // Parse already extracted raw XML. This is used by load_from_3mf_file() and is also
    // exposed so unit tests can evaluate deterministic XML snippets without a zip archive.
    bool load_from_raw_xml(const std::string& model_xml,
                           const std::string& settings_xml,
                           std::string&       error_out);

    bool resolve_identify_id(int identify_id, int& object_id, int& instance_id) const;

    const std::vector<AssemblyBuildItem>&    build_items() const { return m_build_items; }
    const std::vector<AssemblyAssembleItem>& assemble_items() const { return m_assemble_items; }

private:
    std::vector<AssemblyBuildItem>    m_build_items;
    std::vector<AssemblyAssembleItem> m_assemble_items;
    std::unordered_map<int, std::pair<int, int>> m_identify_map;
    bool m_model_xml_parsed    { false };
    bool m_settings_xml_parsed { false };
    std::string m_parse_error;

    friend bool evaluate_assembly_eligibility(AssemblySourceCache& cache,
                                              const std::vector<AssemblyCurrentInstance>& current_instances);
};

// Recompute cache.is_assembly_eligible and cache.ineligible_reason from the cached raw
// 3MF summary and the currently printable project instances. Returns the new eligibility.
//
// Eligibility rules:
//   * A <build> with printable items and at least two valid, unique <assemble_item> entries.
//   * Every current printable object maps to a printable build item and its assemble item.
//   * Every effective assemble transform/offset is finite and its 3x3 linear part is invertible.
//   * All assemble anchors (T - offset) form a single cluster with a 1.0 mm tolerance.
//   * The assemble Z coordinates are not just a flattened plate layout.
bool evaluate_assembly_eligibility(AssemblySourceCache& cache,
                                   const std::vector<AssemblyCurrentInstance>& current_instances);

} // namespace Slic3r

#endif // slic3r_Format_AssemblySourceCache_hpp_
