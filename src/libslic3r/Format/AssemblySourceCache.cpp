#include "AssemblySourceCache.hpp"
#include "../Model.hpp"

#include <algorithm>
#include <charconv>
#include <cctype>
#include <cmath>
#include <cstring>
#include <iomanip>
#include <limits>
#include <locale>
#include <map>
#include <set>
#include <sstream>
#include <string_view>

#include <expat.h>
#include <fast_float/fast_float.h>
#include <miniz.h>

namespace Slic3r {

namespace {

constexpr const char* RELS_FILE            = "_rels/.rels";
constexpr const char* DEFAULT_MODEL_FILE   = "3D/3dmodel.model";
constexpr const char* MODEL_SETTINGS_FILE  = "Metadata/model_settings.config";
constexpr double      FLAT_Z_EPS_MM        = 0.2;
constexpr double      FLAT_OFFSET_EPS_MM   = 0.05;
constexpr double      FLAT_Z_SPAN_MM       = 5.0;
constexpr double      FLAT_RATIO_THRESHOLD = 0.9;
constexpr double      DET_EPS              = 1e-6;

struct XmlParserGuard
{
    XML_Parser parser { nullptr };

    XmlParserGuard()
        : parser(XML_ParserCreate(nullptr))
    {
    }
    ~XmlParserGuard()
    {
        if (parser != nullptr)
            XML_ParserFree(parser);
    }
    XmlParserGuard(const XmlParserGuard&) = delete;
    XmlParserGuard& operator=(const XmlParserGuard&) = delete;
};

const char* xml_attr(const char** attributes, const char* key)
{
    if (attributes == nullptr || key == nullptr)
        return nullptr;
    for (const char** attr = attributes; *attr != nullptr; attr += 2) {
        if (std::strcmp(attr[0], key) == 0)
            return attr[1];
    }
    return nullptr;
}

bool parse_int_attr(const char* text, int& value)
{
    if (text == nullptr)
        return false;
    const char* end = text + std::strlen(text);
    while (text < end && std::isspace(static_cast<unsigned char>(*text)) != 0)
        ++text;
    if (text == end)
        return false;
    auto result = std::from_chars(text, end, value);
    if (result.ec != std::errc() || result.ptr != end)
        return false;
    return true;
}

bool parse_double_array(const char* text, size_t count, double* out)
{
    if (text == nullptr || out == nullptr)
        return false;

    const char* begin = text;
    const char* end   = text + std::strlen(text);
    const char* p     = begin;
    for (size_t i = 0; i < count; ++i) {
        while (p < end && std::isspace(static_cast<unsigned char>(*p)) != 0)
            ++p;
        if (p == end)
            return false;

        const char* token_begin = p;
        while (p < end && std::isspace(static_cast<unsigned char>(*p)) == 0)
            ++p;

        double value = 0.0;
        auto result = fast_float::from_chars(token_begin, p, value);
        if (result.ec != std::errc() || result.ptr != p || !std::isfinite(value))
            return false;
        out[i] = value;
    }

    while (p < end && std::isspace(static_cast<unsigned char>(*p)) != 0)
        ++p;
    return p == end;
}

bool parse_transform(const char* text, std::array<double, 12>& transform)
{
    if (text == nullptr)
        return true; // 3MF default is identity.
    return parse_double_array(text, transform.size(), transform.data());
}

bool parse_offset(const char* text, std::array<double, 3>& offset)
{
    if (text == nullptr)
        return true; // model_settings default is zero.
    return parse_double_array(text, offset.size(), offset.data());
}

bool parse_part_matrix_4x4(const char* text, std::array<double, 12>& out)
{
    if (text == nullptr)
        return true; // Default is identity.
    std::array<double, 16> m{};
    if (!parse_double_array(text, m.size(), m.data()))
        return false;
    // <part><metadata key="matrix"> is stored as 4x4 row-major, while 3MF transforms
    // use 4x3 column-major layout (out[c * 3 + r]).
    for (size_t c = 0; c < 4; ++c)
        for (size_t r = 0; r < 3; ++r)
            out[c * 3 + r] = m[r * 4 + c];
    return true;
}

bool is_printable_attr(const char* text)
{
    if (text == nullptr)
        return true;
    std::string value(text);
    std::transform(value.begin(), value.end(), value.begin(), [](unsigned char c) { return static_cast<char>(std::tolower(c)); });
    return value != "0" && value != "false";
}

double determinant(const std::array<double, 12>& t)
{
    // The 12 values are stored as a 4x3 row-vector matrix. After the transpose used by
    // Transform3d, the 3x3 linear block has these rows:
    //   (m0, m3, m6), (m1, m4, m7), (m2, m5, m8).
    const double m00 = t[0], m01 = t[3], m02 = t[6];
    const double m10 = t[1], m11 = t[4], m12 = t[7];
    const double m20 = t[2], m21 = t[5], m22 = t[8];
    return m00 * (m11 * m22 - m12 * m21)
         - m01 * (m10 * m22 - m12 * m20)
         + m02 * (m10 * m21 - m11 * m20);
}

bool has_invertible_linear_part(const std::array<double, 12>& t)
{
    const double det = determinant(t);
    return std::isfinite(det) && std::fabs(det) > DET_EPS;
}

Transform3d transform_from_3mf_array(const std::array<double, 12>& values)
{
    Transform3d transform = Transform3d::Identity();
    for (int c = 0; c < 4; ++c)
        for (int r = 0; r < 3; ++r)
            transform(r, c) = values[static_cast<size_t>(c) * 3 + static_cast<size_t>(r)];
    return transform;
}

std::array<double, 12> transform_to_3mf_array(const Transform3d& transform)
{
    std::array<double, 12> values;
    for (int c = 0; c < 4; ++c)
        for (int r = 0; r < 3; ++r)
            values[static_cast<size_t>(c) * 3 + static_cast<size_t>(r)] = transform(r, c);
    return values;
}

void write_double_array(std::ostringstream& out, const double* values, size_t count)
{
    for (size_t i = 0; i < count; ++i) {
        if (i != 0)
            out << ' ';
        out << values[i];
    }
}

std::string serialize_snapshot_items(const std::vector<AssemblySnapshotItem>& items)
{
    std::ostringstream out;
    out.imbue(std::locale::classic());
    out << std::setprecision(std::numeric_limits<double>::max_digits10);
    out << "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
    out << "<wonderprint_assembly version=\"" << ASSEMBLY_SNAPSHOT_VERSION << "\">\n";
    for (const AssemblySnapshotItem& item : items) {
        out << "  <item identify_id=\"" << item.identify_id << "\" printable=\"" << (item.printable ? 1 : 0)
            << "\" build_transform=\"";
        write_double_array(out, item.build_transform.data(), item.build_transform.size());
        out << "\" assemble_transform=\"";
        write_double_array(out, item.assemble_transform.data(), item.assemble_transform.size());
        out << "\" offset=\"";
        write_double_array(out, item.offset.data(), item.offset.size());
        out << "\"/>\n";
    }
    out << "</wonderprint_assembly>\n";
    return out.str();
}

// Build equivalent compact XML documents for the cache's raw_* fields when the cache
// was populated from a dedicated snapshot. The documents are also handy for debugging
// and keep the invariant that has_valid_files implies non-empty raw XML.
void make_snapshot_documents(const std::vector<AssemblySnapshotItem>& items,
                             std::string&                                model_xml,
                             std::string&                                settings_xml)
{
    std::ostringstream model;
    model.imbue(std::locale::classic());
    model << std::setprecision(std::numeric_limits<double>::max_digits10);
    model << "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
          << "<model unit=\"millimeter\">\n"
          << "  <build>\n";
    for (size_t i = 0; i < items.size(); ++i) {
        const AssemblySnapshotItem& item = items[i];
        model << "    <item objectid=\"" << (i + 1) << "\" transform=\"";
        write_double_array(model, item.build_transform.data(), item.build_transform.size());
        model << "\" printable=\"" << (item.printable ? 1 : 0) << "\"/>\n";
    }
    model << "  </build>\n"
          << "</model>\n";

    std::ostringstream settings;
    settings.imbue(std::locale::classic());
    settings << std::setprecision(std::numeric_limits<double>::max_digits10);
    settings << "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
             << "<config>\n"
             << "  <plate>\n";
    for (size_t i = 0; i < items.size(); ++i) {
        settings << "    <model_instance>\n"
                 << "      <metadata key=\"object_id\" value=\"" << (i + 1) << "\"/>\n"
                 << "      <metadata key=\"instance_id\" value=\"0\"/>\n"
                 << "      <metadata key=\"identify_id\" value=\"" << items[i].identify_id << "\"/>\n"
                 << "    </model_instance>\n";
    }
    settings << "  </plate>\n"
             << "  <assemble>\n";
    for (size_t i = 0; i < items.size(); ++i) {
        const AssemblySnapshotItem& item = items[i];
        settings << "    <assemble_item object_id=\"" << (i + 1) << "\" instance_id=\"0\" transform=\"";
        write_double_array(settings, item.assemble_transform.data(), item.assemble_transform.size());
        settings << "\" offset=\"";
        write_double_array(settings, item.offset.data(), item.offset.size());
        settings << "\"/>\n";
    }
    settings << "  </assemble>\n"
             << "</config>\n";

    model_xml    = model.str();
    settings_xml = settings.str();
}

struct ModelXmlState
{
    std::vector<AssemblyBuildItem> items;
    std::vector<std::string>       stack;
    std::unordered_map<int, int>   next_instance;
    std::string                    error;
};

void XMLCALL model_start_element(void* user_data, const char* name, const char** attributes)
{
    auto& state = *static_cast<ModelXmlState*>(user_data);
    if (!state.error.empty())
        return;

    if (std::strcmp(name, "item") == 0 && !state.stack.empty() && state.stack.back() == "build") {
        int object_id = -1;
        if (!parse_int_attr(xml_attr(attributes, "objectid"), object_id) || object_id < 0) {
            state.error = "A <build><item> is missing a valid objectid.";
            return;
        }

        AssemblyBuildItem item;
        item.object_id   = object_id;
        item.instance_id = state.next_instance[object_id]++;
        item.printable   = is_printable_attr(xml_attr(attributes, "printable"));
        item.transform_valid = parse_transform(xml_attr(attributes, "transform"), item.transform);
        state.items.push_back(item);
    }

    state.stack.emplace_back(name);
}

void XMLCALL model_end_element(void* user_data, const char* name)
{
    auto& state = *static_cast<ModelXmlState*>(user_data);
    if (!state.stack.empty() && state.stack.back() == name)
        state.stack.pop_back();
}

struct SettingsXmlState
{
    std::vector<AssemblyAssembleItem> assemble_items;
    std::unordered_map<int, std::pair<int, int>> identify_map;
    std::unordered_map<int, std::pair<std::array<double, 12>, bool>> volume_assemble_map;
    std::unordered_map<int, std::pair<std::array<double, 12>, bool>> first_part_matrices;
    std::vector<std::string> stack;
    bool in_model_instance   { false };
    int  model_object_id     { -1 };
    int  model_instance_id   { -1 };
    int  identify_id         { -1 };
    bool in_object           { false };
    int  current_object_id   { -1 };
    int  current_part_index  { -1 };
    bool in_part             { false };
    std::string error;

    void reset_model_instance()
    {
        in_model_instance = false;
        model_object_id   = -1;
        model_instance_id = -1;
        identify_id       = -1;
    }

    void reset_object()
    {
        in_object          = false;
        current_object_id  = -1;
        current_part_index = -1;
        in_part            = false;
    }
};

void XMLCALL settings_start_element(void* user_data, const char* name, const char** attributes)
{
    auto& state = *static_cast<SettingsXmlState*>(user_data);
    if (!state.error.empty())
        return;

    if (std::strcmp(name, "object") == 0 && !state.stack.empty() && state.stack.back() == "config") {
        state.reset_object();
        int object_id = -1;
        if (parse_int_attr(xml_attr(attributes, "id"), object_id) && object_id >= 0) {
            state.in_object         = true;
            state.current_object_id = object_id;
        }
    } else if (state.in_object && std::strcmp(name, "part") == 0 && !state.stack.empty() && state.stack.back() == "object") {
        ++state.current_part_index;
        state.in_part = true;
    } else if (state.in_part && state.current_object_id >= 0 && state.current_part_index == 0
               && std::strcmp(name, "metadata") == 0 && !state.stack.empty() && state.stack.back() == "part") {
        const char* key   = xml_attr(attributes, "key");
        const char* value = xml_attr(attributes, "value");
        if (key != nullptr && value != nullptr && std::strcmp(key, "matrix") == 0) {
            std::array<double, 12> part_mat{ 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0 };
            const bool valid = parse_part_matrix_4x4(value, part_mat);
            state.first_part_matrices.emplace(state.current_object_id, std::make_pair(part_mat, valid));
        }
    } else if (std::strcmp(name, "assemble_item") == 0 && !state.stack.empty() && state.stack.back() == "assemble") {
        const char* instance_id_attr = xml_attr(attributes, "instance_id");
        const char* volume_id_attr   = xml_attr(attributes, "volume_id");
        if (instance_id_attr != nullptr) {
            AssemblyAssembleItem item;
            if (parse_int_attr(xml_attr(attributes, "object_id"), item.object_id)
                && parse_int_attr(instance_id_attr, item.instance_id)
                && item.object_id >= 0 && item.instance_id >= 0) {
                item.transform_valid = parse_transform(xml_attr(attributes, "transform"), item.transform);
                item.offset_valid    = parse_offset(xml_attr(attributes, "offset"), item.offset);
                state.assemble_items.push_back(item);
            }
        } else if (volume_id_attr != nullptr) {
            int object_id = -1;
            int volume_id = -1;
            if (parse_int_attr(xml_attr(attributes, "object_id"), object_id)
                && parse_int_attr(volume_id_attr, volume_id)
                && object_id >= 0 && volume_id == 0) {
                std::array<double, 12> vol_transform{ 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0 };
                const bool valid = parse_transform(xml_attr(attributes, "transform"), vol_transform);
                state.volume_assemble_map.emplace(object_id, std::make_pair(vol_transform, valid));
            }
        }
    } else if (std::strcmp(name, "model_instance") == 0) {
        state.reset_model_instance();
        state.in_model_instance = true;
    } else if (state.in_model_instance && std::strcmp(name, "metadata") == 0) {
        const char* key   = xml_attr(attributes, "key");
        const char* value = xml_attr(attributes, "value");
        if (key != nullptr && value != nullptr) {
            if (std::strcmp(key, "object_id") == 0) {
                parse_int_attr(value, state.model_object_id);
            } else if (std::strcmp(key, "instance_id") == 0) {
                parse_int_attr(value, state.model_instance_id);
            } else if (std::strcmp(key, "identify_id") == 0) {
                parse_int_attr(value, state.identify_id);
            }
        }
    }

    state.stack.emplace_back(name);
}

void XMLCALL settings_end_element(void* user_data, const char* name)
{
    auto& state = *static_cast<SettingsXmlState*>(user_data);

    if (std::strcmp(name, "model_instance") == 0 && state.in_model_instance) {
        if (state.model_object_id >= 0 && state.model_instance_id >= 0 && state.identify_id > 0) {
            // Keep the first mapping. A duplicate identify_id is ambiguous and will be
            // detected as an unmatched/duplicated current instance by the evaluator.
            state.identify_map.emplace(state.identify_id, std::make_pair(state.model_object_id, state.model_instance_id));
        }
        state.reset_model_instance();
    } else if (std::strcmp(name, "part") == 0 && state.in_part) {
        state.in_part = false;
    } else if (std::strcmp(name, "object") == 0 && state.in_object) {
        state.reset_object();
    }

    if (!state.stack.empty() && state.stack.back() == name)
        state.stack.pop_back();
}

struct RelsXmlState
{
    std::string model_path;
};

void XMLCALL rels_start_element(void* user_data, const char* name, const char** attributes)
{
    auto& state = *static_cast<RelsXmlState*>(user_data);
    if (std::strcmp(name, "Relationship") != 0)
        return;

    const char* type   = xml_attr(attributes, "Type");
    const char* target = xml_attr(attributes, "Target");
    if (type == nullptr || target == nullptr)
        return;

    const std::string_view type_view(type);
    constexpr std::string_view model_relationship_suffix = "/3dmodel";
    if (type_view.size() >= model_relationship_suffix.size() &&
        type_view.substr(type_view.size() - model_relationship_suffix.size()) == model_relationship_suffix &&
        *target != '\0')
        state.model_path = target;
}

bool parse_model_xml(AssemblySourceCache& cache, std::vector<AssemblyBuildItem>& items, std::string& error)
{
    ModelXmlState state;
    XmlParserGuard guard;
    if (guard.parser == nullptr) {
        error = "Unable to create the XML parser.";
        return false;
    }
    XML_SetUserData(guard.parser, &state);
    XML_SetElementHandler(guard.parser, model_start_element, model_end_element);
    if (XML_Parse(guard.parser, cache.raw_3dmodel_xml.data(), static_cast<int>(cache.raw_3dmodel_xml.size()), XML_TRUE) == XML_STATUS_ERROR) {
        std::ostringstream oss;
        oss << "Failed to parse 3dmodel.model at line " << XML_GetCurrentLineNumber(guard.parser) << ": "
            << XML_ErrorString(XML_GetErrorCode(guard.parser));
        error = oss.str();
        return false;
    }
    if (!state.error.empty()) {
        error = state.error;
        return false;
    }
    items = std::move(state.items);
    return true;
}

bool parse_settings_xml(AssemblySourceCache& cache,
                        std::vector<AssemblyAssembleItem>& assemble_items,
                        std::unordered_map<int, std::pair<int, int>>& identify_map,
                        std::string& error)
{
    SettingsXmlState state;
    XmlParserGuard guard;
    if (guard.parser == nullptr) {
        error = "Unable to create the XML parser.";
        return false;
    }
    XML_SetUserData(guard.parser, &state);
    XML_SetElementHandler(guard.parser, settings_start_element, settings_end_element);
    if (XML_Parse(guard.parser, cache.raw_model_settings_xml.data(),
                  static_cast<int>(cache.raw_model_settings_xml.size()), XML_TRUE) == XML_STATUS_ERROR) {
        std::ostringstream oss;
        oss << "Failed to parse model_settings.config at line " << XML_GetCurrentLineNumber(guard.parser) << ": "
            << XML_ErrorString(XML_GetErrorCode(guard.parser));
        error = oss.str();
        return false;
    }
    if (!state.error.empty()) {
        error = state.error;
        return false;
    }
    // Bambu Studio stores per-part assembly transforms on <assemble_item volume_id="0">.
    // Compose M_eff_orig = M_inst * M_vol * M_part_orig^-1 so archive-space assembly
    // coordinates match the build transforms and part matrices.
    for (AssemblyAssembleItem& item : state.assemble_items) {
        const auto vol_it = state.volume_assemble_map.find(item.object_id);
        if (vol_it == state.volume_assemble_map.end())
            continue;
        item.has_volume_assemble       = true;
        item.raw_instance_transform    = item.transform;
        item.volume_assemble_transform = vol_it->second.first;
        if (!vol_it->second.second) {
            item.transform_valid = false;
            continue;
        }
        const auto part_it = state.first_part_matrices.find(item.object_id);
        if (part_it != state.first_part_matrices.end()) {
            if (!part_it->second.second) {
                item.transform_valid = false;
                continue;
            }
            item.part_matrix = part_it->second.first;
        }
        if (!item.transform_valid || !has_invertible_linear_part(item.part_matrix)) {
            item.transform_valid = false;
            continue;
        }
        const Transform3d m_inst = transform_from_3mf_array(item.raw_instance_transform);
        const Transform3d m_vol  = transform_from_3mf_array(item.volume_assemble_transform);
        const Transform3d m_part = transform_from_3mf_array(item.part_matrix);
        item.transform = transform_to_3mf_array(m_inst * m_vol * m_part.inverse());
    }
    assemble_items = std::move(state.assemble_items);
    identify_map   = std::move(state.identify_map);
    return true;
}

struct SnapshotXmlState
{
    std::vector<AssemblySnapshotItem> items;
    std::vector<std::string>          stack;
    bool                              root_seen { false };
    std::string                       error;
};

void XMLCALL snapshot_start_element(void* user_data, const char* name, const char** attributes)
{
    auto& state = *static_cast<SnapshotXmlState*>(user_data);
    if (!state.error.empty())
        return;

    if (state.stack.empty()) {
        if (std::strcmp(name, "wonderprint_assembly") != 0) {
            state.error = "The assembly snapshot must start with <wonderprint_assembly>.";
            return;
        }
        int version = 0;
        if (!parse_int_attr(xml_attr(attributes, "version"), version) || version != ASSEMBLY_SNAPSHOT_VERSION) {
            state.error = "Unsupported assembly snapshot version.";
            return;
        }
        state.root_seen = true;
    } else if (state.stack.size() == 1 && std::strcmp(name, "item") == 0) {
        AssemblySnapshotItem item;
        if (!parse_int_attr(xml_attr(attributes, "identify_id"), item.identify_id) || item.identify_id <= 0) {
            state.error = "An assembly snapshot <item> is missing a valid identify_id.";
            return;
        }
        const char* build    = xml_attr(attributes, "build_transform");
        const char* assemble = xml_attr(attributes, "assemble_transform");
        const char* offset   = xml_attr(attributes, "offset");
        if (build == nullptr || !parse_double_array(build, item.build_transform.size(), item.build_transform.data())) {
            state.error = "An assembly snapshot <item> has an invalid build_transform.";
            return;
        }
        if (assemble == nullptr
            || !parse_double_array(assemble, item.assemble_transform.size(), item.assemble_transform.data())) {
            state.error = "An assembly snapshot <item> has an invalid assemble_transform.";
            return;
        }
        if (offset == nullptr || !parse_double_array(offset, item.offset.size(), item.offset.data())) {
            state.error = "An assembly snapshot <item> has an invalid offset.";
            return;
        }
        item.printable = is_printable_attr(xml_attr(attributes, "printable"));
        state.items.push_back(item);
    }

    state.stack.emplace_back(name);
}

void XMLCALL snapshot_end_element(void* user_data, const char* name)
{
    auto& state = *static_cast<SnapshotXmlState*>(user_data);
    if (!state.stack.empty() && state.stack.back() == name)
        state.stack.pop_back();
}

bool parse_snapshot_xml(const std::string& snapshot_xml,
                        std::vector<AssemblySnapshotItem>& items,
                        std::string& error)
{
    SnapshotXmlState state;
    XmlParserGuard   guard;
    if (guard.parser == nullptr) {
        error = "Unable to create the XML parser.";
        return false;
    }
    XML_SetUserData(guard.parser, &state);
    XML_SetElementHandler(guard.parser, snapshot_start_element, snapshot_end_element);
    if (XML_Parse(guard.parser, snapshot_xml.data(), static_cast<int>(snapshot_xml.size()), XML_TRUE) == XML_STATUS_ERROR) {
        std::ostringstream oss;
        oss << "Failed to parse the assembly snapshot at line " << XML_GetCurrentLineNumber(guard.parser) << ": "
            << XML_ErrorString(XML_GetErrorCode(guard.parser));
        error = oss.str();
        return false;
    }
    if (!state.error.empty()) {
        error = state.error;
        return false;
    }
    if (!state.root_seen) {
        error = "The assembly snapshot is empty.";
        return false;
    }
    items = std::move(state.items);
    return true;
}

bool read_zip_entry(mz_zip_archive& archive, const std::string& name, std::string& out, std::string& error)
{
    const int index = mz_zip_reader_locate_file(&archive, name.c_str(), nullptr, 0);
    if (index < 0) {
        error = "Archive is missing " + name;
        return false;
    }

    mz_zip_archive_file_stat stat;
    if (mz_zip_reader_file_stat(&archive, static_cast<mz_uint>(index), &stat) == MZ_FALSE) {
        error = "Unable to read archive entry metadata for " + name;
        return false;
    }
    if (stat.m_uncomp_size > static_cast<mz_uint64>(std::numeric_limits<size_t>::max())) {
        error = "Archive entry is too large: " + name;
        return false;
    }

    out.resize(static_cast<size_t>(stat.m_uncomp_size));
    if (!out.empty()
        && mz_zip_reader_extract_to_mem(&archive, static_cast<mz_uint>(index), out.data(), out.size(), 0) == MZ_FALSE) {
        error = "Unable to extract archive entry " + name;
        out.clear();
        return false;
    }
    return true;
}

std::string resolve_main_model_path(mz_zip_archive& archive)
{
    std::string rels;
    std::string ignored_error;
    if (!read_zip_entry(archive, RELS_FILE, rels, ignored_error))
        return DEFAULT_MODEL_FILE;

    RelsXmlState state;
    XmlParserGuard guard;
    if (guard.parser == nullptr)
        return DEFAULT_MODEL_FILE;
    XML_SetUserData(guard.parser, &state);
    XML_SetElementHandler(guard.parser, rels_start_element, nullptr);
    if (XML_Parse(guard.parser, rels.data(), static_cast<int>(rels.size()), XML_TRUE) == XML_STATUS_ERROR
        || state.model_path.empty())
        return DEFAULT_MODEL_FILE;

    std::string path = state.model_path;
    std::replace(path.begin(), path.end(), '\\', '/');
    while (!path.empty() && path.front() == '/')
        path.erase(path.begin());
    return path.empty() ? DEFAULT_MODEL_FILE : path;
}

} // namespace

void AssemblySourceCache::clear()
{
    raw_3dmodel_xml.clear();
    raw_model_settings_xml.clear();
    has_valid_files       = false;
    is_assembly_eligible  = false;
    ineligible_reason.clear();
    m_build_items.clear();
    m_assemble_items.clear();
    m_identify_map.clear();
    m_model_xml_parsed    = false;
    m_settings_xml_parsed = false;
    m_loaded_from_snapshot = false;
    m_parse_error.clear();
}

bool AssemblySourceCache::load_from_raw_xml(const std::string& model_xml,
                                            const std::string& settings_xml,
                                            std::string&       error_out)
{
    raw_3dmodel_xml        = model_xml;
    raw_model_settings_xml = settings_xml;
    has_valid_files        = !raw_3dmodel_xml.empty() && !raw_model_settings_xml.empty();
    is_assembly_eligible   = false;
    ineligible_reason.clear();
    m_build_items.clear();
    m_assemble_items.clear();
    m_identify_map.clear();
    m_model_xml_parsed    = false;
    m_settings_xml_parsed = false;
    m_loaded_from_snapshot = false;
    m_parse_error.clear();
    error_out.clear();

    if (!has_valid_files) {
        error_out = "The 3MF archive does not contain both the main .model file and Metadata/model_settings.config.";
        m_parse_error = error_out;
        return false;
    }

    std::string parse_error;
    if (!parse_model_xml(*this, m_build_items, parse_error)) {
        error_out = parse_error;
        m_parse_error = parse_error;
        return false;
    }
    m_model_xml_parsed = true;

    if (!parse_settings_xml(*this, m_assemble_items, m_identify_map, parse_error)) {
        error_out = parse_error;
        m_parse_error = parse_error;
        return false;
    }
    m_settings_xml_parsed = true;
    return true;
}

bool AssemblySourceCache::set_snapshot_items(const std::vector<AssemblySnapshotItem>& items, std::string& error_out)
{
    m_build_items.clear();
    m_assemble_items.clear();
    m_identify_map.clear();
    m_model_xml_parsed    = false;
    m_settings_xml_parsed = false;
    m_loaded_from_snapshot = false;
    is_assembly_eligible  = false;
    ineligible_reason.clear();
    error_out.clear();

    if (items.empty()) {
        error_out = "The assembly snapshot does not contain any item.";
        m_parse_error = error_out;
        has_valid_files = false;
        return false;
    }

    std::set<int> identify_ids;
    for (size_t i = 0; i < items.size(); ++i) {
        const AssemblySnapshotItem& item = items[i];
        if (item.identify_id <= 0) {
            error_out = "An assembly snapshot <item> is missing a valid identify_id.";
            m_parse_error = error_out;
            has_valid_files = false;
            return false;
        }
        if (!identify_ids.insert(item.identify_id).second) {
            error_out = "The assembly snapshot contains a duplicated identify_id: " + std::to_string(item.identify_id) + ".";
            m_parse_error = error_out;
            has_valid_files = false;
            return false;
        }
        if (!has_invertible_linear_part(item.build_transform) || !has_invertible_linear_part(item.assemble_transform)) {
            error_out = "An assembly snapshot contains a singular transform.";
            m_parse_error = error_out;
            has_valid_files = false;
            return false;
        }

        const int object_id = static_cast<int>(i) + 1;
        AssemblyBuildItem build;
        build.object_id       = object_id;
        build.instance_id     = 0;
        build.transform       = item.build_transform;
        build.printable       = item.printable;
        build.transform_valid = true;
        m_build_items.push_back(build);

        AssemblyAssembleItem assemble;
        assemble.object_id       = object_id;
        assemble.instance_id     = 0;
        assemble.transform       = item.assemble_transform;
        assemble.offset          = item.offset;
        assemble.transform_valid = true;
        assemble.offset_valid    = true;
        m_assemble_items.push_back(assemble);
        m_identify_map.emplace(item.identify_id, std::make_pair(object_id, 0));
    }

    make_snapshot_documents(items, raw_3dmodel_xml, raw_model_settings_xml);
    has_valid_files        = true;
    m_model_xml_parsed     = true;
    m_settings_xml_parsed  = true;
    m_parse_error.clear();
    return true;
}

bool AssemblySourceCache::load_from_snapshot_xml(const std::string& snapshot_xml, std::string& error_out)
{
    clear();
    error_out.clear();
    if (snapshot_xml.empty()) {
        error_out = "The assembly snapshot is empty.";
        m_parse_error = error_out;
        return false;
    }

    std::vector<AssemblySnapshotItem> items;
    if (!parse_snapshot_xml(snapshot_xml, items, error_out)) {
        m_parse_error = error_out;
        return false;
    }
    if (!set_snapshot_items(items, error_out))
        return false;
    m_loaded_from_snapshot = true;
    return true;
}

bool AssemblySourceCache::load_from_3mf_file(const std::string& path, std::string& error_out)
{
    clear();
    error_out.clear();

    mz_zip_archive archive;
    mz_zip_zero_struct(&archive);
    if (mz_zip_reader_init_file(&archive, path.c_str(), 0) == MZ_FALSE) {
        error_out = "Unable to open the 3MF archive: " + path;
        m_parse_error = error_out;
        return false;
    }

    struct archive_closer
    {
        mz_zip_archive* archive { nullptr };
        ~archive_closer()
        {
            if (archive != nullptr)
                mz_zip_reader_end(archive);
        }
    } closer{ &archive };

    // Prefer the dedicated assembly snapshot. It keeps the 3D assembly available even
    // when the regular <assemble> block of model_settings.config was lost or flattened.
    std::string snapshot_xml;
    std::string snapshot_error;
    if (read_zip_entry(archive, ASSEMBLY_SNAPSHOT_FILE, snapshot_xml, snapshot_error)) {
        if (load_from_snapshot_xml(snapshot_xml, error_out))
            return true;
        // Snapshot exists but cannot be used: fall back to the regular data files.
    }

    std::string model_path = resolve_main_model_path(archive);
    std::string model_xml;
    std::string settings_xml;
    if (!read_zip_entry(archive, model_path, model_xml, error_out)) {
        m_parse_error = error_out;
        return false;
    }
    if (!read_zip_entry(archive, MODEL_SETTINGS_FILE, settings_xml, error_out)) {
        m_parse_error = error_out;
        return false;
    }

    return load_from_raw_xml(model_xml, settings_xml, error_out);
}

bool AssemblySourceCache::resolve_identify_id(int identify_id, int& object_id, int& instance_id) const
{
    const auto it = m_identify_map.find(identify_id);
    if (it == m_identify_map.end())
        return false;
    object_id   = it->second.first;
    instance_id = it->second.second;
    return true;
}

bool AssemblySourceCache::make_snapshot_xml(const Model& model, bool use_loaded_ids, std::string& snapshot_xml_out) const
{
    snapshot_xml_out.clear();
    if (m_assemble_items.empty() || m_build_items.empty() || m_identify_map.empty())
        return false;

    // Must match the identify_id written to the plate <model_instance> entries by the
    // exporter: with UseLoadedId the original identify_id is kept when available.
    auto save_identify_id = [use_loaded_ids](const ModelInstance& instance) -> int {
        if (use_loaded_ids && instance.loaded_id > 0)
            return static_cast<int>(instance.loaded_id);
        return static_cast<int>(instance.id().id);
    };

    auto records_are_valid = [](const std::vector<AssemblySnapshotItem>& records) -> bool {
        if (records.size() < 2)
            return false;
        AssemblySourceCache probe;
        std::string         error;
        if (!probe.set_snapshot_items(records, error))
            return false;
        std::vector<AssemblyCurrentInstance> current;
        current.reserve(records.size());
        for (const AssemblySnapshotItem& record : records)
            if (record.printable)
                current.push_back(AssemblyCurrentInstance{ record.identify_id });
        return !current.empty() && evaluate_assembly_eligibility(probe, current);
    };

    // 1) The live model normally still carries the 3D assembly coordinates and also
    //    reflects edits made in the assembly view, so it is preferred when valid.
    std::vector<AssemblySnapshotItem> live_records;
    live_records.reserve(model.objects.size());
    bool live_complete = !model.objects.empty();
    for (const ModelObject* object : model.objects) {
        if (object == nullptr) {
            live_complete = false;
            continue;
        }
        for (const ModelInstance* instance : object->instances) {
            if (instance == nullptr)
                continue;
            if (!const_cast<ModelInstance*>(instance)->is_assemble_initialized()) {
                live_complete = false;
                continue;
            }
            AssemblySnapshotItem record;
            record.identify_id = save_identify_id(*instance);
            if (record.identify_id <= 0) {
                live_complete = false;
                continue;
            }
            record.printable        = instance->printable;
            record.build_transform  = transform_to_3mf_array(instance->get_matrix());
            record.assemble_transform = transform_to_3mf_array(instance->get_assemble_transformation().get_matrix());
            const Vec3d offset = instance->get_offset_to_assembly();
            record.offset = { offset(0), offset(1), offset(2) };
            live_records.push_back(record);
        }
    }
    if (live_complete && records_are_valid(live_records)) {
        snapshot_xml_out = serialize_snapshot_items(live_records);
        return true;
    }

    // 2) The live instances no longer describe a usable 3D assembly (for example they
    //    only carry the flat plate layout after switching the printer). Rebuild the
    //    snapshot from the assembly data cached from the originally loaded 3MF.
    std::map<std::pair<int, int>, const AssemblyBuildItem*> build_by_key;
    for (const AssemblyBuildItem& item : m_build_items)
        build_by_key.emplace(std::make_pair(item.object_id, item.instance_id), &item);
    std::map<std::pair<int, int>, const AssemblyAssembleItem*> assemble_by_key;
    for (const AssemblyAssembleItem& item : m_assemble_items)
        assemble_by_key.emplace(std::make_pair(item.object_id, item.instance_id), &item);

    std::vector<AssemblySnapshotItem> cached_records;
    for (const ModelObject* object : model.objects) {
        if (object == nullptr)
            continue;
        for (const ModelInstance* instance : object->instances) {
            if (instance == nullptr || instance->loaded_id == 0)
                continue;
            int object_id   = -1;
            int instance_id = -1;
            if (!resolve_identify_id(static_cast<int>(instance->loaded_id), object_id, instance_id))
                continue;
            const std::pair<int, int> key{ object_id, instance_id };
            const auto build_it    = build_by_key.find(key);
            const auto assemble_it = assemble_by_key.find(key);
            if (build_it == build_by_key.end() || assemble_it == assemble_by_key.end())
                continue;
            const AssemblyBuildItem*    build    = build_it->second;
            const AssemblyAssembleItem* assemble = assemble_it->second;
            if (build == nullptr || assemble == nullptr || !build->transform_valid || !assemble->transform_valid
                || !assemble->offset_valid)
                continue;
            AssemblySnapshotItem record;
            record.identify_id = save_identify_id(*instance);
            if (record.identify_id <= 0)
                continue;
            record.printable          = build->printable && instance->printable;
            record.build_transform    = build->transform;
            record.assemble_transform = assemble->transform;
            if (assemble->has_volume_assemble) {
                const Transform3d live_vol = (!object->volumes.empty() && object->volumes[0] != nullptr)
                                                 ? object->volumes[0]->get_matrix()
                                                 : Transform3d::Identity();
                if (std::fabs(live_vol.linear().determinant()) > DET_EPS) {
                    const Transform3d live_vol_inv = live_vol.inverse();
                    record.build_transform = transform_to_3mf_array(transform_from_3mf_array(build->transform)
                                                                    * transform_from_3mf_array(assemble->part_matrix)
                                                                    * live_vol_inv);
                    record.assemble_transform = transform_to_3mf_array(
                        transform_from_3mf_array(assemble->raw_instance_transform)
                        * transform_from_3mf_array(assemble->volume_assemble_transform) * live_vol_inv);
                }
            }
            record.offset             = assemble->offset;
            cached_records.push_back(record);
        }
    }
    if (records_are_valid(cached_records)) {
        snapshot_xml_out = serialize_snapshot_items(cached_records);
        return true;
    }
    return false;
}

std::size_t AssemblySourceCache::apply_to_model(Model& model) const
{
    if (m_assemble_items.empty() || m_identify_map.empty())
        return 0;

    std::map<std::pair<int, int>, const AssemblyAssembleItem*> assemble_by_key;
    for (const AssemblyAssembleItem& item : m_assemble_items)
        assemble_by_key.emplace(std::make_pair(item.object_id, item.instance_id), &item);

    std::size_t applied = 0;
    for (ModelObject* object : model.objects) {
        if (object == nullptr)
            continue;
        for (ModelInstance* instance : object->instances) {
            if (instance == nullptr || instance->loaded_id == 0)
                continue;
            int object_id   = -1;
            int instance_id = -1;
            if (!resolve_identify_id(static_cast<int>(instance->loaded_id), object_id, instance_id))
                continue;
            const auto it = assemble_by_key.find(std::make_pair(object_id, instance_id));
            if (it == assemble_by_key.end() || it->second == nullptr)
                continue;
            const AssemblyAssembleItem& item = *it->second;
            if (!item.transform_valid || !item.offset_valid)
                continue;
            if (item.has_volume_assemble) {
                Transform3d effective = transform_from_3mf_array(item.raw_instance_transform)
                                      * transform_from_3mf_array(item.volume_assemble_transform);
                if (!object->volumes.empty() && object->volumes[0] != nullptr) {
                    const Transform3d live_vol = object->volumes[0]->get_matrix();
                    if (std::fabs(live_vol.linear().determinant()) > DET_EPS)
                        effective = effective * live_vol.inverse();
                }
                instance->set_assemble_from_transform(effective);
            } else {
                instance->set_assemble_from_transform(transform_from_3mf_array(item.transform));
            }
            instance->set_offset_to_assembly(Vec3d(item.offset[0], item.offset[1], item.offset[2]));
            ++applied;
        }
    }
    return applied;
}

bool evaluate_assembly_eligibility(AssemblySourceCache& cache,
                                   const std::vector<AssemblyCurrentInstance>& current_instances)
{
    auto fail = [&cache](const char* reason) {
        cache.is_assembly_eligible = false;
        cache.ineligible_reason     = reason;
        return false;
    };

    cache.is_assembly_eligible = false;
    cache.ineligible_reason.clear();

    if (!cache.has_valid_files)
        return fail("The 3MF archive does not contain both 3D/3dmodel.model and Metadata/model_settings.config.");
    if (!cache.m_model_xml_parsed || !cache.m_settings_xml_parsed)
        return fail("The cached 3MF assembly source could not be parsed.");
    if (current_instances.empty())
        return fail("No printable object could be matched to the original 3D assembly.");

    std::map<std::pair<int, int>, const AssemblyBuildItem*> build_by_key;
    for (const AssemblyBuildItem& item : cache.m_build_items) {
        if (item.object_id < 0 || item.instance_id < 0 || !item.transform_valid)
            return fail("A <build><item> transform is invalid or contains NaN/Inf.");
        build_by_key.emplace(std::make_pair(item.object_id, item.instance_id), &item);
    }
    if (build_by_key.empty())
        return fail("The 3MF project has no valid printable <build> items.");

    std::map<std::pair<int, int>, const AssemblyAssembleItem*> assemble_by_key;
    std::vector<const AssemblyAssembleItem*> valid_assemble_items;
    for (const AssemblyAssembleItem& item : cache.m_assemble_items) {
        if (item.object_id < 0 || item.instance_id < 0)
            continue;
        if (!item.transform_valid || !item.offset_valid)
            continue;
        const auto build_it = build_by_key.find(std::make_pair(item.object_id, item.instance_id));
        if (build_it == build_by_key.end() || !build_it->second->printable)
            continue;
        if (assemble_by_key.emplace(std::make_pair(item.object_id, item.instance_id), &item).second)
            valid_assemble_items.push_back(&item);
    }
    if (valid_assemble_items.size() < 2)
        return fail("The 3MF project has fewer than two valid <assemble_item> entries.");

    std::set<std::pair<int, int>> matched_current_keys;
    for (const AssemblyCurrentInstance& current : current_instances) {
        if (current.identify_id <= 0)
            return fail("The current project contains a printable object without an original 3MF identify_id.");
        if (cache.m_identify_map.find(current.identify_id) == cache.m_identify_map.end())
            return fail("The current project contains a printable object that cannot be matched to the original 3D assembly.");

        int object_id = -1;
        int instance_id = -1;
        if (!cache.resolve_identify_id(current.identify_id, object_id, instance_id))
            return fail("The current project contains a printable object that cannot be matched to the original 3D assembly.");

        const std::pair<int, int> key{ object_id, instance_id };
        const auto build_it = build_by_key.find(key);
        if (build_it == build_by_key.end() || !build_it->second->printable)
            return fail("The current project contains an unprintable or externally added object that cannot be matched to the original 3D assembly.");
        if (assemble_by_key.find(key) == assemble_by_key.end())
            return fail("A current printable object has no matching <assemble_item>.");
        if (!matched_current_keys.insert(key).second)
            return fail("The current project contains a duplicated object that cannot be matched one-to-one to the original 3D assembly.");
    }

    // Check the linear part of every transform used by the assembly. A singular matrix
    // would make the GRender back-end's inverse transform unstable.
    for (const AssemblyAssembleItem* assemble_item : valid_assemble_items) {
        if (!has_invertible_linear_part(assemble_item->transform))
            return fail("A build/assemble transform matrix is singular.");
        const auto build_it = build_by_key.find(std::make_pair(assemble_item->object_id, assemble_item->instance_id));
        if (build_it == build_by_key.end() || !has_invertible_linear_part(build_it->second->transform))
            return fail("A build/assemble transform matrix is singular.");
    }

    // Validate that each assemble anchor (T - offset) is finite and reject flat plate-layout
    // exports. We intentionally do not require all printable instances to share one anchor
    // cluster because projects may include replacement parts or multiple sub-assemblies side
    // by side.
    double min_tz = std::numeric_limits<double>::max();
    double max_tz = -std::numeric_limits<double>::max();
    size_t flat_like_count = 0;
    bool all_offsets_near_zero = true;
    bool all_assembly_z_near_zero = true;

    for (const AssemblyAssembleItem* item : valid_assemble_items) {
        const double tx = item->transform[9]  - item->offset[0];
        const double ty = item->transform[10] - item->offset[1];
        const double tz = item->transform[11] - item->offset[2];
        if (!std::isfinite(tx) || !std::isfinite(ty) || !std::isfinite(tz))
            return fail("An assemble anchor contains NaN/Inf.");

        const double assemble_z = item->transform[11];
        min_tz = std::min(min_tz, assemble_z);
        max_tz = std::max(max_tz, assemble_z);
        const double build_z = build_by_key.at(std::make_pair(item->object_id, item->instance_id))->transform[11];
        if (std::fabs(assemble_z - build_z) < FLAT_Z_EPS_MM && std::fabs(item->offset[2]) <= FLAT_OFFSET_EPS_MM)
            ++flat_like_count;
        if (std::fabs(item->offset[2]) > FLAT_OFFSET_EPS_MM)
            all_offsets_near_zero = false;
        if (std::fabs(assemble_z) > FLAT_Z_EPS_MM)
            all_assembly_z_near_zero = false;
    }

    const double delta_z = max_tz - min_tz;
    const double flat_ratio = static_cast<double>(flat_like_count) / static_cast<double>(valid_assemble_items.size());
    if (flat_like_count == valid_assemble_items.size()
        || (flat_ratio >= FLAT_RATIO_THRESHOLD && delta_z < FLAT_Z_SPAN_MM)
        || (all_offsets_near_zero && all_assembly_z_near_zero))
        return fail("The source uses flat plate-layout coordinates instead of a 3D assembly.");

    cache.is_assembly_eligible = true;
    cache.ineligible_reason.clear();
    return true;
}

} // namespace Slic3r
