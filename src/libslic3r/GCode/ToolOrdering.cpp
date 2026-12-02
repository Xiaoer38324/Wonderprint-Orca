#include "ExtrusionEntity.hpp"
// #include "ColorMix.hpp"
#include "Print.hpp"
#include "AdaptiveLayerMerge.hpp"
#include "ToolOrdering.hpp"
#include "Layer.hpp"
#include "ClipperUtils.hpp"
#include "ParameterUtils.hpp"
#include "GCode/ToolOrderUtils.hpp"
#include "FilamentGroupUtils.hpp"
#include "I18N.hpp"

// #define SLIC3R_DEBUG

// Make assert active if SLIC3R_DEBUG
#ifdef SLIC3R_DEBUG
    #define DEBUG
    #define _DEBUG
    #undef NDEBUG
#endif

#include <cassert>
#include <limits>
#include <algorithm>
#include <unordered_map>

#include <libslic3r.h>

namespace Slic3r {

    //! macro used to mark string used at localization,
    //! return same string

#ifndef _L
#define _L(s) Slic3r::I18N::translate(s)
#endif

const static bool g_wipe_into_objects = false;
constexpr double similar_color_threshold_de2000 = 20.0;

static std::set<int>get_filament_by_type(const std::vector<unsigned int>& used_filaments, const PrintConfig* print_config, const std::string& type)
{
    std::set<int> target_filaments;
    for (unsigned int filament_id : used_filaments) {
        std::string filament_type = print_config->filament_type.get_at(filament_id);
        if (filament_type == type)
            target_filaments.insert(filament_id);
    }
    return target_filaments;
}


// Returns true in case that extruder a comes before b (b does not have to be present). False otherwise.
bool LayerTools::is_extruder_order(unsigned int a, unsigned int b) const
{
    if (a == b)
        return false;

    for (auto extruder : extruders) {
        if (extruder == a)
            return true;
        if (extruder == b)
            return false;
    }

    return false;
}

bool check_filament_printable_after_group(const std::vector<unsigned int> &used_filaments, const std::vector<int> &filament_maps, const PrintConfig *print_config)
{
    for (unsigned int filament_id : used_filaments) {
        std::string filament_type = print_config->filament_type.get_at(filament_id);
        int printable_status = print_config->filament_printable.get_at(filament_id);
        int extruder_idx = filament_maps[filament_id];
        if (!(printable_status >> extruder_idx & 1)) {
            std::string extruder_name = extruder_idx == 0 ? _L("left") : _L("right");
            std::string error_msg     = _L("Grouping error: ") + filament_type + _L(" can not be placed in the ") + extruder_name + _L(" nozzle");
            throw Slic3r::RuntimeError(error_msg);
        }
    }
    return true;
}

// Return a zero based extruder from the region, or extruder_override if overriden.
unsigned int LayerTools::wall_filament(const PrintRegion &region) const
{
	assert(region.config().wall_filament.value > 0);
	return ((this->extruder_override == 0) ? region.config().wall_filament.value : this->extruder_override) - 1;
}

unsigned int LayerTools::sparse_infill_filament(const PrintRegion &region) const
{
	assert(region.config().sparse_infill_filament.value > 0);
	return ((this->extruder_override == 0) ? region.config().sparse_infill_filament.value : this->extruder_override) - 1;
}

unsigned int LayerTools::solid_infill_filament(const PrintRegion &region) const
{
	assert(region.config().solid_infill_filament.value > 0);
	return ((this->extruder_override == 0) ? region.config().solid_infill_filament.value : this->extruder_override) - 1;
}

// Returns a zero based extruder this eec should be printed with, according to PrintRegion config or extruder_override if overriden.
unsigned int LayerTools::extruder(const ExtrusionEntityCollection &extrusions, const PrintRegion &region) const
{
	assert(region.config().wall_filament.value > 0);
	assert(region.config().sparse_infill_filament.value > 0);
	assert(region.config().solid_infill_filament.value > 0);
	// 1 based extruder ID.
    unsigned int extruder = 1;
    if (this->extruder_override == 0) {
        if (extrusions.has_infill()) {
            if (extrusions.has_solid_infill())
                extruder = region.config().solid_infill_filament;
            else
                extruder = region.config().sparse_infill_filament;
        } else
            extruder = region.config().wall_filament.value;
    } else
        extruder = this->extruder_override;

    return (extruder == 0) ? 0 : extruder - 1;
}

static double calc_max_layer_height(const PrintConfig &config, double max_object_layer_height)
{
    double max_layer_height = std::numeric_limits<double>::max();
    for (size_t i = 0; i < config.nozzle_diameter.values.size(); ++ i) {
        double mlh = config.max_layer_height.values[i];
        if (mlh == 0.)
            mlh = 0.75 * config.nozzle_diameter.values[i];
        max_layer_height = std::min(max_layer_height, mlh);
    }
    // The Prusa3D Fast (0.35mm layer height) print profile sets a higher layer height than what is normally allowed
    // by the nozzle. This is a hack and it works by increasing extrusion width. See GH #3919.
    return std::max(max_layer_height, max_object_layer_height);
}

//calculate the flush weight (first value) and filament change count(second value)
static FilamentChangeStats calc_filament_change_info_by_toolorder(const PrintConfig* config, const std::vector<int>& filament_map, const std::vector<FlushMatrix>& flush_matrix, const std::vector<std::vector<unsigned int>>& layer_sequences)
{
    FilamentChangeStats ret;
    std::unordered_map<int, int> flush_volume_per_filament;
    int max_extruder_id = *std::max_element(filament_map.begin(), filament_map.end());
    assert(max_extruder_id >= 0);
    std::vector<unsigned int>last_filament_per_extruder(max_extruder_id + 1, -1);

    int total_filament_change_count = 0;
    float total_filament_flush_weight = 0;
    for (const auto& ls : layer_sequences) {
        for (const auto& item : ls) {
            int extruder_id = filament_map[item];
            int last_filament = last_filament_per_extruder[extruder_id];
            if (last_filament != -1 && last_filament != item) {
                int flush_volume = flush_matrix[extruder_id][last_filament][item];
                flush_volume_per_filament[item] += flush_volume;
                total_filament_change_count += 1;
            }
            last_filament_per_extruder[extruder_id] = item;
        }
    }

    for (auto& fv : flush_volume_per_filament) {
        float weight = config->filament_density.get_at(fv.first) * 0.001 * fv.second;
        total_filament_flush_weight += weight;
    }

    ret.filament_change_count = total_filament_change_count;
    ret.filament_flush_weight = (int)total_filament_flush_weight;

    return ret;
}

static void apply_first_layer_order(const DynamicPrintConfig* config, std::vector<unsigned int>& tool_order);

void ToolOrdering::handle_dontcare_extruder(const std::vector<unsigned int>& tool_order_layer0)
{
    if(m_layer_tools.empty() || tool_order_layer0.empty())
        return;

    // The first printed layer is the first layer with an extruder. Multi-diameter may leave grid
    // layers swallowed by the first band at the front with an empty extruder list; those must not
    // receive the first-layer order (or a fake don't-care extruder).
    size_t first_idx = 0;
    while (first_idx < m_layer_tools.size() && m_layer_tools[first_idx].extruders.empty())
        ++first_idx;
    if (first_idx == m_layer_tools.size())
        return;

    // Reorder the extruders of the first printed layer
    {
        LayerTools& lt = m_layer_tools[first_idx];
        std::vector<unsigned int> layer0_extruders = lt.extruders;
        lt.extruders.clear();
        for (unsigned int extruder_id : tool_order_layer0) {
            auto iter = std::find(layer0_extruders.begin(), layer0_extruders.end(), extruder_id);
            if (iter != layer0_extruders.end()) {
                lt.extruders.push_back(extruder_id);
                *iter = (unsigned int)-1;
            }
        }

        for (unsigned int extruder_id : layer0_extruders) {
            if (extruder_id == 0)
                continue;

            if (extruder_id != (unsigned int)-1)
                lt.extruders.push_back(extruder_id);
        }

        // all extruders are zero
        if (lt.extruders.empty()) {
            lt.extruders.push_back(tool_order_layer0[0]);
        }
    }

    unsigned int last_extruder_id = m_layer_tools[first_idx].extruders.back();
    for (size_t i = first_idx + 1; i < m_layer_tools.size(); i++) {
        LayerTools& lt = m_layer_tools[i];

        if (lt.extruders.empty())
            continue;
        if (lt.extruders.size() == 1 && lt.extruders.front() == 0)
            lt.extruders.front() = last_extruder_id;
        else {
            if (lt.extruders.front() == 0)
                // Pop the "don't care" extruder, the "don't care" region will be merged with the next one.
                lt.extruders.erase(lt.extruders.begin());
            // Reorder the extruders to start with the last one.
            for (size_t i = 1; i < lt.extruders.size(); ++i)
                if (lt.extruders[i] == last_extruder_id) {
                    // Move the last extruder to the front.
                    memmove(lt.extruders.data() + 1, lt.extruders.data(), i * sizeof(unsigned int));
                    lt.extruders.front() = last_extruder_id;
                    break;
                }
        }
        last_extruder_id = lt.extruders.back();
    }

    // Reindex the extruders, so they are zero based, not 1 based.
    for (LayerTools& lt : m_layer_tools){
        for (unsigned int& extruder_id : lt.extruders) {
            assert(extruder_id > 0);
            --extruder_id;
        }
    }
}

void ToolOrdering::handle_dontcare_extruder(unsigned int last_extruder_id)
{
    if(m_layer_tools.empty())
        return;
    if(last_extruder_id == (unsigned int)-1){
        // The initial print extruder has not been decided yet.
        // Initialize the last_extruder_id with the first non-zero extruder id used for the print.
        last_extruder_id = 0;
        for (size_t i = 0; i < m_layer_tools.size() && last_extruder_id == 0; ++ i) {
            const LayerTools &lt = m_layer_tools[i];
            for (unsigned int extruder_id : lt.extruders)
                if (extruder_id > 0) {
                    last_extruder_id = extruder_id;
                    break;
                }
        }
        if (last_extruder_id == 0)
            // Nothing to extrude.
            return;
    }else{
        // 1 based idx
        ++ last_extruder_id;
    }

    bool is_first_printed_layer = true;
    for (LayerTools &lt : m_layer_tools) {
        if (lt.extruders.empty())
            continue;
        if (lt.extruders.size() == 1 && lt.extruders.front() == 0)
            lt.extruders.front() = last_extruder_id;
        else {
            if (lt.extruders.front() == 0)
                // Pop the "don't care" extruder, the "don't care" region will be merged with the next one.
                lt.extruders.erase(lt.extruders.begin());
            // Reorder the extruders to start with the last one.
            for (size_t i = 1; i < lt.extruders.size(); ++ i)
                if (lt.extruders[i] == last_extruder_id) {
                    // Move the last extruder to the front.
                    memmove(lt.extruders.data() + 1, lt.extruders.data(), i * sizeof(unsigned int));
                    lt.extruders.front() = last_extruder_id;
                    break;
                }

            if (is_first_printed_layer) {
                // On first layer with wipe tower, prefer a soluble extruder
                // at the beginning, so it is not wiped on the first layer.
                if (m_print_config_ptr && m_print_config_ptr->enable_prime_tower) {
                    for (size_t i = 0; i<lt.extruders.size(); ++i)
                        if (m_print_config_ptr->filament_soluble.get_at(lt.extruders[i]-1)) { // 1-based...
                            std::swap(lt.extruders[i], lt.extruders.front());
                            break;
                        }
                }

                // Then, if we specified the tool order, apply it now
                apply_first_layer_order(m_print_full_config, lt.extruders);
            }

        }
        is_first_printed_layer = false;
        last_extruder_id = lt.extruders.back();
    }

    // Reindex the extruders, so they are zero based, not 1 based.
    for (LayerTools &lt : m_layer_tools){
        for (unsigned int &extruder_id : lt.extruders) {
            assert(extruder_id > 0);
            -- extruder_id;
        }
    }
}

bool ToolOrdering::insert_wipe_tower_extruder()
{
    if (!m_print_config_ptr || !m_print_config_ptr->enable_prime_tower)
        return false;
    if (m_print_config_ptr->wipe_tower_filament == 0)
        return false;

    bool changed = false;
    const unsigned int wipe_extruder = (unsigned int)(m_print_config_ptr->wipe_tower_filament - 1);
    for (LayerTools &lt : m_layer_tools) {
        if (lt.has_wipe_tower && lt.wipe_tower_partitions > 0) {
            if (std::find(lt.extruders.begin(), lt.extruders.end(), wipe_extruder) == lt.extruders.end()) {
                lt.extruders.emplace_back(wipe_extruder);
                changed = true;
            }
        }
    }
    return changed;
}

void ToolOrdering::sort_and_build_data(const Print& print, unsigned int first_extruder, bool prime_multi_material)
{
    // if first extruder is -1, we can decide the first layer tool order before doing reorder function
    // so we shouldn't reorder first layer in reorder function
    bool reorder_first_layer = (first_extruder != (unsigned int)(-1));
    reorder_extruders_for_minimum_flush_volume(reorder_first_layer);
    m_sorted = true;

    double max_layer_height = 0.;
    double object_bottom_z = 0.;
    for (const auto& object : print.objects()) {
        for (const Layer* layer : object->layers()) {
            if (layer->has_extrusions()) {
                // The first printed layer may be a multi-diameter band group top whose grid
                // height is smaller than the merged span it really prints.
                object_bottom_z = layer->print_z - layer->effective_print_height();
                break;
            }
        }
        max_layer_height = std::max(max_layer_height, object->config().layer_height.value);
    }

    max_layer_height = calc_max_layer_height(print.config(), max_layer_height);

    this->fill_wipe_tower_partitions(print.config(), object_bottom_z, max_layer_height);
    if (this->insert_wipe_tower_extruder()) {
        reorder_extruders_for_minimum_flush_volume(reorder_first_layer);
        this->fill_wipe_tower_partitions(print.config(), object_bottom_z, max_layer_height);
    }

    this->collect_extruder_statistics(prime_multi_material);
}

void ToolOrdering::sort_and_build_data(const PrintObject& object , unsigned int first_extruder, bool prime_multi_material)
{
    // if first extruder is -1, we can decide the first layer tool order before doing reorder function
    // so we shouldn't reorder first layer in reorder function
    bool reorder_first_layer = (first_extruder != (unsigned int)(-1));
    reorder_extruders_for_minimum_flush_volume(reorder_first_layer);
    m_sorted = true;

    double max_layer_height = calc_max_layer_height(object.print()->config(), object.config().layer_height);

    const coordf_t object_bottom_z = object.layers().front()->print_z - object.layers().front()->effective_print_height();
    this->fill_wipe_tower_partitions(object.print()->config(), object_bottom_z, max_layer_height);
    if (this->insert_wipe_tower_extruder()) {
        reorder_extruders_for_minimum_flush_volume(reorder_first_layer);
        this->fill_wipe_tower_partitions(object.print()->config(), object_bottom_z, max_layer_height);
    }

    this->collect_extruder_statistics(prime_multi_material);
}


// For the use case when each object is printed separately
// (print->config().print_sequence == PrintSequence::ByObject is true).
ToolOrdering::ToolOrdering(const PrintObject &object, unsigned int first_extruder, bool prime_multi_material)
{
    m_print_full_config = &object.print()->full_print_config();
    m_print_object_ptr = &object;
    m_print = const_cast<Print*>(object.print());
    if (object.layers().empty())
        return;

    // Initialize the print layers for just a single object.
    {
        // construct layer tools by z height
        std::vector<coordf_t> zs;
        zs.reserve(zs.size() + object.layers().size() + object.support_layers().size());
        for (auto layer : object.layers())
            zs.emplace_back(layer->print_z);
        for (auto layer : object.support_layers())
            zs.emplace_back(layer->print_z);
        this->initialize_layers(zs);
    }

    // Collect extruders reuqired to print the layers. Add dontcare extruders
    this->collect_extruders(object, std::vector<std::pair<double, unsigned int>>());

    // BBS
    // Reorder the extruders to minimize tool switches.
    std::vector<unsigned int> first_layer_tool_order;
    if (first_extruder == (unsigned int) -1) {
        first_layer_tool_order = generate_first_layer_tool_order(object);
    }

    if (!first_layer_tool_order.empty()) {
        this->handle_dontcare_extruder(first_layer_tool_order);
    } else {
        this->handle_dontcare_extruder(first_extruder);
    }

    this->collect_extruder_statistics(prime_multi_material);

    double max_layer_height = calc_max_layer_height(object.print()->config(), object.config().layer_height);

    this->mark_skirt_layers(object.print()->config(), max_layer_height);
}

// For the use case when all objects are printed at once.
// (print->config().print_sequence == PrintSequence::ByObject is false).
ToolOrdering::ToolOrdering(const Print &print, unsigned int first_extruder, bool prime_multi_material)
{
    m_print_full_config = &print.full_print_config();
    m_print = const_cast<Print *>(&print);  // for update the context of print
    m_print_config_ptr = &print.config();

    // Initialize the print layers for all objects and all layers.
    coordf_t max_layer_height = 0.;
    {
        std::vector<coordf_t> zs;
        for (auto object : print.objects()) {
            zs.reserve(zs.size() + object->layers().size() + object->support_layers().size());
            for (auto layer : object->layers())
                zs.emplace_back(layer->print_z);
            for (auto layer : object->support_layers())
                zs.emplace_back(layer->print_z);

            max_layer_height = std::max(max_layer_height, object->config().layer_height.value);
        }
        this->initialize_layers(zs);
    }
    max_layer_height = calc_max_layer_height(print.config(), max_layer_height);

	// Use the extruder switches from Model::custom_gcode_per_print_z to override the extruder to print the object.
	// Do it only if all the objects were configured to be printed with a single extruder.
	std::vector<std::pair<double, unsigned int>> per_layer_extruder_switches;

    // BBS
	if (auto num_filaments = unsigned(print.config().filament_diameter.size());
		num_filaments > 1 && print.object_extruders().size() == 1 && // the current Print's configuration is CustomGCode::MultiAsSingle
        //BBS: replace model custom gcode with current plate custom gcode
        print.model().get_curr_plate_custom_gcodes().mode == CustomGCode::MultiAsSingle) {
		// Printing a single extruder platter on a printer with more than 1 extruder (or single-extruder multi-material).
		// There may be custom per-layer tool changes available at the model.
        per_layer_extruder_switches = custom_tool_changes(print.model().get_curr_plate_custom_gcodes(), num_filaments);
	}

    // Collect extruders reuqired to print the layers.
    for (auto object : print.objects())
        this->collect_extruders(*object, per_layer_extruder_switches);

    // Reorder the extruders to minimize tool switches.
    std::vector<unsigned int> first_layer_tool_order;
    if (first_extruder == (unsigned int)-1) {
        first_layer_tool_order = generate_first_layer_tool_order(print);
    }

    if(!first_layer_tool_order.empty())
        this->handle_dontcare_extruder(first_layer_tool_order);
    else
        this->handle_dontcare_extruder(first_extruder);

    this->collect_extruder_statistics(prime_multi_material);

    this->mark_skirt_layers(print.config(), max_layer_height);
}

static void apply_first_layer_order(const DynamicPrintConfig* config, std::vector<unsigned int>& tool_order) {
    const ConfigOptionInts* first_layer_print_sequence_op = config->option<ConfigOptionInts>("first_layer_print_sequence");
    if (first_layer_print_sequence_op) {
        const std::vector<int>& print_sequence_1st = first_layer_print_sequence_op->values;
        if (print_sequence_1st.size() >= tool_order.size()) {
            std::sort(tool_order.begin(), tool_order.end(), [&print_sequence_1st](int lh, int rh) {
                auto lh_it = std::find(print_sequence_1st.begin(), print_sequence_1st.end(), lh);
                auto rh_it = std::find(print_sequence_1st.begin(), print_sequence_1st.end(), rh);

                if (lh_it == print_sequence_1st.end() || rh_it == print_sequence_1st.end())
                    return false;

                return lh_it < rh_it;
            });
        }
    }
}

// BBS
std::vector<unsigned int> ToolOrdering::generate_first_layer_tool_order(const Print& print)
{
    std::vector<unsigned int> tool_order;
    int initial_extruder_id = -1;
    std::map<int, double> min_areas_per_extruder;

    for (auto object : print.objects()) {
        const Layer* target_layer = nullptr;
        for(auto layer : object->layers()){
            for(auto layerm : layer->regions()){
                for(auto& expoly : layerm->raw_slices){
                    if (!offset_ex(expoly, -0.2 * scale_(print.config().initial_layer_line_width)).empty()) {
                        target_layer = layer;
                        break;
                    }
                }
                if(target_layer)
                    break;
            }
            if(target_layer)
                break;
        }

        if(!target_layer)
            return tool_order;

        for (auto layerm : target_layer->regions()) {
            int extruder_id = layerm->region().config().option("wall_filament")->getInt();

            for (auto expoly : layerm->raw_slices) {
                const double nozzle_diameter = print.config().nozzle_diameter.get_at(0);
                const coordf_t initial_layer_line_width = print.config().get_abs_value("initial_layer_line_width", nozzle_diameter);

                if (offset_ex(expoly, -0.2 * scale_(initial_layer_line_width)).empty())
                    continue;

                double contour_area = expoly.contour.area();
                auto iter = min_areas_per_extruder.find(extruder_id);
                if (iter == min_areas_per_extruder.end()) {
                    min_areas_per_extruder.insert({ extruder_id, contour_area });
                }
                else {
                    if (contour_area < min_areas_per_extruder.at(extruder_id)) {
                        min_areas_per_extruder[extruder_id] = contour_area;
                    }
                }
            }
        }
    }

    double max_minimal_area = 0.;
    for (auto ape : min_areas_per_extruder) {
        auto iter = tool_order.begin();
        for (; iter != tool_order.end(); iter++) {
            if (min_areas_per_extruder.at(*iter) < min_areas_per_extruder.at(ape.first))
                break;
        }

        tool_order.insert(iter, ape.first);
    }

    apply_first_layer_order(m_print_full_config, tool_order);

    return tool_order;
}

std::vector<unsigned int> ToolOrdering::generate_first_layer_tool_order(const PrintObject& object)
{
    std::vector<unsigned int> tool_order;
    int initial_extruder_id = -1;
    std::map<int, double> min_areas_per_extruder;
    const Layer* target_layer = nullptr;
    for(auto layer : object.layers()){
        for(auto layerm : layer->regions()){
            for(auto& expoly : layerm->raw_slices){
                if (!offset_ex(expoly, -0.2 * scale_(object.config().line_width)).empty()) {
                    target_layer = layer;
                    break;
                }
            }
            if(target_layer)
                break;
        }
        if(target_layer)
            break;
    }

    if(!target_layer)
        return tool_order;

    for (auto layerm : target_layer->regions()) {
        int extruder_id = layerm->region().config().option("wall_filament")->getInt();
        for (auto expoly : layerm->raw_slices) {
            const double nozzle_diameter = object.print()->config().nozzle_diameter.get_at(0);
            const coordf_t line_width = object.config().get_abs_value("line_width", nozzle_diameter);

            if (offset_ex(expoly, -0.2 * scale_(line_width)).empty())
                continue;

            double contour_area = expoly.contour.area();
            auto iter = min_areas_per_extruder.find(extruder_id);
            if (iter == min_areas_per_extruder.end()) {
                min_areas_per_extruder.insert({ extruder_id, contour_area });
            }
            else {
                if (contour_area < min_areas_per_extruder.at(extruder_id)) {
                    min_areas_per_extruder[extruder_id] = contour_area;
                }
            }
        }
    }

    double max_minimal_area = 0.;
    for (auto ape : min_areas_per_extruder) {
        auto iter = tool_order.begin();
        for (; iter != tool_order.end(); iter++) {
            if (min_areas_per_extruder.at(*iter) < min_areas_per_extruder.at(ape.first))
                break;
        }

        tool_order.insert(iter, ape.first);
    }

    apply_first_layer_order(m_print_full_config, tool_order);

    return tool_order;
}

void ToolOrdering::initialize_layers(std::vector<coordf_t> &zs)
{
    sort_remove_duplicates(zs);
    // Merge numerically very close Z values.
    for (size_t i = 0; i < zs.size();) {
        // Find the last layer with roughly the same print_z.
        size_t j = i + 1;
        coordf_t zmax = zs[i] + EPSILON;
        for (; j < zs.size() && zs[j] <= zmax; ++ j) ;
        // Assign an average print_z to the set of layers with nearly equal print_z.
        m_layer_tools.emplace_back(LayerTools(0.5 * (zs[i] + zs[j-1])));
        i = j;
    }
}

// Collect extruders reuqired to print layers.
void ToolOrdering::collect_extruders(const PrintObject &object, const std::vector<std::pair<double, unsigned int>> &per_layer_extruder_switches)
{
    // Extruder overrides are ordered by print_z.
    std::vector<std::pair<double, unsigned int>>::const_iterator it_per_layer_extruder_override;
	it_per_layer_extruder_override = per_layer_extruder_switches.begin();
    unsigned int extruder_override = 0;

    // BBS: collect first layer extruders of an object's wall, which will be used by brim generator
    int layerCount = 0;
    std::vector<int> firstLayerExtruders;
    firstLayerExtruders.clear();

    // Orca: every printed region always contributes its filament to the layer tools below.
    // The old "only non-overridable extrusions" optimization hid painted / Color Mixing regions
    // from the wipe tower, so the tower planned only the base filament.

    // Collect the object extruders.
    for (auto layer : object.layers()) {
        // A layer swallowed by a multi-diameter adaptive band prints nothing: its material is extruded on
        // the band top. It must not contribute tools, first-layer filaments or wipe tower bookkeeping.
        // layerCount is deliberately not advanced for it, so the band top is treated as the first layer.
        if (layer->is_adaptive_merged_out())
            continue;

        LayerTools &layer_tools = this->tools_for_layer(layer->print_z);

        // Override extruder with the next
    	for (; it_per_layer_extruder_override != per_layer_extruder_switches.end() && it_per_layer_extruder_override->first < layer->print_z + EPSILON; ++ it_per_layer_extruder_override)
    		extruder_override = (int)it_per_layer_extruder_override->second;

        // Store the current extruder override (set to zero if no overriden), so that layer_tools.wiping_extrusions().is_overridable_and_mark() will use it.
        layer_tools.extruder_override = extruder_override;

        // What extruders are required to print this object layer?
        for (const LayerRegion *layerm : layer->regions()) {
            const PrintRegion &region = layerm->region();
            // A multi-diameter adaptive merge may swallow the object's physical first layers: their
            // material is printed on the top layer of the first band, which is the layer that really
            // touches the bed. Treat that band top as a first layer so the brim / skirt and the object
            // extruder map see the filaments that are actually printed at bed contact.
            const bool starts_at_object_base = std::any_of(
                layerm->adaptive_merge_patches.begin(), layerm->adaptive_merge_patches.end(),
                [](const AdaptiveMergePatch &patch) {
                    return patch.group_top && patch.bottom_idx == 0 && ! patch.area().empty();
                });

            if (! layerm->perimeters.entities.empty()) {
                if (m_print_config_ptr) { // in this case print->config().print_sequence != PrintSequence::ByObject (see ToolOrdering constructors)
                    // Mark the extrusions for the wiping logic. Their return value used to decide whether
                    // the filament enters layer_tools; that optimization made painted / Color Mixing
                    // regions invisible to the wipe tower, so the filaments are always collected below.
                    for (const auto& eec : layerm->perimeters.entities)
                        layer_tools.wiping_extrusions().is_overriddable_and_mark(dynamic_cast<const ExtrusionEntityCollection&>(*eec), *m_print_config_ptr, object, region);
                }

                layer_tools.extruders.emplace_back((extruder_override == 0) ? region.config().wall_filament.value : extruder_override);
                if (layerCount == 0 || starts_at_object_base)
                    firstLayerExtruders.emplace_back((extruder_override == 0) ? region.config().wall_filament.value : extruder_override);

                layer_tools.has_object = true;
            }

            bool has_infill       = false;
            bool has_solid_infill = false;
            for (const ExtrusionEntity *ee : layerm->fills.entities) {
                // fill represents infill extrusions of a single island.
                const auto *fill = dynamic_cast<const ExtrusionEntityCollection*>(ee);
                ExtrusionRole role = fill->entities.empty() ? erNone : fill->entities.front()->role();
                if (is_solid_infill(role))
                    has_solid_infill = true;
                else if (role != erNone)
                    has_infill = true;

                if (m_print_config_ptr)
                    layer_tools.wiping_extrusions().is_overriddable_and_mark(*fill, *m_print_config_ptr, object, region);
            }

            if (extruder_override == 0) {
                if (has_solid_infill)
                    layer_tools.extruders.emplace_back(region.config().solid_infill_filament.value);
                if (has_infill)
                    layer_tools.extruders.emplace_back(region.config().sparse_infill_filament.value);
            } else if (has_solid_infill || has_infill)
                layer_tools.extruders.emplace_back(extruder_override);
            if (has_solid_infill || has_infill)
                layer_tools.has_object = true;
        }
        layerCount++;
    }

    sort_remove_duplicates(firstLayerExtruders);
    const_cast<PrintObject&>(object).object_first_layer_wall_extruders = firstLayerExtruders;

    // Collect the support extruders.
    for (auto support_layer : object.support_layers()) {
        LayerTools   &layer_tools   = this->tools_for_layer(support_layer->print_z);
        ExtrusionRole role          = support_layer->support_fills.role();
        bool          has_support   = false;
        bool          has_interface = false;
        for (const ExtrusionEntity *ee : support_layer->support_fills.entities) {
            ExtrusionRole er = ee->role();
            if (er == erSupportMaterial || er == erSupportTransition) has_support = true;
            if (er == erSupportMaterialInterface) has_interface = true;
            if (has_support && has_interface) break;
        }
        unsigned int extruder_support   = object.config().support_filament.value;
        unsigned int extruder_interface = object.config().support_interface_filament.value;
        // support_interface_not_for_body keeps the base off a filament the user dedicated to the interface.
        // BBS multi-diameter: the merge plan pins the interface to a filament the object prints in this slab,
        // which is not that.
        bool interface_not_for_body = object.config().support_interface_not_for_body &&
                                      object.config().support_interface_filament.value > 0;
        // BBS multi-diameter: this support layer is thicker than the object layers, so only the filament it was
        // planned for can extrude it. Report it as a fixed filament instead of the "don't care" placeholder,
        // otherwise the tool change and the wipe tower would not be planned for it.
        if (extruder_support == 0 && support_layer->planned_filament_id > 0)
            extruder_support = (unsigned int) support_layer->planned_filament_id;
        if (extruder_interface == 0 && support_layer->planned_interface_filament_id > 0)
            extruder_interface = (unsigned int) support_layer->planned_interface_filament_id;
        if (has_support) {
            auto has_reusable_layer_extruder = [&]() -> bool {
                for (unsigned int extruder_id : layer_tools.extruders) {
                    if (extruder_id == 0) continue;
                    if (interface_not_for_body && extruder_id == extruder_interface) continue;
                    if (object.print()->config().filament_soluble.get_at(extruder_id - 1)) continue;
                    return true;
                }
                return false;
            };
            if (extruder_support > 0 || extruder_interface == 0 || has_reusable_layer_extruder())
                layer_tools.extruders.push_back(extruder_support);
            else {
                auto all_extruders     = object.print()->extruders();
                auto get_next_extruder = [&](int current_extruder, const std::vector<unsigned int> &extruders) {
                    std::vector<float> flush_matrix(
                        cast<float>(get_flush_volumes_matrix(object.print()->config().flush_volumes_matrix.values, 0, object.print()->config().nozzle_diameter.values.size())));
                    const unsigned int number_of_extruders = (unsigned int) (sqrt(flush_matrix.size()) + EPSILON);
                    // Extract purging volumes for each extruder pair:
                    std::vector<std::vector<float>> wipe_volumes;
                    for (unsigned int i = 0; i < number_of_extruders; ++i)
                        wipe_volumes.push_back(std::vector<float>(flush_matrix.begin() + i * number_of_extruders, flush_matrix.begin() + (i + 1) * number_of_extruders));
                    int   next_extruder = current_extruder;
                    float min_flush     = std::numeric_limits<float>::max();
                    for (auto extruder_id : extruders) {
                        if (object.print()->config().filament_soluble.get_at(extruder_id) || extruder_id == current_extruder) continue;
                        if (wipe_volumes[extruder_interface - 1][extruder_id] < min_flush) {
                            next_extruder = extruder_id;
                            min_flush     = wipe_volumes[extruder_interface - 1][extruder_id];
                        }
                    }
                    return next_extruder;
                };
                layer_tools.extruders.push_back(get_next_extruder(interface_not_for_body ? extruder_interface - 1 : -1, all_extruders) + 1);
            }
        }
        if (has_interface) layer_tools.extruders.push_back(extruder_interface);
        if (has_support || has_interface) {
            layer_tools.has_support = true;
            layer_tools.wiping_extrusions().is_support_overriddable_and_mark(role, object);
        }
    }

    for (auto& layer : m_layer_tools) {
        // Sort and remove duplicates
        sort_remove_duplicates(layer.extruders);

        // make sure that there are some tools for each object layer (e.g. tall wiping object will result in empty extruders vector)
        if (layer.extruders.empty() && layer.has_object)
            layer.extruders.emplace_back(0); // 0="dontcare" extruder - it will be taken care of in reorder_extruders
    }
}


void ToolOrdering::fill_wipe_tower_partitions(const PrintConfig &config, coordf_t object_bottom_z, coordf_t max_layer_height)
{
    if (m_layer_tools.empty())
        return;

    // Count the minimum number of tool changes per layer.
    size_t last_extruder = size_t(-1);
    for (LayerTools &lt : m_layer_tools) {
        lt.wipe_tower_partitions = lt.extruders.size();
        if (! lt.extruders.empty()) {
            if (last_extruder == size_t(-1) || last_extruder == lt.extruders.front())
                // The first extruder on this layer is equal to the current one, no need to do an initial tool change.
                -- lt.wipe_tower_partitions;
            last_extruder = lt.extruders.back();
        }
    }

    // Propagate the wipe tower partitions down to support the upper partitions by the lower partitions.
    for (int i = int(m_layer_tools.size()) - 2; i >= 0; -- i)
        m_layer_tools[i].wipe_tower_partitions = std::max(m_layer_tools[i + 1].wipe_tower_partitions, m_layer_tools[i].wipe_tower_partitions);


    int wrapping_layer_nums = config.wrapping_detection_layers;
    for (size_t i = 0; i < wrapping_layer_nums; ++i) {
        if (i >= m_layer_tools.size())
            break;
        LayerTools &lt    = m_layer_tools[i];
        lt.has_wipe_tower = config.enable_wrapping_detection;
    }

    //FIXME this is a hack to get the ball rolling.
    for (LayerTools &lt : m_layer_tools) {
        const bool tower_needed = config.timelapse_type == TimelapseType::tlSmooth || lt.wipe_tower_partitions > 0;
        // Below the object bottom sit raft layers and, with multi-diameter adaptive merging, grid layers
        // swallowed by the first band. They only carry the tower down to the bed when a tower is needed at
        // all; wipe_tower_partitions was propagated downwards above, so any tool change higher up reaches
        // them.
        lt.has_wipe_tower |= (lt.has_object || lt.has_support || lt.print_z < object_bottom_z + EPSILON) && tower_needed;
    }

    // A grid layer swallowed by a multi-diameter band keeps its geometry only as merge markers and is
    // returned early by GCode::process_layer(). It must not own a wipe tower layer: the tower plan would
    // contain an entry at the swallowed Z, process_layers() would advance the tower and then skip it, and
    // the first layer actually printed would be the next plan entry (sparse, with a height measured from
    // the swallowed Z). Drop those empty non-object layers from the tower plan; the band top above them
    // then becomes the first tower layer with its full height.
    for (LayerTools &lt : m_layer_tools)
        if (lt.has_wipe_tower && lt.extruders.empty())
            lt.has_wipe_tower = false;

    // Test for a raft, insert additional wipe tower layer to fill in the raft separation gap.
    for (size_t i = 0; i + 1 < m_layer_tools.size(); ++ i) {
        const LayerTools &lt      = m_layer_tools[i];
        const LayerTools &lt_next = m_layer_tools[i + 1];
        if (lt.print_z < object_bottom_z + EPSILON && lt_next.print_z >= object_bottom_z + EPSILON) {
            // lt is the last raft layer. Find the 1st object layer.
            size_t j = i + 1;
            for (; j < m_layer_tools.size() && ! m_layer_tools[j].has_wipe_tower; ++ j);
            if (j < m_layer_tools.size()) {
                const LayerTools &lt_object = m_layer_tools[j];
                coordf_t gap = lt_object.print_z - lt.print_z;
                assert(gap > 0.f);
                if (gap > max_layer_height + EPSILON) {
                    // Insert one additional wipe tower layer between lh.print_z and lt_object.print_z.
                    LayerTools lt_new(0.5f * (lt.print_z + lt_object.print_z));
                    // Find the 1st layer above lt_new.
                    for (j = i + 1; j < m_layer_tools.size() && m_layer_tools[j].print_z < lt_new.print_z - EPSILON; ++ j);
                    if (std::abs(m_layer_tools[j].print_z - lt_new.print_z) < EPSILON) {
						m_layer_tools[j].has_wipe_tower = true;
					} else {
						LayerTools &lt_extra = *m_layer_tools.insert(m_layer_tools.begin() + j, lt_new);
                        //LayerTools &lt_prev  = m_layer_tools[j];
                        LayerTools &lt_next  = m_layer_tools[j + 1];
                        assert(! m_layer_tools[j - 1].extruders.empty() && ! lt_next.extruders.empty());
                        // FIXME: Following assert tripped when running combine_infill.t. I decided to comment it out for now.
                        // If it is a bug, it's likely not critical, because this code is unchanged for a long time. It might
                        // still be worth looking into it more and decide if it is a bug or an obsolete assert.
                        //assert(lt_prev.extruders.back() == lt_next.extruders.front());
                        lt_extra.has_wipe_tower = true;
                        lt_extra.extruders.push_back(lt_next.extruders.front());
                        lt_extra.wipe_tower_partitions = lt_next.wipe_tower_partitions;
                    }
                }
            }
            break;
        }
    }

    // If the model contains empty layers (such as https://github.com/prusa3d/Slic3r/issues/1266), there might be layers
    // that were not marked as has_wipe_tower, even when they should have been. This produces a crash with soluble supports
    // and maybe other problems. We will therefore go through layer_tools and detect and fix this.
    // So, if there is a non-object layer starting with different extruder than the last one ended with (or containing more than one extruder),
    // we'll mark it with has_wipe tower.
    const bool multi_diameter = m_print_full_config != nullptr && multi_nozzle_diameter_mode_enabled(*m_print_full_config);
    if (multi_diameter) {
        // A multi-diameter adaptive band swallows the grid layers below its top: those LayerTools carry no
        // extruders. Breaking at the first of them (the generic path below) left every band above it without a
        // wipe tower layer. Walk only the real printing layers and mark the tower on the band tops; their
        // wipe_tower_layer_height is then the band height, which is already inside the printable window of
        // every nozzle in the band, so no virtual intermediate tower layer is inserted.
        std::vector<size_t> printing_layers;
        printing_layers.reserve(m_layer_tools.size());
        for (size_t i = 0; i < m_layer_tools.size(); ++i)
            if (!m_layer_tools[i].extruders.empty())
                printing_layers.push_back(i);
        for (size_t k = 0; k + 1 < printing_layers.size(); ++k) {
            LayerTools &lt      = m_layer_tools[printing_layers[k]];
            LayerTools &lt_next = m_layer_tools[printing_layers[k + 1]];
            if (!lt_next.has_wipe_tower && (lt_next.extruders.front() != lt.extruders.back() || lt_next.extruders.size() > 1))
                lt_next.has_wipe_tower = true;
        }
    } else {
        for (unsigned int i=0; i+1<m_layer_tools.size(); ++i) {
            LayerTools& lt = m_layer_tools[i];
            LayerTools& lt_next = m_layer_tools[i+1];
            if (lt.extruders.empty() || lt_next.extruders.empty())
                break;
            if (!lt_next.has_wipe_tower && (lt_next.extruders.front() != lt.extruders.back() || lt_next.extruders.size() > 1))
                lt_next.has_wipe_tower = true;
            // We should also check that the next wipe tower layer is no further than max_layer_height:
            unsigned int j = i+1;
            double last_wipe_tower_print_z = lt_next.print_z;
            while (++j < m_layer_tools.size()-1 && !m_layer_tools[j].has_wipe_tower)
                if (m_layer_tools[j+1].print_z - last_wipe_tower_print_z > max_layer_height + EPSILON) {
                    if (!config.enable_wrapping_detection)
                        m_layer_tools[j].has_wipe_tower = true;
                    last_wipe_tower_print_z = m_layer_tools[j].print_z;
                }
        }
    }

    // Calculate the wipe_tower_layer_height values.
    coordf_t wipe_tower_print_z_last = 0.;
    for (LayerTools &lt : m_layer_tools)
        if (lt.has_wipe_tower) {
            lt.wipe_tower_print_z       = lt.print_z;
            lt.wipe_tower_layer_height  = lt.print_z - wipe_tower_print_z_last;
            wipe_tower_print_z_last     = lt.print_z;
        }

    // Multi nozzle diameter: the tower layer height has to be printable by every nozzle that extrudes on
    // it, which is not necessarily the model layer height. plan_wipe_tower_z() replaces the values above
    // with a Z schedule that is decoupled from the model layer Z. Both tower implementations read the
    // scheduled values (Type1 in Print::_make_wipe_tower, Type2 in the same function's WipeTower2 branch
    // and in WipeTowerIntegration::tool_change()).
    if (multi_nozzle_diameter_mode_enabled(config))
        this->plan_wipe_tower_z(config);
}

// Multi nozzle diameter wipe tower Z planner.
//
// The tower is physically separate from the model, so a tower layer does not have to be printed at the
// model layer's Z. This lets a coarse nozzle own a thick tower layer while the model is still sliced on the
// fine grid, and it keeps a fine nozzle from having to purge a layer thicker than it can print.
//
// For every tower layer i:
//   H_min[i] = max over the nozzles extruding there of 0.2 * D   (what the coarsest nozzle must have)
//   H_pref[i] = the model layer delta, clamped into the printable windows
// A backward pass reserves room for the following coarse layers, a forward pass advances the tower, and
// two guard rails bound the lag / lead between the tower and the model. A lag larger than the limit is
// caught up in the same layer; WipeTower splits such a thick layer into sub-passes, so no extra tower
// layer has to be inserted into the tool ordering.
void ToolOrdering::plan_wipe_tower_z(const PrintConfig &config)
{
    m_tower_diameter_groups.clear();
    m_filament_to_diameter_group.clear();
    for (LayerTools &lt : m_layer_tools) {
        lt.wipe_tower_block_plans.clear();
        lt.wipe_tower_wall_plan = WipeTowerBlockLayerPlan{};
    }

    // Keep Type 1 (BBL) wipe tower behavior completely unchanged.
    if (m_print != nullptr && m_print->wipe_tower_type() != WipeTowerType::Type2) {
        constexpr double tower_h_min_factor = 0.20; // 0.2 D is the thinnest bead a nozzle can lay down
        constexpr double tower_h_max_factor = 0.70; // 0.7 D is the thickest one
        constexpr double max_z_lag          = 1.5;  // never let the tower fall further behind the model
        constexpr double max_z_lead         = 0.25; // and never let it run far ahead of it

        std::vector<size_t> layers;
        layers.reserve(m_layer_tools.size());
        for (size_t i = 0; i < m_layer_tools.size(); ++i)
            if (m_layer_tools[i].has_wipe_tower)
                layers.push_back(i);
        if (layers.empty())
            return;

        auto nozzle_of = [&config](unsigned int filament_id) -> double {
            const double diameter = double(nozzle_diameter_for_filament(config, filament_id + 1));
            return diameter > EPSILON ? diameter : 0.4;
        };

        auto tools_of = [this, &layers](size_t k) -> std::vector<unsigned int> {
            std::vector<unsigned int> tools = m_layer_tools[layers[k]].extruders;
            if (k > 0 && !m_layer_tools[layers[k - 1]].extruders.empty())
                tools.push_back(m_layer_tools[layers[k - 1]].extruders.back());
            for (size_t back = k; tools.empty() && back > 0; --back)
                tools = m_layer_tools[layers[back - 1]].extruders;
            if (tools.empty())
                for (size_t forward = k + 1; tools.empty() && forward < layers.size(); ++forward)
                    tools = m_layer_tools[layers[forward]].extruders;
            return tools;
        };

        const size_t n = layers.size();
        std::vector<double> model_z(n), h_min(n), h_max(n), upper(n), tower_z(n);
        for (size_t k = 0; k < n; ++k) {
            model_z[k] = double(m_layer_tools[layers[k]].print_z);
            h_min[k]   = tower_h_min_factor;
            h_max[k]   = tower_h_max_factor;
            const std::vector<unsigned int> tools = tools_of(k);
            if (! tools.empty()) {
                h_min[k] = 0.;
                h_max[k] = 0.;
                for (unsigned int tool : tools) {
                    h_min[k] = std::max(h_min[k], tower_h_min_factor * nozzle_of(tool));
                    h_max[k] = std::max(h_max[k], tower_h_max_factor * nozzle_of(tool));
                }
            }
            if (h_min[k] <= EPSILON)
                h_min[k] = 0.04;
            if (h_max[k] < h_min[k])
                h_max[k] = h_min[k];
        }

        upper[n - 1] = model_z[n - 1] + max_z_lead;
        for (size_t k = n - 1; k > 0; --k)
            upper[k - 1] = std::min(model_z[k - 1], upper[k] - h_min[k]);

        tower_z[0] = model_z[0];
        for (size_t k = 1; k < n; ++k) {
            const double model_delta = std::max(0., model_z[k] - model_z[k - 1]);
            const double preferred   = std::clamp(model_delta, h_min[k], h_max[k]);
            double       z           = tower_z[k - 1] + preferred;

            z = std::min(z, upper[k]);
            z = std::max(z, tower_z[k - 1] + h_min[k]);

            const double lag_floor = model_z[k] - max_z_lag;
            if (z < lag_floor)
                z = std::max(tower_z[k - 1] + h_min[k], lag_floor);

            const double lead_cap = model_z[k] + max_z_lead;
            if (z > lead_cap)
                z = std::max(tower_z[k - 1] + h_min[k], lead_cap);

            tower_z[k] = z;
        }

        for (size_t k = 0; k < n; ++k) {
            LayerTools &lt             = m_layer_tools[layers[k]];
            const double previous_z    = k == 0 ? 0. : tower_z[k - 1];
            lt.wipe_tower_print_z      = tower_z[k];
            lt.wipe_tower_layer_height = tower_z[k] - previous_z;
        }
        return;
    }

    // Type 2 multi-nozzle diameter planner: cluster participating filaments by nozzle diameter (0.01 mm).
    std::vector<unsigned int> used_filaments;
    for (const LayerTools &lt : m_layer_tools)
        append(used_filaments, lt.extruders);
    sort_remove_duplicates(used_filaments);
    if (used_filaments.empty())
        return;

    auto rounded_nozzle_of = [&config](unsigned int fid) -> float {
        float d = nozzle_diameter_for_filament(config, fid + 1);
        if (d <= 0.f)
            d = 0.4f;
        return std::round(d * 100.f) / 100.f;
    };

    for (unsigned int fid : used_filaments) {
        const float d = rounded_nozzle_of(fid);
        if (std::find_if(m_tower_diameter_groups.begin(), m_tower_diameter_groups.end(),
                         [d](float existing) { return std::abs(existing - d) < 0.005f; }) == m_tower_diameter_groups.end())
            m_tower_diameter_groups.push_back(d);
    }
    std::sort(m_tower_diameter_groups.begin(), m_tower_diameter_groups.end());

    const size_t G = m_tower_diameter_groups.size();
    std::vector<std::vector<unsigned int>> group_filaments(G);
    for (unsigned int fid : used_filaments) {
        const float d = rounded_nozzle_of(fid);
        for (size_t g = 0; g < G; ++g) {
            if (std::abs(m_tower_diameter_groups[g] - d) < 0.005f) {
                m_filament_to_diameter_group[fid] = int(g);
                group_filaments[g].push_back(fid);
                break;
            }
        }
    }

    // Per-group legal layer height window [h_min, h_max] and preferred native height h_pref.
    std::vector<double> h_min(G, 0.0), h_max(G, 0.0), h_pref(G, 0.0);
    double base_grid_lh = 0.0;
    if (m_print != nullptr && !m_print->objects().empty())
        base_grid_lh = m_print->objects().front()->slicing_parameters().layer_height;
    else if (m_print_object_ptr != nullptr)
        base_grid_lh = m_print_object_ptr->slicing_parameters().layer_height;

    const double min_grid_d = (m_print_full_config != nullptr && layer_grid_nozzle_diameter(*m_print_full_config) > EPSILON)
        ? layer_grid_nozzle_diameter(*m_print_full_config)
        : double(m_tower_diameter_groups.front());

    for (size_t g = 0; g < G; ++g) {
        const double D = double(m_tower_diameter_groups[g]);
        const double def_min = 0.20 * D;
        const double def_max = 0.70 * D;
        double cfg_min = 0.0;
        double cfg_max = std::numeric_limits<double>::max();
        bool has_cfg_min = false;
        bool has_cfg_max = false;
        for (unsigned int fid : group_filaments[g]) {
            if (fid < config.nozzle_diameter.values.size()) {
                if (fid < config.min_layer_height.values.size() && config.min_layer_height.values[fid] > EPSILON) {
                    cfg_min = std::max(cfg_min, config.min_layer_height.values[fid]);
                    has_cfg_min = true;
                }
                if (fid < config.max_layer_height.values.size() && config.max_layer_height.values[fid] > EPSILON) {
                    cfg_max = std::min(cfg_max, config.max_layer_height.values[fid]);
                    has_cfg_max = true;
                }
            }
        }
        h_min[g] = has_cfg_min ? std::max(def_min, cfg_min) : def_min;
        h_max[g] = has_cfg_max ? std::min(def_max, cfg_max) : def_max;
        if (h_min[g] <= EPSILON)
            h_min[g] = def_min;
        if (h_max[g] < h_min[g] - EPSILON) {
            h_min[g] = def_min;
            h_max[g] = def_max;
        }
        if (base_grid_lh > EPSILON) {
            const size_t band = adaptive_layer_band_size(D, min_grid_d, base_grid_lh);
            h_pref[g] = std::clamp(double(band) * base_grid_lh, h_min[g], h_max[g]);
        } else {
            h_pref[g] = std::clamp(0.5 * D, h_min[g], h_max[g]);
        }
    }

    // First-layer anchoring: skip leading support-only layers below actual first print layer height that have no toolchanges.
    const double grid_sub = (m_print_full_config != nullptr)
        ? double(std::max(1, layer_grid_subdivision(*m_print_full_config)))
        : 1.0;
    double initial_layer_h = std::max(0.0, config.initial_layer_print_height.value) / grid_sub;
    if (m_print != nullptr && !m_print->objects().empty())
        initial_layer_h = std::min(initial_layer_h, double(m_print->objects().front()->slicing_parameters().first_print_layer_height));
    else if (m_print_object_ptr != nullptr)
        initial_layer_h = std::min(initial_layer_h, double(m_print_object_ptr->slicing_parameters().first_print_layer_height));
    {
        int prev_tool = -1;
        for (LayerTools &lt : m_layer_tools) {
            if (lt.has_object || lt.print_z >= initial_layer_h - EPSILON)
                break;
            const bool has_tc = lt.extruders.size() > 1 ||
                                (prev_tool != -1 && !lt.extruders.empty() && int(lt.extruders.front()) != prev_tool);
            if (!has_tc && lt.has_wipe_tower)
                lt.has_wipe_tower = false;
            if (!lt.extruders.empty())
                prev_tool = int(lt.extruders.back());
        }
    }

    std::vector<size_t> layers;
    layers.reserve(m_layer_tools.size());
    for (size_t i = 0; i < m_layer_tools.size(); ++i)
        if (m_layer_tools[i].has_wipe_tower)
            layers.push_back(i);
    if (layers.empty())
        return;

    const size_t n = layers.size();
    std::vector<double> model_z(n);
    for (size_t k = 0; k < n; ++k)
        model_z[k] = double(m_layer_tools[layers[k]].print_z);

    // Simplified single-diameter path (G <= 1): keep first layer >= initial_layer_print_height and prune thin sparse layers.
    if (G <= 1) {
        int running_tool = -1;
        size_t next_layer_pos = 0;
        std::vector<bool> layer_has_tc(n, false);
        for (size_t i = 0; i < m_layer_tools.size(); ++i) {
            const LayerTools &lt = m_layer_tools[i];
            const bool is_tower = (next_layer_pos < n && layers[next_layer_pos] == i);
            bool tc = false;
            for (unsigned int t : lt.extruders) {
                if (running_tool != -1 && int(t) != running_tool)
                    tc = true;
                running_tool = int(t);
            }
            if (is_tower) {
                layer_has_tc[next_layer_pos] = tc;
                ++next_layer_pos;
            }
        }

        double cur_z = model_z[0];
        double last_h = model_z[0];
        m_layer_tools[layers[0]].wipe_tower_print_z      = cur_z;
        m_layer_tools[layers[0]].wipe_tower_layer_height = last_h;

        for (size_t k = 1; k < n; ++k) {
            LayerTools &lt = m_layer_tools[layers[k]];
            const double gap = model_z[k] - cur_z;
            if (!layer_has_tc[k]) {
                const double next_gap = (k + 1 < n) ? (model_z[k + 1] - cur_z) : 0.0;
                const bool too_thin = gap < h_min[0] - EPSILON;
                const bool can_skip = gap < h_pref[0] - EPSILON && (k + 1 < n) && next_gap <= h_max[0] + EPSILON;
                if (too_thin || can_skip) {
                    lt.has_wipe_tower = false;
                    continue;
                }
            }
            const double step = std::min(std::max(0.0, gap), h_max[0]);
            if (step > EPSILON) {
                cur_z += step;
                last_h = step;
            }
            lt.wipe_tower_print_z      = cur_z;
            lt.wipe_tower_layer_height = last_h;
        }
        return;
    }

    // Multi-diameter (G > 1): independent per-diameter-group block Z scheduling + unified outer wall scheduling.
    auto tool_has_ramming = [&config](unsigned int tid) -> bool {
        if (config.single_extruder_multi_material.value)
            return config.enable_filament_ramming.value;
        return config.filament_multitool_ramming.get_at(tid) &&
               config.filament_multitool_ramming_volume.get_at(tid) > 0. &&
               config.filament_multitool_ramming_flow.get_at(tid) > 0.;
    };

    bool has_any_local_z = false;
    if (m_print != nullptr) {
        for (const PrintObject *obj : m_print->objects()) {
            if (!obj->local_z_sublayer_plan().empty()) {
                has_any_local_z = true;
                break;
            }
        }
    }

    // Pre-scan toolchange events across all layers (including non-tower layers so running_tool stays exact).
    std::vector<std::vector<unsigned char>> need_wipe(n, std::vector<unsigned char>(G, 0));
    std::vector<std::vector<unsigned char>> need_unload(n, std::vector<unsigned char>(G, 0));
    std::vector<unsigned char>              layer_has_any_tc(n, 0);
    {
        int running_tool = -1;
        size_t next_layer_pos = 0;
        for (size_t i = 0; i < m_layer_tools.size(); ++i) {
            const LayerTools &lt = m_layer_tools[i];
            const bool is_tower = (next_layer_pos < n && layers[next_layer_pos] == i);
            for (unsigned int t : lt.extruders) {
                if (running_tool != -1 && int(t) != running_tool) {
                    if (is_tower) {
                        layer_has_any_tc[next_layer_pos] = 1;
                        const int g_new = filament_to_diameter_group(t);
                        if (g_new >= 0)
                            need_wipe[next_layer_pos][size_t(g_new)] = 1;
                        if (tool_has_ramming(unsigned(running_tool))) {
                            const int g_old = filament_to_diameter_group(unsigned(running_tool));
                            if (g_old >= 0)
                                need_unload[next_layer_pos][size_t(g_old)] = 1;
                        }
                    }
                }
                running_tool = int(t);
            }
            if (is_tower) {
                // If Local-Z sublayer passes exist and multiple tools share this layer, a Local-Z pass may
                // also wipe/unload the first extruder of this layer before the nominal pass restores it.
                if (has_any_local_z && lt.extruders.size() > 1) {
                    for (unsigned int t : lt.extruders) {
                        const int g = filament_to_diameter_group(t);
                        if (g >= 0) {
                            need_wipe[next_layer_pos][size_t(g)] = 1;
                            if (tool_has_ramming(t))
                                need_unload[next_layer_pos][size_t(g)] = 1;
                        }
                    }
                }
                ++next_layer_pos;
            }
        }
    }

    // Lookahead table: next model_z > model_z[k] where block g has its own wipe or unload (-1 if none).
    std::vector<std::vector<double>> next_own_z(n, std::vector<double>(G, -1.0));
    {
        std::vector<double> upcoming(G, -1.0);
        for (int k = int(n) - 1; k >= 0; --k) {
            for (size_t g = 0; g < G; ++g) {
                next_own_z[size_t(k)][g] = upcoming[g];
                if (need_wipe[size_t(k)][g] || need_unload[size_t(k)][g])
                    upcoming[g] = model_z[size_t(k)];
            }
        }
    }

    for (size_t k = 0; k < n; ++k) {
        m_layer_tools[layers[k]].wipe_tower_block_plans.assign(G, WipeTowerBlockLayerPlan{});
        m_layer_tools[layers[k]].wipe_tower_wall_plan = WipeTowerBlockLayerPlan{};
    }

    auto pick_coarsest_tool = [this](const std::vector<unsigned int> &tools) -> unsigned int {
        unsigned int best = tools.front();
        int best_g = filament_to_diameter_group(best);
        for (unsigned int t : tools) {
            const int g = filament_to_diameter_group(t);
            if (g > best_g) {
                best_g = g;
                best = t;
            }
        }
        return best;
    };

    auto pick_first_layer_tool = [this, &h_min, &h_max, &pick_coarsest_tool](const std::vector<unsigned int> &tools, double z0) -> unsigned int {
        int best_tool = -1;
        int best_g = -1;
        for (unsigned int t : tools) {
            const int g = filament_to_diameter_group(t);
            if (g >= 0 && z0 >= h_min[size_t(g)] - EPSILON && z0 <= h_max[size_t(g)] + EPSILON && g > best_g) {
                best_g = g;
                best_tool = int(t);
            }
        }
        return best_tool >= 0 ? unsigned(best_tool) : pick_coarsest_tool(tools);
    };

    std::vector<double> cur_block_z(G, 0.0);
    std::vector<double> last_block_h(G, 0.0);
    std::vector<int>    open_layer_idx(G, -1);
    double              cur_wall_z = 0.0;
    constexpr double    max_z_lag  = 0.6;

    // Layer k = 0 (first tower layer): all blocks + unified outer wall + brim anchored at model_z[0].
    {
        LayerTools &lt0 = m_layer_tools[layers[0]];
        const unsigned int first_tool = pick_first_layer_tool(lt0.extruders, model_z[0]);
        for (size_t g = 0; g < G; ++g) {
            WipeTowerBlockLayerPlan &bp = lt0.wipe_tower_block_plans[g];
            bp.active        = true;
            bp.new_z_layer   = true;
            bp.close_block   = false; // finalized by next new_z_layer or post-pass
            bp.solid_infill  = true;
            bp.print_z       = model_z[0];
            bp.layer_height  = model_z[0];
            bp.executor_tool = (need_wipe[0][g] || need_unload[0][g]) ? -1 : int(first_tool);
            cur_block_z[g]   = model_z[0];
            last_block_h[g]  = model_z[0];
            open_layer_idx[g] = 0;
        }
        WipeTowerBlockLayerPlan &wp = lt0.wipe_tower_wall_plan;
        wp.active        = true;
        wp.new_z_layer   = true;
        wp.close_block   = true;
        wp.solid_infill  = true;
        wp.print_z       = model_z[0];
        wp.layer_height  = model_z[0];
        wp.executor_tool = int(first_tool);
        cur_wall_z       = model_z[0];
    }

    // Subsequent tower layers k >= 1.
    for (size_t k = 1; k < n; ++k) {
        LayerTools &lt = m_layer_tools[layers[k]];
        if (lt.extruders.empty())
            continue;

        for (size_t g = 0; g < G; ++g) {
            WipeTowerBlockLayerPlan &bp = lt.wipe_tower_block_plans[g];
            const double gap = model_z[k] - cur_block_z[g];

            if (need_wipe[k][g] || need_unload[k][g]) {
                double eff_gap = gap;
                // If an unclosed thin backfill plane (not the bed layer) sits directly below and leaves
                // less than h_min[g], drop that unclosed backfill so this native tool accumulates real dz
                // instead of squeezing into a narrow gap.
                if (eff_gap < h_min[g] - EPSILON && open_layer_idx[g] > 0 &&
                    last_block_h[g] < h_min[g] - EPSILON) {
                    auto &prev_bp = m_layer_tools[layers[size_t(open_layer_idx[g])]].wipe_tower_block_plans[g];
                    if (prev_bp.executor_tool != -1 && !prev_bp.close_block) {
                        prev_bp.active      = false;
                        prev_bp.new_z_layer = false;
                        prev_bp.close_block = false;
                        cur_block_z[g]     -= last_block_h[g];
                        last_block_h[g]     = 0.0;
                        open_layer_idx[g]   = -1;
                        eff_gap             = model_z[k] - cur_block_z[g];
                    }
                }

                const bool can_reuse = open_layer_idx[g] >= 0 &&
                                       last_block_h[g] >= h_min[g] - EPSILON &&
                                       last_block_h[g] <= h_max[g] + EPSILON;
                if (eff_gap < h_min[g] - EPSILON && can_reuse) {
                    // Reuse existing unclosed Z plane (same Z, adjacent Y strip).
                    auto &prev_bp = m_layer_tools[layers[size_t(open_layer_idx[g])]].wipe_tower_block_plans[g];
                    if (prev_bp.solid_infill) {
                        bp.solid_infill      = true;
                        prev_bp.solid_infill = false;
                    }
                    bp.active         = true;
                    bp.new_z_layer    = false;
                    bp.close_block    = false;
                    bp.print_z        = cur_block_z[g];
                    bp.layer_height   = last_block_h[g];
                    bp.executor_tool  = -1;
                    open_layer_idx[g] = int(k);
                } else {
                    // Always advance Z by a printable step >= h_min[g] so print_z, layer_height, and
                    // physical dz stay strictly equal and E is never inflated into a narrower gap.
                    if (open_layer_idx[g] >= 0)
                        m_layer_tools[layers[size_t(open_layer_idx[g])]].wipe_tower_block_plans[g].close_block = true;
                    const double step = std::min(std::max(eff_gap, h_min[g]), h_max[g]);
                    cur_block_z[g]   += step;
                    last_block_h[g]   = step;
                    bp.active         = true;
                    bp.new_z_layer    = true;
                    bp.close_block    = false;
                    bp.print_z        = cur_block_z[g];
                    bp.layer_height   = step;
                    bp.executor_tool  = -1;
                    open_layer_idx[g] = int(k);
                }
            } else {
                // Idle block on this model layer: check if an active tool can opportunistically backfill it.
                unsigned int t_act = lt.extruders.back();
                int best_g_act = -1;
                for (unsigned int t : lt.extruders) {
                    const int gt = filament_to_diameter_group(t);
                    if (gt >= 0 && gap >= h_min[size_t(gt)] - EPSILON && gt > best_g_act) {
                        best_g_act = gt;
                        t_act = t;
                    }
                }
                const int g_act = filament_to_diameter_group(t_act);
                if (g_act >= 0) {
                    const bool want_backfill = gap >= h_pref[size_t(g_act)] - EPSILON ||
                                               gap >= max_z_lag ||
                                               (k + 1 == n && gap >= h_min[size_t(g_act)] - EPSILON);
                    if (want_backfill) {
                        double step = std::min(gap, h_max[size_t(g_act)]);
                        // Reserve comfortable vertical room before the next native event of block g
                        // (e.g. 0.21 mm for 0.6 mm, 0.28 mm for 0.8 mm, clamped to [h_min[g], h_pref[g]])
                        // so coarse nozzles land in a healthy 0.20~0.32 mm dz window instead of scraping h_min.
                        if (next_own_z[k][g] > 0.0) {
                            const double reserve_h     = std::clamp(0.35 * double(m_tower_diameter_groups[g]), h_min[g], h_pref[g]);
                            const double max_allowed_z = next_own_z[k][g] - reserve_h;
                            if (cur_block_z[g] + step > max_allowed_z + EPSILON)
                                step = max_allowed_z - cur_block_z[g];
                        }
                        if (step >= h_min[size_t(g_act)] - EPSILON && step <= h_max[size_t(g_act)] + EPSILON) {
                            if (open_layer_idx[g] >= 0)
                                m_layer_tools[layers[size_t(open_layer_idx[g])]].wipe_tower_block_plans[g].close_block = true;
                            cur_block_z[g]   += step;
                            last_block_h[g]   = step;
                            bp.active         = true;
                            bp.new_z_layer    = true;
                            bp.close_block    = false;
                            bp.print_z        = cur_block_z[g];
                            bp.layer_height   = step;
                            bp.executor_tool  = int(t_act);
                            open_layer_idx[g] = int(k);
                        }
                    }
                }
            }
        }

        // Unified outer wall scheduling: coarsest active tool prints single-loop wall at its native height.
        {
            const unsigned int t_coarse = pick_coarsest_tool(lt.extruders);
            const int g_c = filament_to_diameter_group(t_coarse);
            const double gap = model_z[k] - cur_wall_z;
            const double next_gap = (k + 1 < n) ? (model_z[k + 1] - cur_wall_z) : 0.0;
            if (g_c >= 0 && gap >= h_min[size_t(g_c)] - EPSILON &&
                (gap >= h_pref[size_t(g_c)] - EPSILON ||
                 (k + 1 < n && next_gap > h_max[size_t(g_c)] + EPSILON) ||
                 (k + 1 == n))) {
                const double step = std::min(gap, h_max[size_t(g_c)]);
                cur_wall_z += step;
                WipeTowerBlockLayerPlan &wp = lt.wipe_tower_wall_plan;
                wp.active        = true;
                wp.new_z_layer   = true;
                wp.close_block   = true;
                wp.print_z       = cur_wall_z;
                wp.layer_height  = step;
                wp.executor_tool = int(t_coarse);
            }
        }
    }

    // Post-pass 1: close every block's final open Z plane.
    for (size_t g = 0; g < G; ++g)
        if (open_layer_idx[g] >= 0)
            m_layer_tools[layers[size_t(open_layer_idx[g])]].wipe_tower_block_plans[g].close_block = true;

    // Post-pass 2: if a backfill layer was later shared and never closed on its own layer, transfer its
    // new_z_layer flag to the next active layer of that block and deactivate the empty ghost entry.
    for (size_t g = 0; g < G; ++g) {
        for (size_t k = 0; k < n; ++k) {
            WipeTowerBlockLayerPlan &bp = m_layer_tools[layers[k]].wipe_tower_block_plans[g];
            if (bp.active && bp.executor_tool != -1 && !bp.close_block) {
                bp.active      = false;
                bp.new_z_layer = false;
                for (size_t j = k + 1; j < n; ++j) {
                    WipeTowerBlockLayerPlan &bp_next = m_layer_tools[layers[j]].wipe_tower_block_plans[g];
                    if (bp_next.active) {
                        bp_next.new_z_layer = true;
                        break;
                    }
                }
            }
        }
    }

    // Post-pass 3:
    //  (a) Mark solid transition cap on the 1-2 coarser-nozzle backfill planes immediately preceding a native wipe/unload
    //      of a finer block.
    //  (b) When a coarse block (>= 0.6 mm) was backfilled by a finer nozzle with sparse empty grid right before its
    //      native wipe/unload, mark the immediately preceding fine-backfill plane as a 100% solid transition cap
    //      (and the plane before that, if also fine backfill, as dense bridging ~2.5 mm) so the coarse nozzle lands
    //      on a flat solid foundation instead of an ~8.9 mm sparse grid.
    for (size_t g = 0; g < G; ++g) {
        const bool is_coarse_block = m_tower_diameter_groups[g] >= 0.55f;
        struct BlockPlaneInfo {
            size_t close_k            = 0;
            bool   is_native          = false;
            bool   is_coarse_backfill = false;
            bool   is_fine_backfill   = false;
        };
        std::vector<BlockPlaneInfo> planes;
        bool cur_native          = false;
        bool cur_coarse_backfill = false;
        bool cur_fine_backfill   = false;
        bool in_plane            = false;
        for (size_t k = 0; k < n; ++k) {
            const WipeTowerBlockLayerPlan &bp = m_layer_tools[layers[k]].wipe_tower_block_plans[g];
            if (!bp.active)
                continue;
            if (!in_plane || bp.new_z_layer) {
                cur_native          = false;
                cur_coarse_backfill = false;
                cur_fine_backfill   = false;
                in_plane            = true;
            }
            if (bp.executor_tool == -1) {
                cur_native = true;
            } else {
                const int exec_g = filament_to_diameter_group(unsigned(bp.executor_tool));
                if (exec_g > int(g))
                    cur_coarse_backfill = true;
                else if (exec_g >= 0 && exec_g < int(g))
                    cur_fine_backfill = true;
            }
            if (bp.close_block) {
                planes.push_back({k, cur_native, !cur_native && cur_coarse_backfill, !cur_native && cur_fine_backfill});
                in_plane = false;
            }
        }
        for (size_t p = planes.size(); p-- > 1;) {
            if (planes[p].is_native && planes[p - 1].is_coarse_backfill) {
                for (int back = 1; back <= 2 && int(p) >= back; ++back) {
                    if (!planes[p - size_t(back)].is_coarse_backfill)
                        break;
                    m_layer_tools[layers[planes[p - size_t(back)].close_k]].wipe_tower_block_plans[g].solid_infill = true;
                }
            } else if (is_coarse_block && planes[p].is_native && planes[p - 1].is_fine_backfill) {
                m_layer_tools[layers[planes[p - 1].close_k]].wipe_tower_block_plans[g].solid_infill = true;
                if (p >= 2 && planes[p - 2].is_fine_backfill)
                    m_layer_tools[layers[planes[p - 2].close_k]].wipe_tower_block_plans[g].dense_infill = true;
            }
        }
    }

    // Post-pass 4: prune completely inactive layers and update fallback wipe_tower_print_z / layer_height.
    double max_z_so_far = 0.0;
    for (size_t k = 0; k < n; ++k) {
        LayerTools &lt = m_layer_tools[layers[k]];
        bool any_active = lt.wipe_tower_wall_plan.active;
        double layer_max_z = lt.wipe_tower_wall_plan.active ? lt.wipe_tower_wall_plan.print_z : 0.0;
        double layer_max_h = lt.wipe_tower_wall_plan.active ? lt.wipe_tower_wall_plan.layer_height : 0.0;
        for (const WipeTowerBlockLayerPlan &bp : lt.wipe_tower_block_plans) {
            if (bp.active) {
                any_active = true;
                if (bp.print_z > layer_max_z) {
                    layer_max_z = bp.print_z;
                    layer_max_h = bp.layer_height;
                }
            }
        }
        if (!any_active && !layer_has_any_tc[k]) {
            lt.has_wipe_tower = false;
            lt.wipe_tower_block_plans.clear();
            lt.wipe_tower_wall_plan = WipeTowerBlockLayerPlan{};
        } else {
            max_z_so_far = std::max(max_z_so_far, layer_max_z);
            lt.wipe_tower_print_z = max_z_so_far;
            if (layer_max_h > EPSILON)
                lt.wipe_tower_layer_height = layer_max_h;
        }
    }
}

void ToolOrdering::collect_extruder_statistics(bool prime_multi_material)
{
    m_first_printing_extruder = (unsigned int)-1;
    for (const auto &lt : m_layer_tools)
        if (! lt.extruders.empty()) {
            m_first_printing_extruder = lt.extruders.front();
            break;
        }

    m_last_printing_extruder = (unsigned int)-1;
    for (auto lt_it = m_layer_tools.rbegin(); lt_it != m_layer_tools.rend(); ++ lt_it)
        if (! lt_it->extruders.empty()) {
            m_last_printing_extruder = lt_it->extruders.back();
            break;
        }

    m_all_printing_extruders.clear();
    for (const auto &lt : m_layer_tools) {
        append(m_all_printing_extruders, lt.extruders);
        sort_remove_duplicates(m_all_printing_extruders);
    }

    if (prime_multi_material && ! m_all_printing_extruders.empty()) {
        // Reorder m_all_printing_extruders in the sequence they will be primed, the last one will be m_first_printing_extruder.
        // Then set m_first_printing_extruder to the 1st extruder primed.
        m_all_printing_extruders.erase(
            std::remove_if(m_all_printing_extruders.begin(), m_all_printing_extruders.end(),
                [ this ](const unsigned int eid) { return eid == m_first_printing_extruder; }),
            m_all_printing_extruders.end());
        m_all_printing_extruders.emplace_back(m_first_printing_extruder);
        m_first_printing_extruder = m_all_printing_extruders.front();
    }
}

void ToolOrdering::cal_most_used_extruder(const PrintConfig &config)
{
    // record
    std::vector<int> extruder_count;
    extruder_count.resize(config.nozzle_diameter.size(), 0);
    for (LayerTools &layer_tools : m_layer_tools) {
        std::vector<unsigned int> filaments = layer_tools.extruders;
        std::set<int> layer_extruder_count;
        //count once only
        for (unsigned int &filament : filaments) {
            layer_extruder_count.insert(config.filament_map.values[filament] - 1);
        }

        //record
        for (int extruder_id : layer_extruder_count) {
            extruder_count[extruder_id]++;
        }
    }

    // set key for most used extruder
    // count most used extruder
    most_used_extruder = 0;
    for (int extruder_id = 1; extruder_id < extruder_count.size(); extruder_id++) {
        if (extruder_count[extruder_id] >= extruder_count[most_used_extruder])
            most_used_extruder = extruder_id;
    }
}

float ToolOrdering::cal_max_additional_fan(const PrintConfig &config)
{
    // record
    float max_fan = 0;
    for (LayerTools &layer_tools : m_layer_tools) {
        std::vector<unsigned int> filaments = layer_tools.extruders;
        std::set<int>             layer_extruder_count;
        // count once only
        for (unsigned int &filament : filaments)
            if (max_fan < config.additional_cooling_fan_speed.get_at(filament))
                max_fan = config.additional_cooling_fan_speed.get_at(filament);
    }
    return max_fan;
}


//BBS: find first non support filament
bool ToolOrdering::cal_non_support_filaments(const PrintConfig &config,
                                                         unsigned int &     first_non_support_filament,
                                                         std::vector<int> & initial_non_support_filaments,
                                                         std::vector<int> & initial_filaments)
{
    int find_count = 0;
    int find_first_filaments_count = 0;
    bool has_non_support = has_non_support_filament(config);
    for (const LayerTools &layer_tool : m_layer_tools) {
        for (const unsigned int &filament : layer_tool.extruders) {
            //check first filament
            if (!config.filament_map.values.empty() && initial_filaments[config.filament_map.values[filament] - 1] == -1) {
                initial_filaments[config.filament_map.values[filament] - 1] = filament;
                find_first_filaments_count++;
            }

            if (has_non_support) {
                // check first non support filaments
                if (config.filament_is_support.get_at(filament))
                    continue;

                if (first_non_support_filament == (unsigned int) -1) first_non_support_filament = filament;

                // params missing, add protection
                // filament map missing means single nozzle, no need to set initial_non_support_filaments
                if (config.filament_map.values.empty())
                    return true;

                if (initial_non_support_filaments[config.filament_map.values[filament] - 1] == -1) {
                    initial_non_support_filaments[config.filament_map.values[filament] - 1] = filament;
                    find_count++;
                }

                if (find_count == initial_non_support_filaments.size())
                    return true;
            } else if (find_first_filaments_count == initial_filaments.size() || config.filament_map.values.empty()){
                    return false;
            }

        }
    }

    return false;
}

bool ToolOrdering::has_non_support_filament(const PrintConfig &config) {
    for (const unsigned int &filament : m_all_printing_extruders) {
        if (!config.filament_is_support.get_at(filament)) {
            return true;
        }
    }

    return false;
}

std::set<std::pair<std::vector<unsigned int>, std::vector<unsigned int>>> generate_combinations(const std::vector<unsigned int> &extruders)
{
    int                                                                       n = extruders.size();
    std::vector<bool>                                                         flags(n);
    std::set<std::pair<std::vector<unsigned int>, std::vector<unsigned int>>> unique_combinations;

    if (extruders.empty())
        return unique_combinations;

    for (int i = 1; i <= n / 2; ++i) {
        std::fill(flags.begin(), flags.begin() + i, true);
        std::fill(flags.begin() + i, flags.end(), false);

        do {
            std::vector<unsigned int> group1, group2;
            for (int j = 0; j < n; ++j) {
                if (flags[j]) {
                    group1.push_back(extruders[j]);
                } else {
                    group2.push_back(extruders[j]);
                }
            }

            if (group1.size() > group2.size()) { std::swap(group1, group2); }

            unique_combinations.insert({group1, group2});

        } while (std::prev_permutation(flags.begin(), flags.end()));
    }

    return unique_combinations;
}

float get_flush_volume(const std::vector<int> &filament_maps, const std::vector<unsigned int> &extruders, const std::vector<FlushMatrix> &matrix, size_t nozzle_nums)
{
    std::vector<std::vector<unsigned int>> nozzle_filaments;
    nozzle_filaments.resize(nozzle_nums);

    for (unsigned int filament_id : extruders) {
        nozzle_filaments[filament_maps[filament_id]].emplace_back(filament_id);
    }

    float flush_volume = 0;
    for (size_t nozzle_id = 0; nozzle_id < nozzle_nums; ++nozzle_id) {
        for (size_t i = 0; i + 1 < nozzle_filaments[nozzle_id].size(); ++i) {
            flush_volume += matrix[nozzle_id][nozzle_filaments[nozzle_id][i]][nozzle_filaments[nozzle_id][i+1]];
        }
    }

    return flush_volume;
}

std::vector<int> ToolOrdering::get_recommended_filament_maps(const std::vector<std::vector<unsigned int>>& layer_filaments, const Print* print,  const FilamentMapMode mode,const std::vector<std::set<int>>&physical_unprintables,const std::vector<std::set<int>>&geometric_unprintables)
{
    using namespace FilamentGroupUtils;
    if (!print || layer_filaments.empty())
        return std::vector<int>();

    const auto& print_config = print->config();
    const unsigned int filament_nums = (unsigned int)(print_config.filament_colour.values.size() + EPSILON);

    // get flush matrix
    std::vector<FlushMatrix> nozzle_flush_mtx;
    size_t extruder_nums = print_config.nozzle_diameter.values.size();
    for (size_t nozzle_id = 0; nozzle_id < extruder_nums; ++nozzle_id) {
        std::vector<float>              flush_matrix(cast<float>(get_flush_volumes_matrix(print_config.flush_volumes_matrix.values, nozzle_id, extruder_nums)));
        std::vector<std::vector<float>> wipe_volumes;
        for (unsigned int i = 0; i < filament_nums; ++i)
            wipe_volumes.push_back(std::vector<float>(flush_matrix.begin() + i * filament_nums, flush_matrix.begin() + (i + 1) * filament_nums));

        nozzle_flush_mtx.emplace_back(wipe_volumes);
    }
    auto flush_multiplies = print_config.flush_multiplier.values;
    flush_multiplies.resize(extruder_nums, 1);
    for (size_t nozzle_id = 0; nozzle_id < extruder_nums; ++nozzle_id) {
        for (auto& vec : nozzle_flush_mtx[nozzle_id]) {
            for (auto& v : vec)
                v *= flush_multiplies[nozzle_id];
        }
    }

    std::vector<LayerPrintSequence> other_layers_seqs = get_other_layers_print_sequence(print_config.other_layers_print_sequence_nums.value, print_config.other_layers_print_sequence.values);

    // other_layers_seq: the layer_idx and extruder_idx are base on 1
    auto get_custom_seq = [&other_layers_seqs](int layer_idx, std::vector<int>& out_seq) -> bool {
        for (size_t idx = other_layers_seqs.size() - 1; idx != size_t(-1); --idx) {
            const auto& other_layers_seq = other_layers_seqs[idx];
            if (layer_idx + 1 >= other_layers_seq.first.first && layer_idx + 1 <= other_layers_seq.first.second) {
                out_seq = other_layers_seq.second;
                return true;
            }
        }
        return false;
        };

    int master_extruder_id = print_config.master_extruder_id.value -1; // switch to 0 based idx
    std::vector<int>ret(filament_nums, master_extruder_id);
    bool ignore_ext_filament = false; // TODO: read from config
    // if mutli_extruder, calc group,otherwise set to 0
    if (extruder_nums == 2 && print->is_BBL_printer()) {
        std::vector<std::string> extruder_ams_count_str = print_config.extruder_ams_count.values;
        auto extruder_ams_counts = get_extruder_ams_count(extruder_ams_count_str);
        std::vector<int> group_size = calc_max_group_size(extruder_ams_counts, ignore_ext_filament);

        auto machine_filament_info = build_machine_filaments(print->get_extruder_filament_info(), extruder_ams_counts, ignore_ext_filament);

        std::vector<std::string> filament_types = print_config.filament_type.values;
        std::vector<std::string> filament_colours = print_config.filament_colour.values;
        std::vector<unsigned char> filament_is_support = print_config.filament_is_support.values;
        std::vector<std::string> filament_ids = print_config.filament_ids.values;
        // speacially handle tpu filaments
        auto used_filaments = collect_sorted_used_filaments(layer_filaments);
        auto tpu_filaments = get_filament_by_type(used_filaments, &print_config, "TPU");
        FGMode fg_mode = mode == FilamentMapMode::fmmAutoForMatch ? FGMode::MatchMode: FGMode::FlushMode;

        std::vector<std::set<int>> ext_unprintable_filaments;
        collect_unprintable_limits(physical_unprintables, geometric_unprintables, ext_unprintable_filaments);

        FilamentGroupContext context;
        {
            context.model_info.flush_matrix = std::move(nozzle_flush_mtx);
            context.model_info.unprintable_filaments = ext_unprintable_filaments;
            context.model_info.layer_filaments = layer_filaments;
            context.model_info.filament_ids = filament_ids;

            for (size_t idx = 0; idx < filament_types.size(); ++idx) {
                FilamentGroupUtils::FilamentInfo info;
                info.color = filament_colours[idx];
                info.type = filament_types[idx];
                info.is_support = filament_is_support[idx];
                context.model_info.filament_info.emplace_back(std::move(info));
            }

            context.machine_info.machine_filament_info = machine_filament_info;
            context.machine_info.max_group_size = std::move(group_size);
            context.machine_info.master_extruder_id = master_extruder_id;

            context.group_info.total_filament_num = (int)(filament_nums);
            context.group_info.max_gap_threshold = 0.01;
            context.group_info.strategy = FGStrategy::BestCost;
            context.group_info.mode = fg_mode;
            context.group_info.ignore_ext_filament = ignore_ext_filament;
        }


        if (!tpu_filaments.empty()) {
            ret = calc_filament_group_for_tpu(tpu_filaments, context.group_info.total_filament_num, context.machine_info.master_extruder_id);
        }
        else {
            FilamentGroup fg(context);
            fg.get_custom_seq = get_custom_seq;
            ret = fg.calc_filament_group();
        }
    } else if (extruder_nums > 1) {
        // For non-bbl multi-extruder printers we don't support filament group yet, and we use filament id as extruder id
        assert(extruder_nums == filament_nums);
        for (int i = 0; i < filament_nums; i++) {
            ret[i] = i;
        }
    }

    return ret;
}

FilamentChangeStats ToolOrdering::get_filament_change_stats(FilamentChangeMode mode)
{
    switch (mode)
    {
    case Slic3r::ToolOrdering::SingleExt:
        return m_stats_by_single_extruder;
    case Slic3r::ToolOrdering::MultiExtBest:
        return m_stats_by_multi_extruder_best;
    case Slic3r::ToolOrdering::MultiExtCurr:
        return m_stats_by_multi_extruder_curr;
    default:
        break;
    }
    return m_stats_by_single_extruder;
}

void ToolOrdering::reorder_extruders_for_minimum_flush_volume(bool reorder_first_layer)
{
    const PrintConfig* print_config = m_print_config_ptr;
    if (!print_config && m_print_object_ptr) {
        print_config = &(m_print_object_ptr->print()->config());
    }

    if (!print_config || m_layer_tools.empty())
        return;

    const unsigned int number_of_extruders = (unsigned int)(print_config->filament_colour.values.size() + EPSILON);

    using FlushMatrix = std::vector<std::vector<float>>;
    size_t             nozzle_nums = print_config->nozzle_diameter.values.size();
    const auto wipe_tower_type = m_print->wipe_tower_type();

    std::vector<FlushMatrix> nozzle_flush_mtx;
    for (size_t nozzle_id = 0; nozzle_id < nozzle_nums; ++nozzle_id) {
        std::vector<float> flush_matrix(cast<float>(get_flush_volumes_matrix(print_config->flush_volumes_matrix.values, nozzle_id, nozzle_nums)));
        std::vector<std::vector<float>> wipe_volumes;
        if ((print_config->purge_in_prime_tower && print_config->single_extruder_multi_material) || wipe_tower_type == WipeTowerType::Type1) {
            for (unsigned int i = 0; i < number_of_extruders; ++i)
                wipe_volumes.push_back(std::vector<float>(flush_matrix.begin() + i * number_of_extruders, flush_matrix.begin() + (i + 1) * number_of_extruders));
        } else {
            // populate wipe_volumes with prime_volume
            for (unsigned int i = 0; i < number_of_extruders; ++i)
                wipe_volumes.push_back(std::vector<float>(number_of_extruders, print_config->prime_volume));
        }
        nozzle_flush_mtx.emplace_back(wipe_volumes);
    }

    auto flush_multiplies = print_config->flush_multiplier.values;
    flush_multiplies.resize(nozzle_nums, 1);
    for (size_t nozzle_id = 0; nozzle_id < nozzle_nums; ++nozzle_id) {
        for (auto& vec : nozzle_flush_mtx[nozzle_id]) {
            for (auto& v : vec)
                v *= flush_multiplies[nozzle_id];
        }
    }

    std::vector<int>filament_maps(number_of_extruders, 0);
    FilamentMapMode map_mode = FilamentMapMode::fmmAutoForFlush;

    std::vector<std::vector<unsigned int>> layer_filaments;
    for (auto& lt : m_layer_tools) {
        layer_filaments.emplace_back(lt.extruders);
    }

    std::vector<unsigned int> used_filaments = collect_sorted_used_filaments(layer_filaments);

    std::vector<std::set<int>>geometric_unprintables = m_print->get_geometric_unprintable_filaments();
    std::vector<std::set<int>>physical_unprintables = m_print->get_physical_unprintable_filaments(used_filaments);

    filament_maps = m_print->get_filament_maps();
    map_mode = m_print->get_filament_map_mode();
    // only check and map in sequence mode, in by object mode, we check the map in print.cpp
    if (print_config->print_sequence != PrintSequence::ByObject || m_print->objects().size() == 1) {
        if (map_mode < FilamentMapMode::fmmManual) {
            const PrintConfig* print_config = m_print_config_ptr;
            if (!print_config && m_print_object_ptr) {
                print_config = &(m_print_object_ptr->print()->config());
            }

            filament_maps = ToolOrdering::get_recommended_filament_maps(layer_filaments, m_print, map_mode, physical_unprintables, geometric_unprintables);

            if (filament_maps.empty())
                return;
            std::transform(filament_maps.begin(), filament_maps.end(), filament_maps.begin(), [](int value) { return value + 1; });
            m_print->update_filament_maps_to_config(filament_maps);
        }
        std::transform(filament_maps.begin(), filament_maps.end(), filament_maps.begin(), [](int value) { return value - 1; });

        if (m_print->is_BBL_printer())
        check_filament_printable_after_group(used_filaments, filament_maps, print_config);
    }
    else {
        // we just need to change the map to 0 based
        std::transform(filament_maps.begin(), filament_maps.end(), filament_maps.begin(), [](int value) {return value - 1; });
    }

    std::vector<std::vector<unsigned int>>filament_sequences;
    std::vector<unsigned int>filament_lists(number_of_extruders);
    std::iota(filament_lists.begin(), filament_lists.end(), 0);

    std::vector<LayerPrintSequence> other_layers_seqs;
    const ConfigOptionInts* other_layers_print_sequence_op = print_config->option<ConfigOptionInts>("other_layers_print_sequence");
    const ConfigOptionInt* other_layers_print_sequence_nums_op = print_config->option<ConfigOptionInt>("other_layers_print_sequence_nums");
    if (other_layers_print_sequence_op && other_layers_print_sequence_nums_op) {
        const std::vector<int>& print_sequence = other_layers_print_sequence_op->values;
        int                     sequence_nums = other_layers_print_sequence_nums_op->value;
        other_layers_seqs = get_other_layers_print_sequence(sequence_nums, print_sequence);
    }

    size_t first_layer_idx = 0;
    while (first_layer_idx < m_layer_tools.size() && m_layer_tools[first_layer_idx].extruders.empty())
        ++first_layer_idx;
    std::vector<unsigned int>first_layer_filaments;
    if (first_layer_idx < m_layer_tools.size())
        first_layer_filaments = m_layer_tools[first_layer_idx].extruders;

    // other_layers_seq: the layer_idx and extruder_idx are base on 1
    auto get_custom_seq = [&other_layers_seqs, &reorder_first_layer, &first_layer_filaments, first_layer_idx](int layer_idx, std::vector<int>& out_seq) -> bool {
        if (!reorder_first_layer && layer_idx == int(first_layer_idx)) {
            out_seq.resize(first_layer_filaments.size());
            std::transform(first_layer_filaments.begin(), first_layer_filaments.end(), out_seq.begin(), [](auto item) {return item + 1; });
            return true;
        }
        for (size_t idx = other_layers_seqs.size() - 1; idx != size_t(-1); --idx) {
            const auto& other_layers_seq = other_layers_seqs[idx];
            if (layer_idx + 1 >= other_layers_seq.first.first && layer_idx + 1 <= other_layers_seq.first.second) {
                out_seq = other_layers_seq.second;
                return true;
            }
        }
        return false;
        };

    auto maps_without_group = filament_maps;
    for (auto& item : maps_without_group)
        item = 0;

    reorder_filaments_for_minimum_flush_volume(
        filament_lists,
        m_print->is_BBL_printer() ? filament_maps : maps_without_group, // non-bbl printers do not support filament group yet
        layer_filaments,
        nozzle_flush_mtx,
        get_custom_seq,
        &filament_sequences
    );

    auto curr_flush_info = calc_filament_change_info_by_toolorder(print_config, filament_maps, nozzle_flush_mtx, filament_sequences);
    if (nozzle_nums <= 1)
        m_stats_by_single_extruder = curr_flush_info;
    else {
        m_stats_by_multi_extruder_curr = curr_flush_info;
        if (map_mode == fmmAutoForFlush)
            m_stats_by_multi_extruder_best = curr_flush_info;
    }

    // in multi extruder mode,collect data with other mode
    if (nozzle_nums > 1) {
        // always calculate the info by one extruder
        {
            std::vector<std::vector<unsigned int>>filament_sequences_one_extruder;
            reorder_filaments_for_minimum_flush_volume(
                filament_lists,
                maps_without_group,
                layer_filaments,
                nozzle_flush_mtx,
                get_custom_seq,
                &filament_sequences_one_extruder
            );
            m_stats_by_single_extruder = calc_filament_change_info_by_toolorder(print_config, maps_without_group, nozzle_flush_mtx, filament_sequences_one_extruder);
        }
        // if not in best for flush mode,also calculate the info by best for flush mode
        if (map_mode != fmmAutoForFlush)
        {
            std::vector<std::vector<unsigned int>>filament_sequences_one_extruder;
            std::vector<int>filament_maps_auto = get_recommended_filament_maps(layer_filaments, m_print, fmmAutoForFlush, physical_unprintables, geometric_unprintables);
            reorder_filaments_for_minimum_flush_volume(
                filament_lists,
                filament_maps_auto,
                layer_filaments,
                nozzle_flush_mtx,
                get_custom_seq,
                &filament_sequences_one_extruder
            );
            m_stats_by_multi_extruder_best = calc_filament_change_info_by_toolorder(print_config, filament_maps_auto, nozzle_flush_mtx, filament_sequences_one_extruder);
        }
    }

    for (size_t i = 0; i < filament_sequences.size(); ++i)
        m_layer_tools[i].extruders = std::move(filament_sequences[i]);
}
// Layers are marked for infinite skirt aka draft shield. Not all the layers have to be printed.
void ToolOrdering::mark_skirt_layers(const PrintConfig &config, coordf_t max_layer_height)
{
    if (m_layer_tools.empty())
        return;

    size_t first_idx = 0;
    while (first_idx < m_layer_tools.size() && m_layer_tools[first_idx].extruders.empty())
        ++first_idx;
    if (first_idx == m_layer_tools.size()) {
        // No printed layer, no skirt will be printed.
        //FIXME throw an exception?
        return;
    }

    size_t i = first_idx;
    for (;;) {
        m_layer_tools[i].has_skirt = true;
        size_t j = i + 1;
        for (; j < m_layer_tools.size() && ! m_layer_tools[j].has_object; ++ j);
        // i and j are two successive layers printing an object.
        if (j == m_layer_tools.size())
            // Don't print skirt above the last object layer.
            break;
        // Mark some printing intermediate layers as having skirt.
        double last_z = m_layer_tools[i].print_z;
        for (size_t k = i + 1; k < j; ++ k) {
            if (m_layer_tools[k + 1].print_z - last_z > max_layer_height + EPSILON) {
                // Layer k is the last one not violating the maximum layer height.
                // Don't extrude skirt on empty layers.
                while (m_layer_tools[k].extruders.empty())
                    -- k;
                if (m_layer_tools[k].has_skirt) {
                    // Skirt cannot be generated due to empty layers, there would be a missing layer in the skirt.
                    //FIXME throw an exception?
                    break;
                }
                m_layer_tools[k].has_skirt = true;
                last_z = m_layer_tools[k].print_z;
            }
        }
        i = j;
    }
}

// Assign a pointer to a custom G-code to the respective ToolOrdering::LayerTools.
// Ignore color changes, which are performed on a layer and for such an extruder, that the extruder will not be printing above that layer.
// If multiple events are planned over a span of a single layer, use the last one.

// BBS: replace model custom gcode with current plate custom gcode
static CustomGCode::Info custom_gcode_per_print_z;
void ToolOrdering::assign_custom_gcodes(const Print &print)
{
	// Only valid for non-sequential print.
	assert(print.config().print_sequence == PrintSequence::ByLayer);

    custom_gcode_per_print_z = print.model().get_curr_plate_custom_gcodes();
	if (custom_gcode_per_print_z.gcodes.empty())
		return;

    // BBS
	auto 						num_filaments = unsigned(print.config().filament_diameter.size());
	CustomGCode::Mode 			mode          =
		(num_filaments == 1) ? CustomGCode::SingleExtruder :
		print.object_extruders().size() == 1 ? CustomGCode::MultiAsSingle : CustomGCode::MultiExtruder;
    CustomGCode::Mode           model_mode    = print.model().get_curr_plate_custom_gcodes().mode;
	std::vector<unsigned char> 	extruder_printing_above(num_filaments, false);
	auto 						custom_gcode_it = custom_gcode_per_print_z.gcodes.rbegin();
	// Tool changes and color changes will be ignored, if the model's tool/color changes were entered in mm mode and the print is in non mm mode
	// or vice versa.
	bool 						ignore_tool_and_color_changes = (mode == CustomGCode::MultiExtruder) != (model_mode == CustomGCode::MultiExtruder);
	// If printing on a single extruder machine, make the tool changes trigger color change (M600) events.
	bool 						tool_changes_as_color_changes = mode == CustomGCode::SingleExtruder && model_mode == CustomGCode::MultiAsSingle;

	// From the last layer to the first one:
    coordf_t print_z_above = std::numeric_limits<coordf_t>::lowest();
	for (auto it_lt = m_layer_tools.rbegin(); it_lt != m_layer_tools.rend(); ++ it_lt) {
		LayerTools &lt = *it_lt;
		// Add the extruders of the current layer to the set of extruders printing at and above this print_z.
		for (unsigned int i : lt.extruders)
			extruder_printing_above[i] = true;
		// Skip all custom G-codes above this layer and skip all extruder switches.
		for (; custom_gcode_it != custom_gcode_per_print_z.gcodes.rend() && (
            (print_z_above > lt.print_z && custom_gcode_it->print_z > 0.5 * (lt.print_z + print_z_above))
            || custom_gcode_it->type == CustomGCode::ToolChange); ++ custom_gcode_it);
        print_z_above = lt.print_z;
		if (custom_gcode_it == custom_gcode_per_print_z.gcodes.rend())
			// Custom G-codes were processed.
			break;
		// Some custom G-code is configured for this layer or a layer below.
		const CustomGCode::Item &custom_gcode = *custom_gcode_it;
		// print_z of the layer below the current layer.
		coordf_t print_z_below = 0.;
		if (auto it_lt_below = it_lt; ++ it_lt_below != m_layer_tools.rend())
			print_z_below = it_lt_below->print_z;
        if (custom_gcode.print_z > 0.5 * (print_z_below + lt.print_z)) {
			// The custom G-code applies to the current layer.
			bool color_change = custom_gcode.type == CustomGCode::ColorChange;
			bool tool_change  = custom_gcode.type == CustomGCode::ToolChange;
			bool pause_or_custom_gcode = ! color_change && ! tool_change;
			bool apply_color_change = ! ignore_tool_and_color_changes &&
				// If it is color change, it will actually be useful as the exturder above will print.
                // BBS
				(color_change ? 
					mode == CustomGCode::SingleExtruder || 
						(custom_gcode.extruder <= int(num_filaments) && extruder_printing_above[unsigned(custom_gcode.extruder - 1)]) :
				 	tool_change && tool_changes_as_color_changes);
			if (pause_or_custom_gcode || apply_color_change)
        		lt.custom_gcode = &custom_gcode;
			// Consume that custom G-code event.
			++ custom_gcode_it;
		}
	}
}

const LayerTools& ToolOrdering::tools_for_layer(coordf_t print_z) const
{
    auto it_layer_tools = std::lower_bound(m_layer_tools.begin(), m_layer_tools.end(), LayerTools(print_z - EPSILON));
    assert(it_layer_tools != m_layer_tools.end());
    coordf_t dist_min = std::abs(it_layer_tools->print_z - print_z);
    for (++ it_layer_tools; it_layer_tools != m_layer_tools.end(); ++ it_layer_tools) {
        coordf_t d = std::abs(it_layer_tools->print_z - print_z);
        if (d >= dist_min)
            break;
        dist_min = d;
    }
    -- it_layer_tools;
    assert(dist_min < EPSILON);
    return *it_layer_tools;
}

// This function is called from Print::mark_wiping_extrusions and sets extruder this entity should be printed with (-1 .. as usual)
void WipingExtrusions::set_extruder_override(const ExtrusionEntity* entity, const PrintObject* object, size_t copy_id, int extruder, size_t num_of_copies)
{
    something_overridden = true;

    auto entity_map_it = (entity_map.emplace(std::make_tuple(entity, object), ExtruderPerCopy())).first; // (add and) return iterator
    ExtruderPerCopy& copies_vector = entity_map_it->second;
    copies_vector.resize(num_of_copies, -1);

    if (copies_vector[copy_id] != -1)
        std::cout << "ERROR: Entity extruder overriden multiple times!!!\n";    // A debugging message - this must never happen.

    copies_vector[copy_id] = extruder;
}

// BBS
void WipingExtrusions::set_support_extruder_override(const PrintObject* object, size_t copy_id, int extruder, size_t num_of_copies)
{
    something_overridden = true;
    support_map.emplace(object, extruder);
}

void WipingExtrusions::set_support_interface_extruder_override(const PrintObject* object, size_t copy_id, int extruder, size_t num_of_copies)
{
    something_overridden = true;
    support_intf_map.emplace(object, extruder);
}

// Finds first non-soluble extruder on the layer
int WipingExtrusions::first_nonsoluble_extruder_on_layer(const PrintConfig& print_config) const
{
    const LayerTools& lt = *m_layer_tools;
    for (auto extruders_it = lt.extruders.begin(); extruders_it != lt.extruders.end(); ++extruders_it)
        if (!print_config.filament_soluble.get_at(*extruders_it) && !print_config.filament_is_support.get_at(*extruders_it))
            return (*extruders_it);

    return (-1);
}

// Finds last non-soluble extruder on the layer
int WipingExtrusions::last_nonsoluble_extruder_on_layer(const PrintConfig& print_config) const
{
    const LayerTools& lt = *m_layer_tools;
    for (auto extruders_it = lt.extruders.rbegin(); extruders_it != lt.extruders.rend(); ++extruders_it)
        if (!print_config.filament_soluble.get_at(*extruders_it) && !print_config.filament_is_support.get_at(*extruders_it))
            return (*extruders_it);

    return (-1);
}

// Decides whether this entity could be overridden
bool WipingExtrusions::is_overriddable(const ExtrusionEntityCollection& eec, const PrintConfig& print_config, const PrintObject& object, const PrintRegion& region) const
{
    if (print_config.filament_soluble.get_at(m_layer_tools->extruder(eec, region)))
        return false;

    if (object.config().flush_into_objects)
        return true;

    if (!object.config().flush_into_infill || eec.role() != erInternalInfill)
        return false;

    return true;
}

// BBS
bool WipingExtrusions::is_support_overriddable(const ExtrusionRole role, const PrintObject& object) const
{
    if (!object.config().flush_into_support)
        return false;

    if (role == erMixed) {
        return object.config().support_filament == 0 || object.config().support_interface_filament == 0;
    }
    else if (role == erSupportMaterial || role == erSupportTransition) {
        return object.config().support_filament == 0;
    }
    else if (role == erSupportMaterialInterface) {
        return object.config().support_interface_filament == 0;
    }

    return false;
}

// Following function iterates through all extrusions on the layer, remembers those that could be used for wiping after toolchange
// and returns volume that is left to be wiped on the wipe tower.
float WipingExtrusions::mark_wiping_extrusions(const Print& print, unsigned int old_extruder, unsigned int new_extruder, float volume_to_wipe)
{
    const LayerTools& lt = *m_layer_tools;
    const float min_infill_volume = 0.f; // ignore infill with smaller volume than this

    if (! this->something_overridable || volume_to_wipe <= 0. || print.config().filament_soluble.get_at(old_extruder) || print.config().filament_soluble.get_at(new_extruder))
        return std::max(0.f, volume_to_wipe); // Soluble filament cannot be wiped in a random infill, neither the filament after it

    // BBS
    if (print.config().filament_is_support.get_at(old_extruder) || print.config().filament_is_support.get_at(new_extruder))
        return std::max(0.f, volume_to_wipe); // Support filament cannot be used to print support, infill, wipe_tower, etc.

    // we will sort objects so that dedicated for wiping are at the beginning:
    ConstPrintObjectPtrs object_list = print.objects().vector();
    // BBS: fix the exception caused by not fixed order between different objects
    std::sort(object_list.begin(), object_list.end(), [object_list](const PrintObject* a, const PrintObject* b) {
        if (a->config().flush_into_objects != b->config().flush_into_objects) {
            return a->config().flush_into_objects.getBool();
        }
        else {
            return a->id() < b->id();
        }
    });

    // We will now iterate through
    //  - first the dedicated objects to mark perimeters or infills (depending on infill_first)
    //  - second through the dedicated ones again to mark infills or perimeters (depending on infill_first)
    //  - then all the others to mark infills (in case that !infill_first, we must also check that the perimeter is finished already
    // this is controlled by the following variable:
    bool perimeters_done = false;

    for (int i=0 ; i<(int)object_list.size() + (perimeters_done ? 0 : 1); ++i) {
        if (!perimeters_done && (i==(int)object_list.size() || !object_list[i]->config().flush_into_objects)) { // we passed the last dedicated object in list
            perimeters_done = true;
            i=-1;   // let's go from the start again
            continue;
        }

        const PrintObject* object = object_list[i];

        // Finds this layer:
        const Layer* this_layer = object->get_layer_at_printz(lt.print_z, EPSILON);
        if (this_layer == nullptr)
        	continue;

        size_t num_of_copies = object->instances().size();

        // iterate through copies (aka PrintObject instances) first, so that we mark neighbouring infills to minimize travel moves
        for (unsigned int copy = 0; copy < num_of_copies; ++copy) {
            for (const LayerRegion *layerm : this_layer->regions()) {
                const auto &region = layerm->region();

                if (!object->config().flush_into_infill && !object->config().flush_into_objects && !object->config().flush_into_support)
                    continue;
                bool wipe_into_infill_only = !object->config().flush_into_objects && object->config().flush_into_infill;
                bool is_infill_first = region.config().is_infill_first;
                if (is_infill_first != perimeters_done || wipe_into_infill_only) {
                    for (const ExtrusionEntity* ee : layerm->fills.entities) {                      // iterate through all infill Collections
                        auto* fill = dynamic_cast<const ExtrusionEntityCollection*>(ee);

                        if (!is_overriddable(*fill, print.config(), *object, region))
                            continue;

                        if (wipe_into_infill_only && ! is_infill_first)
                            // In this case we must check that the original extruder is used on this layer before the one we are overridding
                            // (and the perimeters will be finished before the infill is printed):
                            if (!lt.is_extruder_order(lt.wall_filament(region), new_extruder))
                                continue;

                        if ((!is_entity_overridden(fill, object, copy) && fill->total_volume() > min_infill_volume))
                        {     // this infill will be used to wipe this extruder
                            set_extruder_override(fill, object, copy, new_extruder, num_of_copies);
                            if ((volume_to_wipe -= float(fill->total_volume())) <= 0.f)
                            	// More material was purged already than asked for.
	                            return 0.f;
                        }
                    }
                }

                // Now the same for perimeters - see comments above for explanation:
                if (object->config().flush_into_objects && is_infill_first == perimeters_done)
                {
                    for (const ExtrusionEntity* ee : layerm->perimeters.entities) {
                        auto* fill = dynamic_cast<const ExtrusionEntityCollection*>(ee);
                        if (is_overriddable(*fill, print.config(), *object, region) && !is_entity_overridden(fill, object, copy) && fill->total_volume() > min_infill_volume) {
                            set_extruder_override(fill, object, copy, new_extruder, num_of_copies);
                            if ((volume_to_wipe -= float(fill->total_volume())) <= 0.f)
                            	// More material was purged already than asked for.
	                            return 0.f;
                        }
                    }
                }
            }

            // BBS
            if (object->config().flush_into_support) {
                auto& object_config = object->config();
                const SupportLayer* this_support_layer = object->get_support_layer_at_printz(lt.print_z, EPSILON);

                do {
                    if (this_support_layer == nullptr)
                        break;

                    // BBS multi-diameter: a support slab thicker than the object layers is pinned to the filament
                    // it was planned for, so it must not be flushed into by an arbitrary other filament.
                    bool support_overriddable = object_config.support_filament == 0 && this_support_layer->planned_filament_id == 0;
                    bool support_intf_overriddable =
                        object_config.support_interface_filament == 0 &&
                        this_support_layer->planned_interface_filament_id == 0;
                    if (!support_overriddable && !support_intf_overriddable)
                        break;

                    auto &entities = this_support_layer->support_fills.entities;
                    if (support_overriddable && !is_support_overridden(object) && !(object_config.support_interface_not_for_body.value && !support_intf_overriddable &&(new_extruder==object_config.support_interface_filament-1||old_extruder==object_config.support_interface_filament-1))) {
                        set_support_extruder_override(object, copy, new_extruder, num_of_copies);
                        for (const ExtrusionEntity* ee : entities) {
                            if (ee->role() == erSupportMaterial || ee->role() == erSupportTransition)
                                volume_to_wipe -= ee->total_volume();

                            if (volume_to_wipe <= 0.f)
                                return 0.f;
                        }
                    }

                    if (support_intf_overriddable && !is_support_interface_overridden(object)) {
                        set_support_interface_extruder_override(object, copy, new_extruder, num_of_copies);
                        for (const ExtrusionEntity* ee : entities) {
                            if (ee->role() == erSupportMaterialInterface)
                                volume_to_wipe -= ee->total_volume();

                            if (volume_to_wipe <= 0.f)
                                return 0.f;
                        }
                    }
                } while (0);
            }
        }
    }
	// Some purge remains to be done on the Wipe Tower.
    assert(volume_to_wipe > 0.);
    return volume_to_wipe;
}



// Called after all toolchanges on a layer were mark_infill_overridden. There might still be overridable entities,
// that were not actually overridden. If they are part of a dedicated object, printing them with the extruder
// they were initially assigned to might mean violating the perimeter-infill order. We will therefore go through
// them again and make sure we override it.
void WipingExtrusions::ensure_perimeters_infills_order(const Print& print)
{
	if (! this->something_overridable)
		return;

    const LayerTools& lt = *m_layer_tools;
    unsigned int first_nonsoluble_extruder = first_nonsoluble_extruder_on_layer(print.config());
    unsigned int last_nonsoluble_extruder = last_nonsoluble_extruder_on_layer(print.config());

    for (const PrintObject* object : print.objects()) {
        // Finds this layer:
        const Layer* this_layer = object->get_layer_at_printz(lt.print_z, EPSILON);
        if (this_layer == nullptr)
        	continue;
        size_t num_of_copies = object->instances().size();

        for (size_t copy = 0; copy < num_of_copies; ++copy) {    // iterate through copies first, so that we mark neighbouring infills to minimize travel moves
            for (const LayerRegion *layerm : this_layer->regions()) {
                const auto &region = layerm->region();
                //BBS
                if (!object->config().flush_into_infill && !object->config().flush_into_objects)
                    continue;

                bool is_infill_first = region.config().is_infill_first;
                for (const ExtrusionEntity* ee : layerm->fills.entities) {                      // iterate through all infill Collections
                    auto* fill = dynamic_cast<const ExtrusionEntityCollection*>(ee);

                    if (!is_overriddable(*fill, print.config(), *object, region)
                     || is_entity_overridden(fill, object, copy) )
                        continue;

                    // This infill could have been overridden but was not - unless we do something, it could be
                    // printed before its perimeter, or not be printed at all (in case its original extruder has
                    // not been added to LayerTools
                    // Either way, we will now force-override it with something suitable:
                    //BBS
                    if (is_infill_first
                    //BBS
                    //|| object->config().flush_into_objects  // in this case the perimeter is overridden, so we can override by the last one safely
                    || lt.is_extruder_order(lt.wall_filament(region), last_nonsoluble_extruder    // !infill_first, but perimeter is already printed when last extruder prints
                    || ! lt.has_extruder(lt.sparse_infill_filament(region)))) // we have to force override - this could violate infill_first (FIXME)
                        set_extruder_override(fill, object, copy, (is_infill_first ? first_nonsoluble_extruder : last_nonsoluble_extruder), num_of_copies);
                    else {
                        // In this case we can (and should) leave it to be printed normally.
                        // Force overriding would mean it gets printed before its perimeter.
                    }
                }

                // Now the same for perimeters - see comments above for explanation:
                for (const ExtrusionEntity* ee : layerm->perimeters.entities) {                      // iterate through all perimeter Collections
                    auto* fill = dynamic_cast<const ExtrusionEntityCollection*>(ee);
                    if (is_overriddable(*fill, print.config(), *object, region) && ! is_entity_overridden(fill, object, copy))
                        set_extruder_override(fill, object, copy, (is_infill_first ? last_nonsoluble_extruder : first_nonsoluble_extruder), num_of_copies);
                }
            }
        }
    }
}

// Following function is called from GCode::process_layer and returns pointer to vector with information about which extruders should be used for given copy of this entity.
// If this extrusion does not have any override, nullptr is returned.
// Otherwise it modifies the vector in place and changes all -1 to correct_extruder_id (at the time the overrides were created, correct extruders were not known,
// so -1 was used as "print as usual").
// The resulting vector therefore keeps track of which extrusions are the ones that were overridden and which were not. If the extruder used is overridden,
// its number is saved as is (zero-based index). Regular extrusions are saved as -number-1 (unfortunately there is no negative zero).
const WipingExtrusions::ExtruderPerCopy* WipingExtrusions::get_extruder_overrides(const ExtrusionEntity* entity, const PrintObject* object, int correct_extruder_id, size_t num_of_copies)
{
	ExtruderPerCopy *overrides = nullptr;
    auto entity_map_it = entity_map.find(std::make_tuple(entity, object));
    if (entity_map_it != entity_map.end()) {
        overrides = &entity_map_it->second;
    	overrides->resize(num_of_copies, -1);
	    // Each -1 now means "print as usual" - we will replace it with actual extruder id (shifted it so we don't lose that information):
	    std::replace(overrides->begin(), overrides->end(), -1, -correct_extruder_id-1);
	}
    return overrides;
}

// BBS
int WipingExtrusions::get_support_extruder_overrides(const PrintObject* object)
{
    auto iter = support_map.find(object);
    if (iter != support_map.end())
        return iter->second;

    return -1;
}

int WipingExtrusions::get_support_interface_extruder_overrides(const PrintObject* object)
{
    auto iter = support_intf_map.find(object);
    if (iter != support_intf_map.end())
        return iter->second;

    return -1;
}


} // namespace Slic3r
