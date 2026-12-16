#include <boost/log/trivial.hpp>

#include <tbb/parallel_for.h>

#include <atomic>
#include <iomanip>
#include <map>
#include <sstream>

#include "AdaptiveLayerMerge.hpp"
#include "ClipperUtils.hpp"
#include "ElephantFootCompensation.hpp"
#include "Exception.hpp"
#include "I18N.hpp"
#include "Layer.hpp"
#include "LocalZCycleSolver.hpp"
#include "MultiMaterialSegmentation.hpp"
#include "Print.hpp"
//BBS
#include "ShortestPath.hpp"
#include "libslic3r/Feature/Interlocking/InterlockingGenerator.hpp"

//! macro used to mark string used at localization, return same string
#define L(s) Slic3r::I18N::translate(s)

namespace Slic3r {

bool PrintObject::clip_multipart_objects = true;
bool PrintObject::infill_only_where_needed = false;

// Orca: ZAA (Z contouring) - when enabled, the slicing plane is not the middle of the layer
// but @zaa_min_z above the layer bottom, so the sliced cross-section matches the bottom of
// the layer. The contouring pass then moves the top-surface extrusion paths up to the real
// surface. The smallest @zaa_min_z across all regions of the object wins.
static coordf_t compute_slice_z(PrintObject *print_object, size_t i_layer, coordf_t lo, coordf_t hi)
{
    bool     zaa_active = false;
    coordf_t z_offset   = 0.0;

    size_t num_regions = print_object->num_printing_regions();
    for (size_t rid = 0; rid < num_regions; ++rid) {
        const auto &rcfg = print_object->printing_region(rid).config();
        if (rcfg.zaa_enabled) {
            if (! zaa_active || rcfg.zaa_min_z < z_offset)
                z_offset = rcfg.zaa_min_z;
            zaa_active = true;
        }
    }

    if (! zaa_active || i_layer == 0) {
        return 0.5 * (lo + hi);
    }

    coordf_t slice_z = lo + z_offset;
    if ((slice_z < lo && ! is_approx(slice_z, lo)) || (slice_z > hi && ! is_approx(slice_z, hi))) {
        throw RuntimeError("Bad min Z value");
    }
    return slice_z;
}

LayerPtrs new_layers(
    PrintObject                 *print_object,
    // Object layers (pairs of bottom/top Z coordinate), without the raft.
    const std::vector<coordf_t> &object_layers)
{
    LayerPtrs out;
    out.reserve(object_layers.size());
    auto     id   = int(print_object->slicing_parameters().raft_layers());
    coordf_t zmin = print_object->slicing_parameters().object_print_z_min;
    Layer   *prev = nullptr;
    for (size_t i_layer = 0; i_layer < object_layers.size(); i_layer += 2) {
        coordf_t lo = object_layers[i_layer];
        coordf_t hi = object_layers[i_layer + 1];
        // Orca: ZAA shifts the slicing plane towards the bottom of the layer.
        coordf_t slice_z = compute_slice_z(print_object, i_layer / 2, lo, hi);
        Layer *layer = new Layer(id ++, print_object, hi - lo, hi + zmin, slice_z);
        out.emplace_back(layer);
        if (prev != nullptr) {
            prev->upper_layer = layer;
            layer->lower_layer = prev;
        }
        prev = layer;
    }
    return out;
}

// Slice single triangle mesh.
static std::vector<ExPolygons> slice_volume(
    const ModelVolume             &volume,
    const std::vector<float>      &zs,
    const MeshSlicingParamsEx     &params,
    const std::function<void()>   &throw_on_cancel_callback)
{
    std::vector<ExPolygons> layers;
    if (! zs.empty()) {
        indexed_triangle_set its = volume.mesh().its;
        if (its.indices.size() > 0) {
            MeshSlicingParamsEx params2 { params };
            params2.trafo = params2.trafo * volume.get_matrix();
            if (params2.trafo.rotation().determinant() < 0.)
                its_flip_triangles(its);
            layers = slice_mesh_ex(its, zs, params2, throw_on_cancel_callback);
            throw_on_cancel_callback();
        }
    }
    return layers;
}

// Slice single triangle mesh.
// Filter the zs not inside the ranges. The ranges are closed at the bottom and open at the top, they are sorted lexicographically and non overlapping.
static std::vector<ExPolygons> slice_volume(
    const ModelVolume                           &volume,
    const std::vector<float>                    &z,
    const std::vector<t_layer_height_range>     &ranges,
    const MeshSlicingParamsEx                   &params,
    const std::function<void()>                 &throw_on_cancel_callback)
{
    std::vector<ExPolygons> out;
    if (! z.empty() && ! ranges.empty()) {
        if (ranges.size() == 1 && z.front() >= ranges.front().first && z.back() < ranges.front().second) {
            // All layers fit into a single range.
            out = slice_volume(volume, z, params, throw_on_cancel_callback);
        } else {
            std::vector<float>                     z_filtered;
            std::vector<std::pair<size_t, size_t>> n_filtered;
            z_filtered.reserve(z.size());
            n_filtered.reserve(2 * ranges.size());
            size_t i = 0;
            for (const t_layer_height_range &range : ranges) {
                for (; i < z.size() && z[i] < range.first; ++ i) ;
                size_t first = i;
                for (; i < z.size() && z[i] < range.second; ++ i)
                    z_filtered.emplace_back(z[i]);
                if (i > first)
                    n_filtered.emplace_back(std::make_pair(first, i));
            }
            if (! n_filtered.empty()) {
                std::vector<ExPolygons> layers = slice_volume(volume, z_filtered, params, throw_on_cancel_callback);
                out.assign(z.size(), ExPolygons());
                i = 0;
                for (const std::pair<size_t, size_t> &span : n_filtered)
                    for (size_t j = span.first; j < span.second; ++ j)
                        out[j] = std::move(layers[i ++]);
            }
        }
    }
    return out;
}
static inline bool model_volume_needs_slicing(const ModelVolume &mv)
{
    ModelVolumeType type = mv.type();
    return type == ModelVolumeType::MODEL_PART || type == ModelVolumeType::NEGATIVE_VOLUME || type == ModelVolumeType::PARAMETER_MODIFIER;
}

// Slice printable volumes, negative volumes and modifier volumes, sorted by ModelVolume::id().
// Apply closing radius.
// Apply positive XY compensation to ModelVolumeType::MODEL_PART and ModelVolumeType::PARAMETER_MODIFIER, not to ModelVolumeType::NEGATIVE_VOLUME.
// Apply contour simplification.
static std::vector<VolumeSlices> slice_volumes_inner(
    const PrintConfig                                        &print_config,
    const PrintObjectConfig                                  &print_object_config,
    const Transform3d                                        &object_trafo,
    ModelVolumePtrs                                           model_volumes,
    const std::vector<PrintObjectRegions::LayerRangeRegions> &layer_ranges,
    const std::vector<float>                                 &zs,
    const std::function<void()>                              &throw_on_cancel_callback)
{
    model_volumes_sort_by_id(model_volumes);

    std::vector<VolumeSlices> out;
    out.reserve(model_volumes.size());

    std::vector<t_layer_height_range> slicing_ranges;
    if (layer_ranges.size() > 1)
        slicing_ranges.reserve(layer_ranges.size());

    MeshSlicingParamsEx params_base;
    params_base.closing_radius = print_object_config.slice_closing_radius.value;
    params_base.extra_offset   = 0;
    params_base.trafo          = object_trafo;
    //BBS: 0.0025mm is safe enough to simplify the data to speed slicing up for high-resolution model.
    //Also has on influence on arc fitting which has default resolution 0.0125mm.
    params_base.resolution = print_config.resolution <= 0.001 ? 0.0f : 0.0025;
    switch (print_object_config.slicing_mode.value) {
    case SlicingMode::Regular:    params_base.mode = MeshSlicingParams::SlicingMode::Regular; break;
    case SlicingMode::EvenOdd:    params_base.mode = MeshSlicingParams::SlicingMode::EvenOdd; break;
    case SlicingMode::CloseHoles: params_base.mode = MeshSlicingParams::SlicingMode::Positive; break;
    }

    params_base.mode_below     = params_base.mode;

    // BBS
    const size_t num_extruders = print_config.filament_diameter.size();
    const bool   is_mm_painted = num_extruders > 1 && std::any_of(model_volumes.cbegin(), model_volumes.cend(), [](const ModelVolume *mv) { return mv->is_mm_painted(); });
    // BBS: don't do size compensation when slice volume.
    // Will handle contour and hole size compensation seperately later.
    //const auto   extra_offset  = is_mm_painted ? 0.f : std::max(0.f, float(print_object_config.xy_contour_compensation.value));
    const auto   extra_offset = 0.f;

    for (const ModelVolume *model_volume : model_volumes)
        if (model_volume_needs_slicing(*model_volume)) {
            MeshSlicingParamsEx params { params_base };
            if (! model_volume->is_negative_volume())
                params.extra_offset = extra_offset;
            if (layer_ranges.size() == 1) {
                if (const PrintObjectRegions::LayerRangeRegions &layer_range = layer_ranges.front(); layer_range.has_volume(model_volume->id())) {
                    if (model_volume->is_model_part() && print_config.spiral_mode) {
                        auto it = std::find_if(layer_range.volume_regions.begin(), layer_range.volume_regions.end(),
                            [model_volume](const auto &slice){ return model_volume == slice.model_volume; });
                        params.mode = MeshSlicingParams::SlicingMode::PositiveLargestContour;
                        // Slice the bottom layers with SlicingMode::Regular.
                        // This needs to be in sync with LayerRegion::make_perimeters() spiral_mode!
                        const PrintRegionConfig &region_config = it->region->config();
                        params.slicing_mode_normal_below_layer = size_t(region_config.bottom_shell_layers.value);
                        for (; params.slicing_mode_normal_below_layer < zs.size() && zs[params.slicing_mode_normal_below_layer] < region_config.bottom_shell_thickness - EPSILON;
                            ++ params.slicing_mode_normal_below_layer);
                    }
                    out.push_back({
                        model_volume->id(),
                        slice_volume(*model_volume, zs, params, throw_on_cancel_callback)
                    });
                }
            } else {
                assert(! print_config.spiral_mode);
                slicing_ranges.clear();
                for (const PrintObjectRegions::LayerRangeRegions &layer_range : layer_ranges)
                    if (layer_range.has_volume(model_volume->id()))
                        slicing_ranges.emplace_back(layer_range.layer_height_range);
                if (! slicing_ranges.empty())
                    out.push_back({
                        model_volume->id(),
                        slice_volume(*model_volume, zs, slicing_ranges, params, throw_on_cancel_callback)
                    });
            }
            if (! out.empty() && out.back().slices.empty())
                out.pop_back();
        }

    return out;
}

static inline VolumeSlices& volume_slices_find_by_id(std::vector<VolumeSlices> &volume_slices, const ObjectID id)
{
    auto it = lower_bound_by_predicate(volume_slices.begin(), volume_slices.end(), [id](const VolumeSlices &vs) { return vs.volume_id < id; });
    assert(it != volume_slices.end() && it->volume_id == id);
    return *it;
}

static inline bool overlap_in_xy(const PrintObjectRegions::BoundingBox &l, const PrintObjectRegions::BoundingBox &r)
{
    return ! (l.max().x() < r.min().x() || l.min().x() > r.max().x() ||
              l.max().y() < r.min().y() || l.min().y() > r.max().y());
}

static std::vector<PrintObjectRegions::LayerRangeRegions>::const_iterator layer_range_first(const std::vector<PrintObjectRegions::LayerRangeRegions> &layer_ranges, double z)
{
    auto  it = lower_bound_by_predicate(layer_ranges.begin(), layer_ranges.end(),
        [z](const PrintObjectRegions::LayerRangeRegions &lr) {
            return lr.layer_height_range.second < z && abs(lr.layer_height_range.second - z) > EPSILON;
        });
    assert(it != layer_ranges.end() && it->layer_height_range.first <= z && z <= it->layer_height_range.second);
    if (z == it->layer_height_range.second)
        if (auto it_next = it; ++ it_next != layer_ranges.end() && it_next->layer_height_range.first == z)
            it = it_next;
    assert(it != layer_ranges.end() && it->layer_height_range.first <= z && z <= it->layer_height_range.second);
    return it;
}

static std::vector<PrintObjectRegions::LayerRangeRegions>::const_iterator layer_range_next(
    const std::vector<PrintObjectRegions::LayerRangeRegions>            &layer_ranges,
    std::vector<PrintObjectRegions::LayerRangeRegions>::const_iterator   it,
    double                                                               z)
{
    for (; it->layer_height_range.second <= z + EPSILON; ++ it)
        assert(it != layer_ranges.end());
    assert(it != layer_ranges.end() && it->layer_height_range.first <= z && z < it->layer_height_range.second);
    return it;
}

static std::vector<std::vector<ExPolygons>> slices_to_regions(
    const PrintConfig                                        &print_config,
    const PrintObject                                        &print_object,
    ModelVolumePtrs                                           model_volumes,
    const PrintObjectRegions                                 &print_object_regions,
    const std::vector<float>                                 &zs,
    std::vector<VolumeSlices>                               &&volume_slices,
    // If clipping is disabled, then ExPolygons produced by different volumes will never be merged, thus they will be allowed to overlap.
    // It is up to the model designer to handle these overlaps.
    const bool                                                clip_multipart_objects,
    const std::function<void()>                              &throw_on_cancel_callback)
{
    model_volumes_sort_by_id(model_volumes);

    std::vector<std::vector<ExPolygons>> slices_by_region(print_object_regions.all_regions.size(), std::vector<ExPolygons>(zs.size(), ExPolygons()));

    // First shuffle slices into regions if there is no overlap with another region possible, collect zs of the complex cases.
    std::vector<std::pair<size_t, float>> zs_complex;
    {
        size_t z_idx = 0;
        for (const PrintObjectRegions::LayerRangeRegions &layer_range : print_object_regions.layer_ranges) {
            for (; z_idx < zs.size() && zs[z_idx] < layer_range.layer_height_range.first; ++ z_idx) ;
            if (layer_range.volume_regions.empty()) {
            } else if (layer_range.volume_regions.size() == 1) {
                const ModelVolume *model_volume = layer_range.volume_regions.front().model_volume;
                assert(model_volume != nullptr);
                if (model_volume->is_model_part()) {
                    VolumeSlices &slices_src = volume_slices_find_by_id(volume_slices, model_volume->id());
                    auto         &slices_dst = slices_by_region[layer_range.volume_regions.front().region->print_object_region_id()];
                    for (; z_idx < zs.size() && zs[z_idx] < layer_range.layer_height_range.second; ++ z_idx)
                        slices_dst[z_idx] = std::move(slices_src.slices[z_idx]);
                }
            } else {
                zs_complex.reserve(zs.size());
                for (; z_idx < zs.size() && zs[z_idx] < layer_range.layer_height_range.second; ++ z_idx) {
                    float z                          = zs[z_idx];
                    int   idx_first_printable_region = -1;
                    bool  complex                    = false;
                    for (int idx_region = 0; idx_region < int(layer_range.volume_regions.size()); ++ idx_region) {
                        const PrintObjectRegions::VolumeRegion &region = layer_range.volume_regions[idx_region];
                        if (region.bbox->min().z() <= z && region.bbox->max().z() >= z) {
                            if (idx_first_printable_region == -1 && region.model_volume->is_model_part())
                                idx_first_printable_region = idx_region;
                            else if (idx_first_printable_region != -1) {
                                // Test for overlap with some other region.
                                for (int idx_region2 = idx_first_printable_region; idx_region2 < idx_region; ++ idx_region2) {
                                    const PrintObjectRegions::VolumeRegion &region2 = layer_range.volume_regions[idx_region2];
                                    if (region2.bbox->min().z() <= z && region2.bbox->max().z() >= z && overlap_in_xy(*region.bbox, *region2.bbox)) {
                                        complex = true;
                                        break;
                                    }
                                }
                            }
                        }
                    }
                    if (complex)
                        zs_complex.push_back({ z_idx, z });
                    else if (idx_first_printable_region >= 0) {
                        const PrintObjectRegions::VolumeRegion &region = layer_range.volume_regions[idx_first_printable_region];
                        slices_by_region[region.region->print_object_region_id()][z_idx] = std::move(volume_slices_find_by_id(volume_slices, region.model_volume->id()).slices[z_idx]);
                    }
                }
            }
            throw_on_cancel_callback();
        }
    }

    // Second perform region clipping and assignment in parallel.
    if (! zs_complex.empty()) {
        std::vector<std::vector<VolumeSlices*>> layer_ranges_regions_to_slices(print_object_regions.layer_ranges.size(), std::vector<VolumeSlices*>());
        for (const PrintObjectRegions::LayerRangeRegions &layer_range : print_object_regions.layer_ranges) {
            std::vector<VolumeSlices*> &layer_range_regions_to_slices = layer_ranges_regions_to_slices[&layer_range - print_object_regions.layer_ranges.data()];
            layer_range_regions_to_slices.reserve(layer_range.volume_regions.size());
            for (const PrintObjectRegions::VolumeRegion &region : layer_range.volume_regions)
                layer_range_regions_to_slices.push_back(&volume_slices_find_by_id(volume_slices, region.model_volume->id()));
        }
        tbb::parallel_for(
            tbb::blocked_range<size_t>(0, zs_complex.size()),
            [&slices_by_region, &print_object_regions, &zs_complex, &layer_ranges_regions_to_slices, clip_multipart_objects, &throw_on_cancel_callback]
                (const tbb::blocked_range<size_t> &range) {
                float z              = zs_complex[range.begin()].second;
                auto  it_layer_range = layer_range_first(print_object_regions.layer_ranges, z);
                // Per volume_regions slices at this Z height.
                struct RegionSlice {
                    ExPolygons  expolygons;
                    // Identifier of this region in PrintObjectRegions::all_regions
                    int         region_id;
                    ObjectID    volume_id;
                    bool operator<(const RegionSlice &rhs) const {
                        bool this_empty = this->region_id < 0 || this->expolygons.empty();
                        bool rhs_empty  = rhs.region_id < 0 || rhs.expolygons.empty();
                        // Sort the empty items to the end of the list.
                        // Sort by region_id & volume_id lexicographically.
                        return ! this_empty && (rhs_empty || (this->region_id < rhs.region_id || (this->region_id == rhs.region_id && volume_id < volume_id)));
                    }
                };

                // BBS
                auto trim_overlap = [](ExPolygons& expolys_a, ExPolygons& expolys_b) {
                    ExPolygons trimming_a;
                    ExPolygons trimming_b;

                    for (ExPolygon& expoly_a : expolys_a) {
                        BoundingBox bbox_a = get_extents(expoly_a);
                        ExPolygons expolys_new;
                        for (ExPolygon& expoly_b : expolys_b) {
                            BoundingBox bbox_b = get_extents(expoly_b);
                            if (!bbox_a.overlap(bbox_b))
                                continue;

                            ExPolygons temp = intersection_ex(expoly_b, expoly_a, ApplySafetyOffset::Yes);
                            if (temp.empty())
                                continue;

                            if (expoly_a.contour.length() > expoly_b.contour.length())
                                trimming_a.insert(trimming_a.end(), temp.begin(), temp.end());
                            else
                                trimming_b.insert(trimming_b.end(), temp.begin(), temp.end());
                        }
                    }

                    expolys_a = diff_ex(expolys_a, trimming_a);
                    expolys_b = diff_ex(expolys_b, trimming_b);
                };

                std::vector<RegionSlice> temp_slices;
                for (size_t zs_complex_idx = range.begin(); zs_complex_idx < range.end(); ++ zs_complex_idx) {
                    auto [z_idx, z] = zs_complex[zs_complex_idx];
                    it_layer_range = layer_range_next(print_object_regions.layer_ranges, it_layer_range, z);
                    const PrintObjectRegions::LayerRangeRegions &layer_range = *it_layer_range;
                    {
                        std::vector<VolumeSlices*> &layer_range_regions_to_slices = layer_ranges_regions_to_slices[it_layer_range - print_object_regions.layer_ranges.begin()];
                        // Per volume_regions slices at thiz Z height.
                        temp_slices.clear();
                        temp_slices.reserve(layer_range.volume_regions.size());
                        for (VolumeSlices* &slices : layer_range_regions_to_slices) {
                            const PrintObjectRegions::VolumeRegion &volume_region = layer_range.volume_regions[&slices - layer_range_regions_to_slices.data()];
                            temp_slices.push_back({ std::move(slices->slices[z_idx]), volume_region.region ? volume_region.region->print_object_region_id() : -1, volume_region.model_volume->id() });
                        }
                    }
                    for (int idx_region = 0; idx_region < int(layer_range.volume_regions.size()); ++ idx_region)
                        if (! temp_slices[idx_region].expolygons.empty()) {
                            const PrintObjectRegions::VolumeRegion &region = layer_range.volume_regions[idx_region];
                            if (region.model_volume->is_modifier()) {
                                assert(region.parent > -1);
                                bool next_region_same_modifier = idx_region + 1 < int(temp_slices.size()) && layer_range.volume_regions[idx_region + 1].model_volume == region.model_volume;
                                RegionSlice &parent_slice = temp_slices[region.parent];
                                RegionSlice &this_slice   = temp_slices[idx_region];
                                ExPolygons   source       = std::move(this_slice.expolygons);
                                if (parent_slice.expolygons.empty()) {
                                    this_slice  .expolygons.clear();
                                } else {
                                    this_slice  .expolygons = intersection_ex(parent_slice.expolygons, source);
                                    parent_slice.expolygons = diff_ex        (parent_slice.expolygons, source);
                                }
                                if (next_region_same_modifier)
                                    // To be used in the following iteration.
                                    temp_slices[idx_region + 1].expolygons = std::move(source);
                            } else if ((region.model_volume->is_model_part() && clip_multipart_objects) || region.model_volume->is_negative_volume()) {
                                // Clip every non-zero region preceding it.
                                for (int idx_region2 = 0; idx_region2 < idx_region; ++ idx_region2)
                                    if (! temp_slices[idx_region2].expolygons.empty()) {
                                        // Skip trim_overlap for now, because it slow down the performace so much for some special cases
#if 1
                                        if (const PrintObjectRegions::VolumeRegion& region2 = layer_range.volume_regions[idx_region2];
                                            !region2.model_volume->is_negative_volume() && overlap_in_xy(*region.bbox, *region2.bbox))
                                            temp_slices[idx_region2].expolygons = diff_ex(temp_slices[idx_region2].expolygons, temp_slices[idx_region].expolygons);
#else
                                        const PrintObjectRegions::VolumeRegion& region2 = layer_range.volume_regions[idx_region2];
                                        if (!region2.model_volume->is_negative_volume() && overlap_in_xy(*region.bbox, *region2.bbox))
                                            //BBS: handle negative_volume seperately, always minus the negative volume and don't need to trim overlap
                                            if (!region.model_volume->is_negative_volume())
                                                trim_overlap(temp_slices[idx_region2].expolygons, temp_slices[idx_region].expolygons);
                                            else
                                                temp_slices[idx_region2].expolygons = diff_ex(temp_slices[idx_region2].expolygons, temp_slices[idx_region].expolygons);
#endif
                                    }
                            }
                        }
                    // Sort by region_id, push empty slices to the end.
                    std::sort(temp_slices.begin(), temp_slices.end());
                    // Remove the empty slices.
                    temp_slices.erase(std::find_if(temp_slices.begin(), temp_slices.end(), [](const auto &slice) { return slice.region_id == -1 || slice.expolygons.empty(); }), temp_slices.end());
                    // Merge slices and store them to the output.
                    for (int i = 0; i < int(temp_slices.size());) {
                        // Find a range of temp_slices with the same region_id.
                        int j = i;
                        bool merged = false;
                        ExPolygons &expolygons = temp_slices[i].expolygons;
                        for (++ j; j < int(temp_slices.size()) && temp_slices[i].region_id == temp_slices[j].region_id; ++ j)
                            if (ExPolygons &expolygons2 = temp_slices[j].expolygons; ! expolygons2.empty()) {
                                if (expolygons.empty()) {
                                    expolygons = std::move(expolygons2);
                                } else {
                                    append(expolygons, std::move(expolygons2));
                                    merged = true;
                                }
                            }
                        // Don't unite the regions if ! clip_multipart_objects. In that case it is user's responsibility
                        // to handle region overlaps. Indeed, one may intentionally let the regions overlap to produce crossing perimeters
                        // for example.
                        if (merged && clip_multipart_objects)
                            expolygons = closing_ex(expolygons, float(scale_(EPSILON)));
                        slices_by_region[temp_slices[i].region_id][z_idx] = std::move(expolygons);
                        i = j;
                    }
                    throw_on_cancel_callback();
                }
            });
    }

    return slices_by_region;
}

//BBS: justify whether a volume is connected to another one
bool doesVolumeIntersect(VolumeSlices& vs1, VolumeSlices& vs2)
{
    if (vs1.volume_id == vs2.volume_id) return true;
    // two volumes in the same object should have same number of layers, otherwise the slicing is incorrect.
    if (vs1.slices.size() != vs2.slices.size()) return false;

    auto& vs1s = vs1.slices;
    auto& vs2s = vs2.slices;
    bool is_intersect = false;

    tbb::parallel_for(tbb::blocked_range<int>(0, vs1s.size()),
        [&vs1s, &vs2s, &is_intersect](const tbb::blocked_range<int>& range) {
            for (auto i = range.begin(); i != range.end(); ++i) {
                if (vs1s[i].empty()) continue;

                if (overlaps(vs1s[i], vs2s[i])) {
                    is_intersect = true;
                    break;
                }
                if (i + 1 != vs2s.size() && overlaps(vs1s[i], vs2s[i + 1])) {
                    is_intersect = true;
                    break;
                }
                if (i - 1 >= 0 && overlaps(vs1s[i], vs2s[i - 1])) {
                    is_intersect = true;
                    break;
                }
            }
        });
    return is_intersect;
}

//BBS: grouping the volumes of an object according to their connection relationship
bool groupingVolumes(std::vector<VolumeSlices> objSliceByVolume, std::vector<groupedVolumeSlices>& groups, double resolution, int firstLayerReplacedBy)
{
    std::vector<int> groupIndex(objSliceByVolume.size(), -1);
    double offsetValue = 0.05 / SCALING_FACTOR;

    std::vector<std::vector<int>> osvIndex;
    for (int i = 0; i != objSliceByVolume.size(); ++i) {
        for (int j = 0; j != objSliceByVolume[i].slices.size(); ++j) {
            osvIndex.push_back({ i,j });
        }
    }

    tbb::parallel_for(tbb::blocked_range<int>(0, osvIndex.size()),
        [&osvIndex, &objSliceByVolume, &offsetValue, &resolution](const tbb::blocked_range<int>& range) {
            for (auto k = range.begin(); k != range.end(); ++k) {
                for (ExPolygon& poly_ex : objSliceByVolume[osvIndex[k][0]].slices[osvIndex[k][1]])
                    poly_ex.douglas_peucker(resolution);
            }
        });

    tbb::parallel_for(tbb::blocked_range<int>(0, osvIndex.size()),
        [&osvIndex, &objSliceByVolume,&offsetValue, &resolution](const tbb::blocked_range<int>& range) {
            for (auto k = range.begin(); k != range.end(); ++k) {
                objSliceByVolume[osvIndex[k][0]].slices[osvIndex[k][1]] = offset_ex(objSliceByVolume[osvIndex[k][0]].slices[osvIndex[k][1]], offsetValue);
            }
        });

    for (int i = 0; i != objSliceByVolume.size(); ++i) {
        if (groupIndex[i] < 0) {
            groupIndex[i] = i;
        }
        for (int j = i + 1; j != objSliceByVolume.size(); ++j) {
            if (doesVolumeIntersect(objSliceByVolume[i], objSliceByVolume[j])) {
                if (groupIndex[j] < 0) groupIndex[j] = groupIndex[i];
                if (groupIndex[j] != groupIndex[i]) {
                    int retain = std::min(groupIndex[i], groupIndex[j]);
                    int cover = std::max(groupIndex[i], groupIndex[j]);
                    for (int k = 0; k != objSliceByVolume.size(); ++k) {
                        if (groupIndex[k] == cover) groupIndex[k] = retain;
                    }
                }
            }

        }
    }

    std::vector<int> groupVector{};
    for (int gi : groupIndex) {
        bool exist = false;
        for (int gv : groupVector) {
            if (gv == gi) {
                exist = true;
                break;
            }
        }
        if (!exist) groupVector.push_back(gi);
    }

    // group volumes and their slices according to the grouping Vector
    groups.clear();

    for (int gv : groupVector) {
        groupedVolumeSlices gvs;
        gvs.groupId = gv;
        for (int i = 0; i != objSliceByVolume.size(); ++i) {
            if (groupIndex[i] == gv) {
                gvs.volume_ids.push_back(objSliceByVolume[i].volume_id);
                append(gvs.slices, objSliceByVolume[i].slices[firstLayerReplacedBy]);
            }
        }

        // the slices of a group should be unioned
        gvs.slices = offset_ex(union_ex(gvs.slices), -offsetValue);
        for (ExPolygon& poly_ex : gvs.slices)
            poly_ex.douglas_peucker(resolution);

        groups.push_back(gvs);
    }
    return true;
}

//BBS: filter the members of "objSliceByVolume" such that only "model_part" are included
std::vector<VolumeSlices> findPartVolumes(const std::vector<VolumeSlices>& objSliceByVolume, ModelVolumePtrs model_volumes) {
    std::vector<VolumeSlices> outPut;
    for (const auto& vs : objSliceByVolume) {
        for (const auto& mv : model_volumes) {
            if (vs.volume_id == mv->id() && mv->is_model_part()) outPut.push_back(vs);
        }
    }
    return outPut;
}

void applyNegtiveVolumes(ModelVolumePtrs model_volumes, const std::vector<VolumeSlices>& objSliceByVolume, std::vector<groupedVolumeSlices>& groups, double resolution) {
    ExPolygons negTotal;
    for (const auto& vs : objSliceByVolume) {
        for (const auto& mv : model_volumes) {
            if (vs.volume_id == mv->id() && mv->is_negative_volume()) {
                if (vs.slices.size() > 0) {
                    append(negTotal, vs.slices.front());
                }
            }
        }
    }

    for (auto& g : groups) {
        g.slices = diff_ex(g.slices, negTotal);
        for (ExPolygon& poly_ex : g.slices)
            poly_ex.douglas_peucker(resolution);
    }
}

void reGroupingLayerPolygons(std::vector<groupedVolumeSlices>& gvss, ExPolygons &eps, double resolution)
{
    std::vector<int> epsIndex;
    epsIndex.resize(eps.size(), -1);

    auto gvssc = gvss;
    auto epsc = eps;

    for (ExPolygon& poly_ex : epsc)
        poly_ex.douglas_peucker(resolution);

    for (int i = 0; i != gvssc.size(); ++i) {
        for (ExPolygon& poly_ex : gvssc[i].slices)
            poly_ex.douglas_peucker(resolution);
    }

    tbb::parallel_for(tbb::blocked_range<int>(0, epsc.size()),
        [&epsc, &gvssc, &epsIndex](const tbb::blocked_range<int>& range) {
            for (auto ie = range.begin(); ie != range.end(); ++ie) {
                if (epsc[ie].area() <= 0)
                    continue;

                double minArea = epsc[ie].area();
                for (int iv = 0; iv != gvssc.size(); iv++) {
                    auto clipedExPolys = diff_ex(epsc[ie], gvssc[iv].slices);
                    double area = 0;
                    for (const auto& ce : clipedExPolys) {
                        area += ce.area();
                    }
                    if (area < minArea) {
                        minArea = area;
                        epsIndex[ie] = iv;
                    }
                }
            }
        });

    for (int iv = 0; iv != gvss.size(); iv++)
        gvss[iv].slices.clear();

    for (int ie = 0; ie != eps.size(); ie++) {
        if (epsIndex[ie] >= 0)
            gvss[epsIndex[ie]].slices.push_back(eps[ie]);
    }
}

/*
std::string fix_slicing_errors(PrintObject* object, LayerPtrs &layers, const std::function<void()> &throw_if_canceled, int &firstLayerReplacedBy)
{
    std::string error_msg;//BBS

    if (layers.size() == 0) return error_msg;

    // Collect layers with slicing errors.
    // These layers will be fixed in parallel.
    std::vector<size_t> buggy_layers;
    buggy_layers.reserve(layers.size());
    // BBS: get largest external perimenter width of all layers
    auto get_ext_peri_width = [](Layer* layer) {return layer->m_regions.empty() ? 0 : layer->m_regions[0]->flow(frExternalPerimeter).scaled_width(); };
    auto it = std::max_element(layers.begin(), layers.end(), [get_ext_peri_width](auto& a, auto& b) {return get_ext_peri_width(a) < get_ext_peri_width(b); });
    coord_t thresh = get_ext_peri_width(*it) * 0.5;// half of external perimeter width  // 0.5 * scale_(this->config().line_width);
    for (size_t idx_layer = 0; idx_layer < layers.size(); ++idx_layer) {
        // BBS: detect empty layers (layers with very small regions) and mark them as problematic, then these layers will copy the nearest good layer
        auto layer = layers[idx_layer];
        ExPolygons lslices;
        for (size_t region_id = 0; region_id < layer->m_regions.size(); ++region_id) {
            LayerRegion* layerm = layer->m_regions[region_id];
            for (auto& surface : layerm->slices.surfaces) {
                auto expoly = offset_ex(surface.expolygon, -thresh);
                lslices.insert(lslices.begin(), expoly.begin(), expoly.end());
            }
        }
        if (lslices.empty()) {
            layer->slicing_errors = true;
        }

        if (layers[idx_layer]->slicing_errors) {
            buggy_layers.push_back(idx_layer);
        }
        else
            break; // only detect empty layers near bed
    }

    BOOST_LOG_TRIVIAL(debug) << "Slicing objects - fixing slicing errors in parallel - begin";
    std::atomic<bool> is_replaced = false;
    tbb::parallel_for(
        tbb::blocked_range<size_t>(0, buggy_layers.size()),
        [&layers, &throw_if_canceled, &buggy_layers, &is_replaced](const tbb::blocked_range<size_t>& range) {
            for (size_t buggy_layer_idx = range.begin(); buggy_layer_idx < range.end(); ++ buggy_layer_idx) {
                throw_if_canceled();
                size_t idx_layer = buggy_layers[buggy_layer_idx];
                // BBS: only replace empty layers lower than 1mm
                const coordf_t thresh_empty_layer_height = 1;
                Layer* layer = layers[idx_layer];
                if (layer->print_z>= thresh_empty_layer_height)
                    continue;
                assert(layer->slicing_errors);
                // Try to repair the layer surfaces by merging all contours and all holes from neighbor layers.
                // BOOST_LOG_TRIVIAL(trace) << "Attempting to repair layer" << idx_layer;
                for (size_t region_id = 0; region_id < layer->region_count(); ++ region_id) {
                    LayerRegion *layerm = layer->get_region(region_id);
                    // Find the first valid layer below / above the current layer.
                    const Surfaces *upper_surfaces = nullptr;
                    const Surfaces *lower_surfaces = nullptr;
                    //BBS: only repair empty layers lowers than 1mm
                    for (size_t j = idx_layer + 1; j < layers.size(); ++j) {
                        if (!layers[j]->slicing_errors) {
                            upper_surfaces = &layers[j]->regions()[region_id]->slices.surfaces;
                            break;
                        }
                        if (layers[j]->print_z >= thresh_empty_layer_height) break;
                    }
                    for (int j = int(idx_layer) - 1; j >= 0; --j) {
                        if (layers[j]->print_z >= thresh_empty_layer_height) continue;
                        if (!layers[j]->slicing_errors) {
                            lower_surfaces = &layers[j]->regions()[region_id]->slices.surfaces;
                            break;
                        }
                    }
                    // Collect outer contours and holes from the valid layers above & below.
                    ExPolygons expolys;
                    expolys.reserve(
                        ((upper_surfaces == nullptr) ? 0 : upper_surfaces->size()) +
                        ((lower_surfaces == nullptr) ? 0 : lower_surfaces->size()));
                    if (upper_surfaces)
                        for (const auto &surface : *upper_surfaces) {
                            expolys.emplace_back(surface.expolygon);
                        }
                    if (lower_surfaces)
                        for (const auto &surface : *lower_surfaces) {
                            expolys.emplace_back(surface.expolygon);
                        }
                    if (!expolys.empty()) {
                        //BBS
                        is_replaced = true;
                        layerm->slices.set(union_ex(expolys), stInternal);
                    }
                }
                // Update layer slices after repairing the single regions.
                layer->make_slices();
            }
        });
    throw_if_canceled();
    BOOST_LOG_TRIVIAL(debug) << "Slicing objects - fixing slicing errors in parallel - end";

    if(is_replaced)
        error_msg = L("Empty layers around bottom are replaced by nearest normal layers.");

    // remove empty layers from bottom
    while (! layers.empty() && (layers.front()->lslices.empty() || layers.front()->empty())) {
        delete layers.front();
        layers.erase(layers.begin());
        layers.front()->lower_layer = nullptr;
        for (size_t i = 0; i < layers.size(); ++ i)
            layers[i]->set_id(layers[i]->id() - 1);
    }

    //BBS
    if(error_msg.empty() && !buggy_layers.empty())
        error_msg = L("The model has too many empty layers.");

    // BBS: first layer slices are sorted by volume group, if the first layer is empty and replaced by the 2nd layer
// the later will be stored in "object->firstLayerObjGroupsMod()"
    if (!buggy_layers.empty() && buggy_layers.front() == 0 && layers.size() > 1)
        firstLayerReplacedBy = 1;

    return error_msg;
}
*/

void groupingVolumesForBrim(PrintObject* object, LayerPtrs& layers, int firstLayerReplacedBy)
{
    const auto           scaled_resolution = scaled<double>(object->print()->config().resolution.value);
    auto partsObjSliceByVolume = findPartVolumes(object->firstLayerObjSliceMod(), object->model_object()->volumes);
    groupingVolumes(partsObjSliceByVolume, object->firstLayerObjGroupsMod(), scaled_resolution, firstLayerReplacedBy);
    applyNegtiveVolumes(object->model_object()->volumes, object->firstLayerObjSliceMod(), object->firstLayerObjGroupsMod(), scaled_resolution);

    // BBS: the actual first layer slices stored in layers are re-sorted by volume group and will be used to generate brim
    reGroupingLayerPolygons(object->firstLayerObjGroupsMod(), layers.front()->lslices, scaled_resolution);
}

// Called by make_perimeters()
// 1) Decides Z positions of the layers,
// 2) Initializes layers and their regions
// 3) Slices the object meshes
// 4) Slices the modifier meshes and reclassifies the slices of the object meshes by the slices of the modifier meshes
// 5) Applies size compensation (offsets the slices in XY plane)
// 6) Replaces bad slices by the slices reconstructed from the upper/lower layer
// Resulting expolygons of layer regions are marked as Internal.
void PrintObject::slice()
{
    if (! this->set_started(posSlice))
        return;
    //BBS: add flag to reload scene for shell rendering
    m_print->set_status(5, L("Slicing mesh"), PrintBase::SlicingStatus::RELOAD_SCENE);
    std::vector<coordf_t> layer_height_profile;
    if (m_print != nullptr) {
        BOOST_LOG_TRIVIAL(warning) << "Slice layer heights: object=" << config().layer_height.value
                                   << " default_object=" << m_print->default_object_config().layer_height.value
                                   << " slicing=" << m_slicing_params.layer_height
                                   << " first_layer=" << m_slicing_params.first_object_layer_height;
    }
    // Orca: the Local-Z gradient prints its sublayer passes on the sliced layer grid, so a stale per-object
    // layer height must not override the print layer height. In multi nozzle diameter mode the grid layer
    // height is owned by the nozzle band merge plan (config().layer_height / layer_grid_subdivision), so it
    // must not be replaced by the authored layer height here.
    if (m_print != nullptr && m_print->mixed_filament_manager().enabled_count() > 0 &&
        !m_print->uses_multiple_nozzle_diameters()) {
        const MixedFilamentManager &mixed_mgr = m_print->mixed_filament_manager();
        if (mixed_mgr.local_z_gradient_enabled(m_print->config().dithering_local_z_mode.value)) {
            const double configured_layer_height = this->config().layer_height.value;
            if (configured_layer_height > EPSILON &&
                std::abs(m_slicing_params.layer_height - configured_layer_height) > EPSILON) {
                BOOST_LOG_TRIVIAL(warning) << "Local-Z uses the print layer height " << configured_layer_height
                                           << " instead of the stale object layer height " << m_slicing_params.layer_height;
                m_slicing_params.layer_height = configured_layer_height;
                m_config.layer_height.value   = configured_layer_height;
            }
        }
    }
    this->update_layer_height_profile(*this->model_object(), m_slicing_params, layer_height_profile, this);
    if (!layer_height_profile.empty()) {
        std::ostringstream profile_preview;
        for (size_t i = 1; i < layer_height_profile.size() && i < 9; i += 2)
            profile_preview << (i > 1 ? "," : "") << layer_height_profile[i];
        BOOST_LOG_TRIVIAL(warning) << "Layer height profile entries=" << layer_height_profile.size() / 2
                                   << " first_heights=" << profile_preview.str();
        // A uniform profile is just an old layer-height override. If the user
        // changed the nominal layer height, stale uniform profiles (for example
        // 0.08 left over from an earlier profile/process) must not override it.
        // The first layer may legitimately differ, so compare the object layers
        // after the first one.
        bool   uniform_after_first = true;
        double object_height       = layer_height_profile.size() >= 4 ? layer_height_profile[3] : layer_height_profile[1];
        for (size_t i = 5; i < layer_height_profile.size(); i += 2)
            if (std::abs(layer_height_profile[i] - object_height) > 1e-4) {
                uniform_after_first = false;
                break;
            }
        if (uniform_after_first && std::abs(object_height - m_slicing_params.layer_height) > 1e-4) {
            BOOST_LOG_TRIVIAL(warning) << "Ignoring stale uniform layer height profile " << object_height
                                       << "; using nominal layer height " << m_slicing_params.layer_height;
            layer_height_profile.clear();
        }
    }
    m_print->throw_if_canceled();
    m_typed_slices = false;
    this->clear_layers();
    this->clear_local_z_plan();
    m_layers = new_layers(this, generate_object_layers(m_slicing_params, layer_height_profile, m_config.precise_z_height.value));
    this->slice_volumes();
    m_print->throw_if_canceled();
    int firstLayerReplacedBy = 0;

#if 0
    // Fix the model.
    //FIXME is this the right place to do? It is done repeateadly at the UI and now here at the backend.
    std::string warning = fix_slicing_errors(this, m_layers, [this](){ m_print->throw_if_canceled(); }, firstLayerReplacedBy);
    m_print->throw_if_canceled();
    //BBS: send warning message to slicing callback
    // This warning is inaccurate, because the empty layers may have been replaced, or the model has supports.
    //if (!warning.empty()) {
    //    BOOST_LOG_TRIVIAL(info) << warning;
    //    this->active_step_add_warning(PrintStateBase::WarningLevel::CRITICAL, warning, PrintStateBase::SlicingReplaceInitEmptyLayers);
    //}
#endif

    // Detect and process holes that should be converted to polyholes
    this->_transform_hole_to_polyholes();

    // BBS: the actual first layer slices stored in layers are re-sorted by volume group and will be used to generate brim
    groupingVolumesForBrim(this, m_layers, firstLayerReplacedBy);

    // Update bounding boxes, back up raw slices of complex models.
    tbb::parallel_for(
        tbb::blocked_range<size_t>(0, m_layers.size()),
        [this](const tbb::blocked_range<size_t>& range) {
            for (size_t layer_idx = range.begin(); layer_idx < range.end(); ++ layer_idx) {
                m_print->throw_if_canceled();
                Layer &layer = *m_layers[layer_idx];
                layer.lslices_bboxes.clear();
                layer.lslices_bboxes.reserve(layer.lslices.size());
                for (const ExPolygon &expoly : layer.lslices)
                	layer.lslices_bboxes.emplace_back(get_extents(expoly));
                layer.backup_untyped_slices();
            }
        });
    if (m_layers.empty())
        throw Slic3r::SlicingError(L("No layers were detected. You might want to repair your STL file(s) or check their size or thickness and retry.\n"));

    // BBS
    this->set_done(posSlice);
}

namespace {

// Orca: Local-Z gradient planner.
//
// A nominal layer painted with a gradient mixed filament is split into two
// sub-Z passes. The pass order is always B then A, and the two pass heights
// are derived from the gradient ratio at this layer: the dominant component
// gets the thicker pass. Because the ratio changes with Z, one component's
// pass becomes progressively thicker while the other becomes thinner.
static bool local_z_gradient_row_eligible(const MixedFilament &mf, size_t num_physical)
{
    return mf.enabled && !mf.deleted && is_simple_gradient(mf) &&
           mf.component_a >= 1 && mf.component_a <= num_physical &&
           mf.component_b >= 1 && mf.component_b <= num_physical;
}

static ExPolygons local_z_plan_mask(const SubLayerPlan &plan)
{
    ExPolygons mask;
    for (const ExPolygons &m : plan.painted_masks_by_extruder)
        append(mask, m);
    for (const ExPolygons &m : plan.fixed_painted_masks_by_extruder)
        append(mask, m);
    if (mask.size() > 1)
        mask = union_ex(mask);
    return mask;
}

static int local_z_plan_extruder(const SubLayerPlan &plan)
{
    for (size_t i = 0; i < plan.painted_masks_by_extruder.size(); ++i)
        if (!plan.painted_masks_by_extruder[i].empty())
            return int(i);
    for (size_t i = 0; i < plan.fixed_painted_masks_by_extruder.size(); ++i)
        if (!plan.fixed_painted_masks_by_extruder[i].empty())
            return int(i);
    return -1;
}

// Schedule passes of one nominal layer. Two passes impose a Z dependency only
// when their painted masks overlap; otherwise they may be printed in the same
// tool session. Within a session the ready passes are printed bottom-to-top.
static void schedule_local_z_passes(std::vector<SubLayerPlan> &plans, size_t begin, size_t end,
                                    int &last_tool)
{
    const size_t n = end - begin;
    if (n <= 1)
        return;

    std::vector<ExPolygons> masks(n);
    std::vector<int>        tools(n, -1);
    for (size_t i = 0; i < n; ++i) {
        masks[i] = local_z_plan_mask(plans[begin + i]);
        tools[i] = local_z_plan_extruder(plans[begin + i]);
    }

    std::vector<std::vector<uint8_t>> edge(n, std::vector<uint8_t>(n, 0));
    auto add_edge = [&](size_t from, size_t to) {
        if (from != to)
            edge[from][to] = 1;
    };

    for (size_t i = 0; i < n; ++i) {
        for (size_t j = i + 1; j < n; ++j) {
            // Same gradient row: bottom pass must precede top pass.
            if (plans[begin + i].dependency_group == plans[begin + j].dependency_group) {
                if (plans[begin + i].dependency_order < plans[begin + j].dependency_order)
                    add_edge(i, j);
                else if (plans[begin + j].dependency_order < plans[begin + i].dependency_order)
                    add_edge(j, i);
                continue;
            }
            if (masks[i].empty() || masks[j].empty())
                continue;
            if (!get_extents(masks[i]).overlap(get_extents(masks[j])))
                continue;
            if (intersection_ex(masks[i], masks[j]).empty())
                continue;
            if (plans[begin + i].print_z < plans[begin + j].print_z)
                add_edge(i, j);
            else if (plans[begin + j].print_z < plans[begin + i].print_z)
                add_edge(j, i);
        }
    }

    std::vector<int> indegree(n, 0);
    for (size_t i = 0; i < n; ++i)
        for (size_t j = 0; j < n; ++j)
            indegree[j] += edge[i][j] != 0;

    std::vector<uint8_t> done(n, 0);
    std::vector<size_t>  order;
    order.reserve(n);
    int current_tool = last_tool;

    while (order.size() < n) {
        std::vector<size_t> ready;
        for (size_t i = 0; i < n; ++i)
            if (!done[i] && indegree[i] == 0)
                ready.push_back(i);
        if (ready.empty()) {
            for (size_t i = 0; i < n; ++i)
                if (!done[i])
                    ready.push_back(i);
            std::sort(ready.begin(), ready.end(), [&](size_t a, size_t b) {
                return plans[begin + a].print_z < plans[begin + b].print_z;
            });
            for (size_t idx : ready) {
                order.push_back(idx);
                done[idx] = 1;
            }
            break;
        }

        int tool = -1;
        if (current_tool >= 0)
            for (size_t idx : ready)
                if (tools[idx] == current_tool) {
                    tool = current_tool;
                    break;
                }
        if (tool < 0) {
            std::map<int, int> counts;
            for (size_t idx : ready)
                if (tools[idx] >= 0)
                    ++counts[tools[idx]];
            int best_count = -1;
            for (const auto &kv : counts)
                if (kv.second > best_count) {
                    best_count = kv.second;
                    tool = kv.first;
                }
            if (tool < 0)
                tool = tools[ready.front()];
        }

        std::vector<size_t> batch;
        for (size_t idx : ready)
            if (tools[idx] == tool)
                batch.push_back(idx);
        if (batch.empty())
            batch.push_back(ready.front());
        std::sort(batch.begin(), batch.end(), [&](size_t a, size_t b) {
            if (std::abs(plans[begin + a].print_z - plans[begin + b].print_z) > EPSILON)
                return plans[begin + a].print_z < plans[begin + b].print_z;
            return plans[begin + a].dependency_order < plans[begin + b].dependency_order;
        });

        for (size_t idx : batch) {
            if (done[idx])
                continue;
            order.push_back(idx);
            done[idx] = 1;
            for (size_t j = 0; j < n; ++j)
                if (edge[idx][j])
                    --indegree[j];
        }
        current_tool = tool;
    }

    if (order.size() != n)
        return;

    std::vector<SubLayerPlan> reordered;
    reordered.reserve(n);
    for (size_t i = 0; i < n; ++i) {
        SubLayerPlan plan = std::move(plans[begin + order[i]]);
        plan.pass_index = i;
        reordered.emplace_back(std::move(plan));
    }
    for (size_t i = 0; i < n; ++i)
        plans[begin + i] = std::move(reordered[i]);
    last_tool = current_tool;
}

struct LocalZPlanBuildResult
{
    std::map<std::pair<size_t, size_t>, unsigned int> degraded_dominant_overrides;
    // 1-based physical filament of the top-most (last-emitted) Local-Z pass on each covered
    // (layer_idx, row_idx); for silent intermediate layers in a multi-period cycle, carries
    // forward the last active Local-Z component so unsplit nominal infill avoids extra switches.
    std::map<std::pair<size_t, size_t>, unsigned int> last_pass_component_by_layer;
    std::set<std::pair<size_t, size_t>>               covered_by_local_z;
};

struct LocalZPrintUnit
{
    size_t bottom_idx { 0 };
    size_t top_idx { 0 };
    double z_lo { 0.0 };
    double z_hi { 0.0 };
    double height { 0.0 };
};

// Nozzle a Colour Mixing row is actually printed with, matching PrintObjectMultiDiameter.cpp's
// nozzle_of_filament(): a row is treated as printed through the finest nozzle among all of its
// physical components.
double mixed_row_band_nozzle(const PrintConfig &print_config,
                             const MixedFilamentManager &mixed_mgr,
                             unsigned int filament_id,
                             size_t num_physical)
{
    std::vector<int> components{ int(filament_id) };
    mixed_mgr.expand_virtual_extruder_ids(components, num_physical);
    double nozzle = 0.;
    for (int component : components) {
        if (component <= 0)
            continue;
        const double candidate = nozzle_diameter_for_filament(print_config, unsigned(component));
        if (candidate > EPSILON && (nozzle <= EPSILON || candidate < nozzle))
            nozzle = candidate;
    }
    return nozzle;
}

} // namespace

template<typename ThrowOnCancel>
static LocalZPlanBuildResult build_local_z_plan(PrintObject &print_object,
                                                const std::vector<std::vector<ExPolygons>> &segmentation,
                                                ThrowOnCancel throw_on_cancel)
{
    LocalZPlanBuildResult result;
    print_object.clear_local_z_plan();

    const Print *print = print_object.print();
    if (print == nullptr || print_object.layer_count() == 0 || segmentation.size() != print_object.layer_count())
        return result;

    const PrintConfig &print_cfg = print->config();
    const MixedFilamentManager &mixed_mgr = print->mixed_filament_manager();
    const size_t num_physical = print_cfg.filament_colour.size();
    if (num_physical == 0 || print_cfg.spiral_mode.value)
        return result;
    if (!mixed_mgr.local_z_gradient_enabled(print_cfg.dithering_local_z_mode.value))
        return result;
    // The Local-Z wipe-tower path is implemented for WipeTower2 in ByLayer
    // mode. Keep the conventional layer-height gradient for other tower
    // configurations so their toolchange sequence is not disturbed.
    if (print_cfg.enable_prime_tower.value &&
        (print->wipe_tower_type() != WipeTowerType::Type2 || print_cfg.print_sequence != PrintSequence::ByLayer))
        return result;

    const std::vector<MixedFilament> &mixed_rows = mixed_mgr.mixed_filaments();
    if (mixed_rows.empty())
        return result;

    const bool   continuous_step    = print_cfg.mixed_filament_local_z_continuous_step.value;
    const double flip_threshold_pct = std::clamp(double(print_cfg.mixed_filament_local_z_flip_threshold.value), 0.0, 50.0);
    const double safe_local_h       = double(print_cfg.mixed_filament_safe_local_layer_height.value);
    const double preferred_a     = std::max<double>(0.0, double(print_cfg.mixed_color_layer_height_a.value));
    const double preferred_b     = std::max<double>(0.0, double(print_cfg.mixed_color_layer_height_b.value));
    const bool   fixed_cadence   = (preferred_a > LocalZCycleSolver::kHeightEpsilon ||
                                    preferred_b > LocalZCycleSolver::kHeightEpsilon);
    const bool   multi_diameter  = print->uses_multiple_nozzle_diameters();
    const size_t layer_count     = print_object.layer_count();

    auto throw_invalid_local_z = [&print_object]() {
        throw Slic3r::SlicingError(
            _u8L("Unable to find a valid Local-Z layer height. Please check the safe local layer height, base layer height, or nozzle configuration."),
            print_object.id().id);
    };

    // Collect per-layer painted masks and the continuous layer run for each eligible gradient row.
    std::vector<std::vector<int>>        row_painted_layers(mixed_rows.size());
    std::vector<std::vector<ExPolygons>> row_layer_masks(mixed_rows.size(), std::vector<ExPolygons>(layer_count));
    std::vector<uint8_t>                 multi_row_layer_flags(layer_count, 0);

    for (size_t layer_idx = 0; layer_idx < layer_count; ++layer_idx) {
        throw_on_cancel();
        size_t active_rows = 0;
        for (size_t ch = 0; ch < segmentation[layer_idx].size(); ++ch) {
            if (segmentation[layer_idx][ch].empty())
                continue;
            const unsigned int state_id = unsigned(ch) + 1;
            if (state_id <= num_physical || !mixed_mgr.is_mixed(state_id, num_physical))
                continue;
            const int mixed_idx = mixed_mgr.mixed_index_from_filament_id(state_id, num_physical);
            if (mixed_idx < 0 || size_t(mixed_idx) >= mixed_rows.size())
                continue;
            const MixedFilament &mf = mixed_rows[size_t(mixed_idx)];
            if (!local_z_gradient_row_eligible(mf, num_physical))
                continue;
            ExPolygons &mask = row_layer_masks[size_t(mixed_idx)][layer_idx];
            const bool  first_for_row = mask.empty();
            append(mask, segmentation[layer_idx][ch]);
            if (first_for_row) {
                row_painted_layers[size_t(mixed_idx)].push_back(int(layer_idx));
                ++active_rows;
            }
        }
        if (active_rows > 1)
            multi_row_layer_flags[layer_idx] = 1;
    }

    for (size_t row_idx = 0; row_idx < mixed_rows.size(); ++row_idx) {
        std::vector<int> &layers = row_painted_layers[row_idx];
        std::sort(layers.begin(), layers.end());
        layers.erase(std::unique(layers.begin(), layers.end()), layers.end());
        layers = fill_continuous_layer_range(layers);
        for (size_t layer_idx = 0; layer_idx < layer_count; ++layer_idx) {
            if (row_layer_masks[row_idx][layer_idx].size() > 1)
                row_layer_masks[row_idx][layer_idx] = union_ex(row_layer_masks[row_idx][layer_idx]);
        }
    }

    std::vector<double> layer_heights(layer_count, 0.0);
    std::vector<double> layer_interval_z_lo(layer_count, 0.0);
    for (size_t layer_idx = 0; layer_idx < layer_count; ++layer_idx) {
        const Layer *layer = print_object.get_layer(int(layer_idx));
        layer_heights[layer_idx]       = layer->height;
        layer_interval_z_lo[layer_idx] = layer->print_z - layer->height;
    }

    std::vector<std::vector<SubLayerPlan>> layer_plans(layer_count);
    std::vector<ExPolygons>                layer_exclude_masks(layer_count);

    auto fmt_mm = [](double val) {
        std::ostringstream oss;
        oss << std::fixed << std::setprecision(3) << val;
        return oss.str();
    };
    auto fmt_pct = [](double ratio) {
        std::ostringstream oss;
        oss << std::fixed << std::setprecision(1) << (ratio * 100.0);
        return oss.str();
    };
    const std::string obj_name =
        print_object.model_object() ? print_object.model_object()->name : std::string("<unknown>");
    const double grid_lh = print_object.slicing_parameters().layer_height;

    size_t split_layer_count     = 0;
    size_t degraded_layer_count  = 0;
    size_t multi_period_cycles   = 0;
    double h_a_min = 1e9, h_a_max = -1e9;
    double h_b_min = 1e9, h_b_max = -1e9;
    double r_a_min = 1e9, r_a_max = -1e9;

    for (size_t row_idx = 0; row_idx < mixed_rows.size(); ++row_idx) {
        const std::vector<int> &painted_layers = row_painted_layers[row_idx];
        if (painted_layers.empty())
            continue;

        const MixedFilament &mf = mixed_rows[row_idx];
        const NozzleLayerHeightBounds bounds =
            nozzle_layer_height_bounds(print_cfg, mf.component_a, mf.component_b, multi_diameter);
        const double eff_h_min =
            LocalZCycleSolver::effective_min_layer_height(safe_local_h, bounds.min_height);
        if (safe_local_h < -LocalZCycleSolver::kHeightEpsilon ||
            eff_h_min > bounds.max_height + LocalZCycleSolver::kHeightEpsilon) {
            throw_invalid_local_z();
        }

        // Build printed units: raw layers in single-diameter mode, or AdaptiveLayerBands in multi-diameter mode
        // so every cycle period aligns strictly to this nozzle's merged band boundaries on the common grid.
        const unsigned int state_id = unsigned(num_physical + row_idx + 1);
        double row_nozzle = mixed_row_band_nozzle(print_cfg, mixed_mgr, state_id, num_physical);
        if (row_nozzle <= EPSILON)
            row_nozzle = double(nozzle_diameter_for_filament(print_cfg, mf.component_a));
        size_t row_band_size = 1;
        std::vector<LocalZPrintUnit> units;
        if (!multi_diameter) {
            units.reserve(layer_count);
            for (size_t l = 0; l < layer_count; ++l) {
                const Layer *l_ptr = print_object.get_layer(int(l));
                units.push_back({ l, l, l_ptr->print_z - l_ptr->height, l_ptr->print_z, l_ptr->height });
            }
        } else {
            double min_nozzle = layer_grid_nozzle_diameter(print->full_print_config());
            if (min_nozzle <= EPSILON)
                min_nozzle = row_nozzle;
            row_band_size = (row_nozzle > EPSILON && min_nozzle > EPSILON && grid_lh > EPSILON)
                ? adaptive_layer_band_size(row_nozzle, min_nozzle, grid_lh)
                : 1;
            std::vector<AdaptiveLayerBand> bands;
            if (row_band_size >= 2)
                bands = build_adaptive_layer_bands(layer_heights, row_band_size, adaptive_layer_height_range(row_nozzle));
            if (!bands.empty()) {
                units.reserve(bands.size());
                for (const AdaptiveLayerBand &b : bands) {
                    const Layer *bot_l = print_object.get_layer(int(b.bottom_idx));
                    const Layer *top_l = print_object.get_layer(int(b.top_idx));
                    const double z_lo  = bot_l->print_z - bot_l->height;
                    const double z_hi  = top_l->print_z;
                    units.push_back({ b.bottom_idx, b.top_idx, z_lo, z_hi, std::max(0.0, z_hi - z_lo) });
                }
            } else {
                row_band_size = 1;
                units.reserve(layer_count);
                for (size_t l = 0; l < layer_count; ++l) {
                    const Layer *l_ptr = print_object.get_layer(int(l));
                    units.push_back({ l, l, l_ptr->print_z - l_ptr->height, l_ptr->print_z, l_ptr->height });
                }
            }
        }

        std::vector<int> painted_units;
        for (size_t u_idx = 0; u_idx < units.size(); ++u_idx) {
            if (!row_layer_masks[row_idx][units[u_idx].top_idx].empty())
                painted_units.push_back(int(u_idx));
        }
        if (painted_units.empty())
            continue;

        const int first_unit = painted_units.front();
        const int last_unit  = painted_units.back();
        const int span_units = last_unit - first_unit + 1;
        if (span_units <= 0)
            continue;

        const int    nominal_steps = multi_diameter
            ? int(std::max<size_t>(1, row_band_size))
            : local_z_base_grid_subdivision(row_nozzle);
        const double base_step_h   = multi_diameter
            ? grid_lh
            : local_z_base_grid_step_height(row_nozzle, grid_lh);

        const double eff_h_max = bounds.max_height;
        {
            std::ostringstream cadence_oss;
            if (fixed_cadence) {
                cadence_oss << "fixed(a=" << fmt_mm(preferred_a) << "mm,b=" << fmt_mm(preferred_b) << "mm)";
            } else {
                cadence_oss << "auto_gradient(A:" << fmt_pct(mf.gradient_start) << "%->A:" << fmt_pct(mf.gradient_end)
                            << "%, B:" << fmt_pct(1.0 - double(mf.gradient_start)) << "%->B:"
                            << fmt_pct(1.0 - double(mf.gradient_end)) << "%)";
            }
            std::ostringstream step_oss;
            if (continuous_step) {
                step_oss << "continuous(B)";
            } else {
                step_oss << "base_grid(A,sub=" << nominal_steps << ",step=" << fmt_mm(base_step_h) << "mm)";
            }
            BOOST_LOG_TRIVIAL(info)
                << "[LocalZ-SliceResult] object=" << obj_name
                << " row=" << row_idx
                << " compA=F" << mf.component_a
                << " compB=F" << mf.component_b
                << " mode=" << (multi_diameter ? "multi_diameter" : "single_diameter")
                << " stepping=" << step_oss.str()
                << " nozzle=" << fmt_mm(row_nozzle) << "mm"
                << " band_size=" << row_band_size
                << " grid_lh=" << fmt_mm(grid_lh) << "mm"
                << " safe_h=" << fmt_mm(safe_local_h) << "mm"
                << " nozzle_h=[" << fmt_mm(bounds.min_height) << "," << fmt_mm(bounds.max_height) << "]mm"
                << " eff_h=[" << fmt_mm(eff_h_min) << "," << fmt_mm(eff_h_max) << "]mm"
                << " flip_thresh=" << fmt_pct(flip_threshold_pct * 0.01) << "%"
                << " cadence=" << cadence_oss.str()
                << " painted_units=" << painted_units.size() << "[" << first_unit << ".." << last_unit << "]"
                << " painted_layers=[" << painted_layers.front() << ".." << painted_layers.back() << "]";
        }

        const double z_grad_start = units[size_t(first_unit)].z_lo;
        const double z_grad_end   = units[size_t(last_unit)].z_hi;
        const double z_grad_span  = z_grad_end - z_grad_start;

        auto ratio_at_z = [&](double z, double unit_h_for_fixed) -> double {
            if (fixed_cadence) {
                double fixed_ratio_a = 0.5;
                if (resolve_fixed_cadence_ratio(preferred_a, preferred_b, unit_h_for_fixed, fixed_ratio_a) !=
                    LocalZCadenceKind::FixedCadenceValid)
                    throw_invalid_local_z();
                return fixed_ratio_a;
            }
            const double t = (z_grad_span > EPSILON) ? std::clamp((z - z_grad_start) / z_grad_span, 0.0, 1.0) : 0.5;
            return std::clamp(double(mf.gradient_start) + (double(mf.gradient_end) - double(mf.gradient_start)) * t, 0.0, 1.0);
        };

        // First-layer / first-band protection: keep bed-resting unit monolithic and never add it to base_exclude_masks or multi-period merging.
        if (!units.empty() && units[0].bottom_idx == 0) {
            bool unit0_has_mask = false;
            for (size_t l = units[0].bottom_idx; l <= units[0].top_idx && l < layer_count; ++l) {
                if (!row_layer_masks[row_idx][l].empty()) {
                    unit0_has_mask = true;
                    break;
                }
            }
            if (unit0_has_mask) {
                const double       r_a_0 = ratio_at_z(units[0].z_lo + 0.5 * units[0].height, units[0].height);
                const unsigned int dom_0 = (r_a_0 >= 0.5) ? mf.component_a : mf.component_b;
                for (size_t l = units[0].bottom_idx; l <= units[0].top_idx && l < layer_count; ++l)
                    result.degraded_dominant_overrides[{l, row_idx}] = dom_0;
                const double actual_h_a = (dom_0 == mf.component_a) ? units[0].height : 0.0;
                const double actual_h_b = units[0].height - actual_h_a;
                const double actual_r_a = (units[0].height > EPSILON && dom_0 == mf.component_a) ? 1.0 : 0.0;
                BOOST_LOG_TRIVIAL(info)
                    << "[LocalZ-SliceResult]   unit=0 layers=[" << units[0].bottom_idx << ".." << units[0].top_idx << "]"
                    << " z=[" << fmt_mm(units[0].z_lo) << "," << fmt_mm(units[0].z_hi) << "]"
                    << " unit_h=" << fmt_mm(units[0].height) << "mm"
                    << " | FIRST_LAYER_PROTECTED target_ratio=(A:" << fmt_pct(r_a_0) << "% / B:" << fmt_pct(1.0 - r_a_0) << "%)"
                    << " -> dominant=F" << dom_0
                    << " actual_h=(A:" << fmt_mm(actual_h_a) << "mm, B:" << fmt_mm(actual_h_b) << "mm)"
                    << " actual_ratio=(A:" << fmt_pct(actual_r_a) << "% / B:" << fmt_pct(1.0 - actual_r_a) << "%)";
            }
        }

        bool                 row_had_candidate_layers = false;
        bool                 row_had_any_valid_cycle  = false;
        unsigned int         last_component           = 0;
        size_t               row_pass_seq             = 0;
        size_t               row_solved_cycles        = 0;
        size_t               row_k1_cycles            = 0;
        size_t               row_multi_k_cycles       = 0;
        size_t               row_degraded_units       = 0;
        double               row_h_a_min = 1e9, row_h_a_max = -1e9;
        double               row_h_b_min = 1e9, row_h_b_max = -1e9;
        std::string               first_cycle_summary;
        std::vector<uint8_t>      unit_excluded(units.size(), 0);
        std::vector<unsigned int> row_unit_last_comp(units.size(), 0);

        const size_t start_u = (!units.empty() && units[0].bottom_idx == 0) ? 1 : 0;
        for (size_t span_u_begin = start_u; span_u_begin < units.size();) {
            throw_on_cancel();
            if (row_layer_masks[row_idx][units[span_u_begin].top_idx].empty()) {
                ++span_u_begin;
                continue;
            }
            row_had_candidate_layers = true;

            size_t span_u_end = span_u_begin;
            while (span_u_end + 1 < units.size() &&
                   !row_layer_masks[row_idx][units[span_u_end + 1].top_idx].empty() &&
                   units[span_u_end + 1].bottom_idx == units[span_u_end].top_idx + 1) {
                ++span_u_end;
            }

            const double z_span_lo = units[span_u_begin].z_lo;
            const double z_span_hi = units[span_u_end].z_hi;

            auto unit_for_z = [&](double z) -> size_t {
                for (size_t u = span_u_begin; u <= span_u_end; ++u) {
                    if (z < units[u].z_hi - 1e-4)
                        return u;
                }
                return span_u_end;
            };

            auto emit_passes_for_span = [&](const std::vector<LocalZCyclePass> &cycle_passes,
                                            double                              period_z_lo,
                                            double                              period_z_hi,
                                            float                               intended_ratio_a,
                                            std::set<size_t>                   &owners_with_passes,
                                            std::vector<size_t>                &silent_owners,
                                            double                             &actual_h_a,
                                            double                             &actual_h_b,
                                            std::ostringstream                 &passes_oss) {
                for (size_t p_idx = 0; p_idx < cycle_passes.size(); ++p_idx) {
                    const LocalZCyclePass &cp = cycle_passes[p_idx];
                    if (cp.height <= EPSILON)
                        continue;

                    size_t owner_u = span_u_end;
                    for (size_t u = span_u_begin; u <= span_u_end; ++u) {
                        if (cp.z_hi <= units[u].z_hi + 1e-4) {
                            owner_u = u;
                            break;
                        }
                    }

                    const size_t       owner_layer_idx = units[owner_u].top_idx;
                    const Layer       &owner_layer     = *print_object.get_layer(int(owner_layer_idx));
                    const unsigned int comp_id         = cp.is_component_a ? mf.component_a : mf.component_b;

                    if (cp.is_component_a)
                        actual_h_a += cp.height;
                    else
                        actual_h_b += cp.height;
                    row_unit_last_comp[owner_u] = comp_id;
                    owners_with_passes.insert(owner_layer_idx);
                    if (!passes_oss.str().empty())
                        passes_oss << ", ";
                    passes_oss << "#" << p_idx << ":" << (cp.is_component_a ? "A" : "B")
                               << "(F" << comp_id << ") z=[" << fmt_mm(cp.z_lo) << "," << fmt_mm(cp.z_hi) << "]"
                               << " h=" << fmt_mm(cp.height) << "mm @L" << owner_layer_idx;

                    SubLayerPlan plan;
                    plan.layer_id         = owner_layer.id();
                    plan.pass_index       = row_pass_seq;
                    plan.split_interval   = true;
                    plan.z_lo             = cp.z_lo;
                    plan.z_hi             = cp.z_hi;
                    plan.print_z          = cp.z_hi;
                    plan.flow_height      = cp.height;
                    plan.gradient_ratio_a = intended_ratio_a;
                    plan.dependency_group = row_idx;
                    plan.dependency_order = row_pass_seq++;
                    plan.painted_masks_by_extruder.assign(num_physical, ExPolygons());
                    plan.painted_masks_by_extruder[size_t(comp_id - 1)] = row_layer_masks[row_idx][owner_layer_idx];
                    layer_plans[owner_layer_idx].emplace_back(std::move(plan));
                }

                for (size_t u = span_u_begin; u <= span_u_end; ++u) {
                    if (units[u].z_hi > period_z_lo + 1e-4 && units[u].z_lo < period_z_hi - 1e-4) {
                        if (!unit_excluded[u]) {
                            unit_excluded[u] = 1;
                            append(layer_exclude_masks[units[u].top_idx], row_layer_masks[row_idx][units[u].top_idx]);
                            layer_interval_z_lo[units[u].top_idx] =
                                std::min(layer_interval_z_lo[units[u].top_idx], units[u].z_lo);
                            for (size_t l = units[u].bottom_idx; l <= units[u].top_idx && l < layer_count; ++l)
                                result.covered_by_local_z.insert({l, row_idx});
                        }
                        if (owners_with_passes.count(units[u].top_idx) == 0)
                            silent_owners.push_back(units[u].top_idx);
                    }
                }
            };

            auto emit_dominant_cap = [&](double cap_z_lo, double cap_z_hi, unsigned int dom_comp, double target_r_a) {
                const double cap_h = cap_z_hi - cap_z_lo;
                if (cap_h <= EPSILON)
                    return;
                const int n_passes = std::max(1, int(std::ceil((cap_h - 1e-6) / std::max(1e-4, bounds.max_height))));
                const double pass_h = cap_h / double(n_passes);
                std::vector<LocalZCyclePass> cap_passes;
                cap_passes.reserve(size_t(n_passes));
                double z_c = cap_z_lo;
                for (int i = 0; i < n_passes; ++i) {
                    const double z_hi_i = (i + 1 == n_passes) ? cap_z_hi : std::min(cap_z_hi, z_c + pass_h);
                    cap_passes.push_back(LocalZCyclePass{ dom_comp == mf.component_a, z_c, z_hi_i, std::max(0.0, z_hi_i - z_c) });
                    z_c = z_hi_i;
                }
                std::set<size_t>    owners_with_passes;
                std::vector<size_t> silent_owners;
                double              actual_h_a = 0.0;
                double              actual_h_b = 0.0;
                std::ostringstream  passes_oss;
                const float intended_ratio_a = float(std::clamp(target_r_a, 0.01, 0.99));
                emit_passes_for_span(cap_passes, cap_z_lo, cap_z_hi, intended_ratio_a,
                                     owners_with_passes, silent_owners, actual_h_a, actual_h_b, passes_oss);
                last_component = dom_comp;
                const double actual_r_a = (cap_h > EPSILON) ? (actual_h_a / cap_h) : 0.0;
                BOOST_LOG_TRIVIAL(info)
                    << "[LocalZ-SliceResult]   unit=[" << unit_for_z(cap_z_lo) << ".." << unit_for_z(cap_z_hi - 1e-4) << "]"
                    << " z=[" << fmt_mm(cap_z_lo) << "," << fmt_mm(cap_z_hi) << "]"
                    << " cap_h=" << fmt_mm(cap_h) << "mm"
                    << " | DEGRADED_CAP target_ratio=(A:" << fmt_pct(target_r_a) << "% / B:" << fmt_pct(1.0 - target_r_a) << "%)"
                    << " -> dominant=F" << dom_comp
                    << " actual_h=(A:" << fmt_mm(actual_h_a) << "mm, B:" << fmt_mm(actual_h_b) << "mm)"
                    << " actual_ratio=(A:" << fmt_pct(actual_r_a) << "% / B:" << fmt_pct(1.0 - actual_r_a) << "%)"
                    << " passes=[" << passes_oss.str() << "]";
            };

            auto log_solved_cycle = [&](const LocalZCycleSolution &sol,
                                        size_t                     first_u,
                                        size_t                     last_u,
                                        double                     period_z_lo,
                                        double                     period_z_hi,
                                        double                     start_ratio_a,
                                        double                     actual_h_a,
                                        double                     actual_h_b,
                                        const std::ostringstream  &passes_oss,
                                        const std::vector<size_t> &silent_owners) {
                const double period_h       = period_z_hi - period_z_lo;
                const double actual_ratio_a = (period_h > EPSILON) ? (actual_h_a / period_h) : 0.0;
                const double actual_ratio_b = 1.0 - actual_ratio_a;
                const bool   is_grad_start  = (row_solved_cycles == 1);

                std::ostringstream cycle_oss;
                cycle_oss << "unit=[" << first_u << ".." << last_u << "]"
                          << " k=" << sol.period_layers
                          << (sol.used_single_layer_fast_path ? "(fast_1L)" : (continuous_step ? "(cont)" : "(stepped)"))
                          << " layers=[" << units[first_u].bottom_idx << ".." << units[last_u].top_idx << "]"
                          << " z=[" << fmt_mm(period_z_lo) << "," << fmt_mm(period_z_hi) << "]"
                          << " period_h=" << fmt_mm(period_h) << "mm"
                          << " | start_ratio=(A:" << fmt_pct(start_ratio_a) << "% / B:" << fmt_pct(1.0 - start_ratio_a) << "%)"
                          << " target_ratio=(A:" << fmt_pct(sol.resolved_ratio_a) << "% / B:" << fmt_pct(1.0 - sol.resolved_ratio_a) << "%)"
                          << " | actual_ratio=(A:" << fmt_pct(actual_ratio_a) << "% / B:" << fmt_pct(actual_ratio_b) << "%)"
                          << " actual_h=(A:" << fmt_mm(actual_h_a) << "mm [" << sol.passes_a << "x" << fmt_mm(sol.pass_height_a) << "mm],"
                          << " B:" << fmt_mm(actual_h_b) << "mm [" << sol.passes_b << "x" << fmt_mm(sol.pass_height_b) << "mm])"
                          << " passes=[" << passes_oss.str() << "]";
                if (!silent_owners.empty()) {
                    cycle_oss << " silent_layers=[";
                    for (size_t s_i = 0; s_i < silent_owners.size(); ++s_i) {
                        if (s_i > 0)
                            cycle_oss << ",";
                        cycle_oss << silent_owners[s_i];
                    }
                    cycle_oss << "]";
                }
                if (is_grad_start)
                    first_cycle_summary = cycle_oss.str();

                BOOST_LOG_TRIVIAL(info)
                    << "[LocalZ-SliceResult]   " << (is_grad_start ? "GRADIENT_START " : "") << cycle_oss.str();
            };

            if (!continuous_step) {
                // Mode A: step upward in multi-diameter base-grid increments (nominal_steps per nominal layer).
                struct FineStep {
                    double z_lo { 0.0 };
                    double z_hi { 0.0 };
                    double height { 0.0 };
                    double ratio_a { 0.5 };
                };
                std::vector<FineStep> fine_steps;
                for (size_t u = span_u_begin; u <= span_u_end; ++u) {
                    if (multi_diameter) {
                        for (size_t l = units[u].bottom_idx; l <= units[u].top_idx && l < layer_count; ++l) {
                            const Layer *l_ptr = print_object.get_layer(int(l));
                            const double s_lo  = l_ptr->print_z - l_ptr->height;
                            const double s_hi  = l_ptr->print_z;
                            const double s_h   = std::max(0.0, s_hi - s_lo);
                            fine_steps.push_back({ s_lo, s_hi, s_h, ratio_at_z(s_lo + 0.5 * s_h, units[u].height) });
                        }
                    } else {
                        const int    sub = std::max(1, nominal_steps);
                        const double sh  = units[u].height / double(sub);
                        for (int s = 0; s < sub; ++s) {
                            const double s_lo = units[u].z_lo + double(s) * sh;
                            const double s_hi = (s + 1 == sub) ? units[u].z_hi : (units[u].z_lo + double(s + 1) * sh);
                            const double s_h  = std::max(0.0, s_hi - s_lo);
                            fine_steps.push_back({ s_lo, s_hi, s_h, ratio_at_z(s_lo + 0.5 * s_h, units[u].height) });
                        }
                    }
                }

                const size_t max_steps = size_t(LocalZCycleSolver::kDefaultMaxPeriodLayers) * size_t(std::max(1, nominal_steps));
                for (size_t step_idx = 0; step_idx < fine_steps.size();) {
                    throw_on_cancel();
                    const size_t cur_u = unit_for_z(fine_steps[step_idx].z_lo);

                    std::vector<double> avail_sh;
                    std::vector<double> avail_sr;
                    const size_t count = std::min(max_steps, fine_steps.size() - step_idx);
                    avail_sh.reserve(count);
                    avail_sr.reserve(count);
                    for (size_t i = 0; i < count; ++i) {
                        avail_sh.push_back(fine_steps[step_idx + i].height);
                        avail_sr.push_back(fine_steps[step_idx + i].ratio_a);
                    }

                    LocalZCycleInput input;
                    input.base_layer_height       = units[cur_u].height;
                    input.ratio_a                 = avail_sr.front();
                    input.nozzle_min_layer_height = bounds.min_height;
                    input.nozzle_max_layer_height = bounds.max_height;
                    input.safe_local_layer_height = safe_local_h;
                    input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

                    const LocalZCycleSolution sol = LocalZCycleSolver::solve_stepped(input, avail_sh, avail_sr, nominal_steps);
                    if (sol.status == LocalZCycleStatus::ConfigInvalid)
                        throw_invalid_local_z();

                    if (sol.status == LocalZCycleStatus::Solved) {
                        row_had_any_valid_cycle = true;
                        ++row_solved_cycles;
                        if (sol.used_single_layer_fast_path) {
                            ++row_k1_cycles;
                        } else {
                            ++multi_period_cycles;
                            ++row_multi_k_cycles;
                        }

                        const size_t k_steps     = size_t(sol.period_layers);
                        const double period_z_lo = fine_steps[step_idx].z_lo;
                        const double period_z_hi = fine_steps[step_idx + k_steps - 1].z_hi;

                        const bool default_start_with_a = (!sol.used_single_layer_fast_path && last_component != 0)
                            ? (last_component == mf.component_a)
                            : false;
                        const bool start_with_a = LocalZCycleSolver::resolve_cycle_start_with_a(
                            sol, default_start_with_a, flip_threshold_pct);
                        const std::vector<LocalZCyclePass> cycle_passes =
                            LocalZCycleSolver::build_cycle_passes(sol, period_z_lo, period_z_hi, start_with_a);

                        h_a_min = std::min(h_a_min, sol.pass_height_a);
                        h_a_max = std::max(h_a_max, sol.pass_height_a);
                        h_b_min = std::min(h_b_min, sol.pass_height_b);
                        h_b_max = std::max(h_b_max, sol.pass_height_b);
                        row_h_a_min = std::min(row_h_a_min, sol.pass_height_a);
                        row_h_a_max = std::max(row_h_a_max, sol.pass_height_a);
                        row_h_b_min = std::min(row_h_b_min, sol.pass_height_b);
                        row_h_b_max = std::max(row_h_b_max, sol.pass_height_b);
                        r_a_min = std::min(r_a_min, sol.resolved_ratio_a);
                        r_a_max = std::max(r_a_max, sol.resolved_ratio_a);

                        std::ostringstream  passes_oss;
                        std::set<size_t>    owners_with_passes;
                        std::vector<size_t> silent_owners;
                        double              actual_h_a = 0.0;
                        double              actual_h_b = 0.0;
                        const float intended_ratio_a = float(std::clamp(sol.resolved_ratio_a, 0.01, 0.99));
                        emit_passes_for_span(cycle_passes, period_z_lo, period_z_hi, intended_ratio_a,
                                             owners_with_passes, silent_owners, actual_h_a, actual_h_b, passes_oss);

                        if (!cycle_passes.empty())
                            last_component = cycle_passes.back().is_component_a ? mf.component_a : mf.component_b;

                        log_solved_cycle(sol, cur_u, unit_for_z(period_z_hi - 1e-4), period_z_lo, period_z_hi,
                                         avail_sr.front(), actual_h_a, actual_h_b, passes_oss, silent_owners);

                        step_idx += k_steps;
                        continue;
                    }

                    if (fixed_cadence) {
                        const double              step_h = units[cur_u].height / double(std::max(1, nominal_steps));
                        const std::vector<double> full_sh(max_steps, step_h);
                        const std::vector<double> full_sr(max_steps, input.ratio_a);
                        if (LocalZCycleSolver::solve_stepped(input, full_sh, full_sr, nominal_steps).status != LocalZCycleStatus::Solved)
                            throw_invalid_local_z();
                    }

                    size_t step_end_of_cur_u = step_idx + 1;
                    while (step_end_of_cur_u < fine_steps.size() &&
                           fine_steps[step_end_of_cur_u].z_lo < units[cur_u].z_hi - 1e-4) {
                        ++step_end_of_cur_u;
                    }

                    const double       r_a_cur = avail_sr.front();
                    const unsigned int dom_cur = (r_a_cur >= 0.5) ? mf.component_a : mf.component_b;
                    if (std::abs(fine_steps[step_idx].z_lo - units[cur_u].z_lo) <= 1e-4 && !unit_excluded[cur_u]) {
                        for (size_t l = units[cur_u].bottom_idx; l <= units[cur_u].top_idx && l < layer_count; ++l)
                            result.degraded_dominant_overrides[{l, row_idx}] = dom_cur;
                        const double actual_h_a = (dom_cur == mf.component_a) ? units[cur_u].height : 0.0;
                        const double actual_h_b = units[cur_u].height - actual_h_a;
                        const double actual_r_a = (units[cur_u].height > EPSILON && dom_cur == mf.component_a) ? 1.0 : 0.0;
                        BOOST_LOG_TRIVIAL(info)
                            << "[LocalZ-SliceResult]   unit=" << cur_u
                            << " layers=[" << units[cur_u].bottom_idx << ".." << units[cur_u].top_idx << "]"
                            << " z=[" << fmt_mm(units[cur_u].z_lo) << "," << fmt_mm(units[cur_u].z_hi) << "]"
                            << " unit_h=" << fmt_mm(units[cur_u].height) << "mm"
                            << " | DEGRADED target_ratio=(A:" << fmt_pct(r_a_cur) << "% / B:" << fmt_pct(1.0 - r_a_cur) << "%)"
                            << " -> dominant=F" << dom_cur
                            << " actual_h=(A:" << fmt_mm(actual_h_a) << "mm, B:" << fmt_mm(actual_h_b) << "mm)"
                            << " actual_ratio=(A:" << fmt_pct(actual_r_a) << "% / B:" << fmt_pct(1.0 - actual_r_a) << "%)";
                    } else {
                        emit_dominant_cap(fine_steps[step_idx].z_lo, units[cur_u].z_hi, dom_cur, r_a_cur);
                    }
                    ++row_degraded_units;
                    ++degraded_layer_count;
                    step_idx = step_end_of_cur_u;
                }
            } else {
                // Mode B: continuous minimum valid cycle height flush against effective h_min.
                for (double z_cursor = z_span_lo; z_cursor < z_span_hi - 1e-4;) {
                    throw_on_cancel();
                    const size_t cur_u     = unit_for_z(z_cursor);
                    const double h_nominal = units[cur_u].height;
                    const double h_max_per = double(LocalZCycleSolver::kDefaultMaxPeriodLayers) * h_nominal;
                    const double avail_h   = z_span_hi - z_cursor;
                    const double r_start   = ratio_at_z(z_cursor + 0.5 * std::min(h_nominal, avail_h), h_nominal);

                    LocalZCycleInput input;
                    input.base_layer_height       = h_nominal;
                    input.ratio_a                 = r_start;
                    input.nozzle_min_layer_height = bounds.min_height;
                    input.nozzle_max_layer_height = bounds.max_height;
                    input.safe_local_layer_height = safe_local_h;
                    input.max_period_layers       = LocalZCycleSolver::kDefaultMaxPeriodLayers;

                    LocalZCycleSolution sol = LocalZCycleSolver::solve_continuous(input, h_max_per, avail_h);
                    if (sol.status == LocalZCycleStatus::ConfigInvalid)
                        throw_invalid_local_z();

                    if (sol.status == LocalZCycleStatus::Solved && !fixed_cadence && !sol.used_single_layer_fast_path) {
                        LocalZCycleInput refined = input;
                        refined.ratio_a = ratio_at_z(z_cursor + 0.5 * sol.period_height, h_nominal);
                        const LocalZCycleSolution refined_sol = LocalZCycleSolver::solve_continuous(refined, h_max_per, avail_h);
                        if (refined_sol.status == LocalZCycleStatus::Solved)
                            sol = refined_sol;
                    }

                    if (sol.status == LocalZCycleStatus::Solved) {
                        const double rem = z_span_hi - (z_cursor + sol.period_height);
                        if (rem > 1e-4 && rem < std::max(eff_h_min, 0.05)) {
                            LocalZCycleInput stretch_in = input;
                            if (!fixed_cadence)
                                stretch_in.ratio_a = ratio_at_z(0.5 * (z_cursor + z_span_hi), h_nominal);
                            const LocalZCycleSolution stretch_sol =
                                LocalZCycleSolver::solve_continuous_exact_height(stretch_in, avail_h);
                            if (stretch_sol.status == LocalZCycleStatus::Solved)
                                sol = stretch_sol;
                        }

                        row_had_any_valid_cycle = true;
                        ++row_solved_cycles;
                        if (sol.used_single_layer_fast_path) {
                            ++row_k1_cycles;
                        } else {
                            ++multi_period_cycles;
                            ++row_multi_k_cycles;
                        }

                        const double period_z_lo = z_cursor;
                        const double period_z_hi = (std::abs((z_cursor + sol.period_height) - z_span_hi) <= 1e-4)
                            ? z_span_hi
                            : std::min(z_span_hi, z_cursor + sol.period_height);

                        const bool default_start_with_a = (!sol.used_single_layer_fast_path && last_component != 0)
                            ? (last_component == mf.component_a)
                            : false;
                        const bool start_with_a = LocalZCycleSolver::resolve_cycle_start_with_a(
                            sol, default_start_with_a, flip_threshold_pct);
                        const std::vector<LocalZCyclePass> cycle_passes =
                            LocalZCycleSolver::build_cycle_passes(sol, period_z_lo, period_z_hi, start_with_a);

                        h_a_min = std::min(h_a_min, sol.pass_height_a);
                        h_a_max = std::max(h_a_max, sol.pass_height_a);
                        h_b_min = std::min(h_b_min, sol.pass_height_b);
                        h_b_max = std::max(h_b_max, sol.pass_height_b);
                        row_h_a_min = std::min(row_h_a_min, sol.pass_height_a);
                        row_h_a_max = std::max(row_h_a_max, sol.pass_height_a);
                        row_h_b_min = std::min(row_h_b_min, sol.pass_height_b);
                        row_h_b_max = std::max(row_h_b_max, sol.pass_height_b);
                        r_a_min = std::min(r_a_min, sol.resolved_ratio_a);
                        r_a_max = std::max(r_a_max, sol.resolved_ratio_a);

                        std::ostringstream  passes_oss;
                        std::set<size_t>    owners_with_passes;
                        std::vector<size_t> silent_owners;
                        double              actual_h_a = 0.0;
                        double              actual_h_b = 0.0;
                        const float intended_ratio_a = float(std::clamp(sol.resolved_ratio_a, 0.01, 0.99));
                        emit_passes_for_span(cycle_passes, period_z_lo, period_z_hi, intended_ratio_a,
                                             owners_with_passes, silent_owners, actual_h_a, actual_h_b, passes_oss);

                        if (!cycle_passes.empty())
                            last_component = cycle_passes.back().is_component_a ? mf.component_a : mf.component_b;

                        log_solved_cycle(sol, cur_u, unit_for_z(period_z_hi - 1e-4), period_z_lo, period_z_hi,
                                         r_start, actual_h_a, actual_h_b, passes_oss, silent_owners);

                        z_cursor = period_z_hi;
                        continue;
                    }

                    if (fixed_cadence) {
                        if (LocalZCycleSolver::solve_continuous(input, h_max_per, h_max_per).status != LocalZCycleStatus::Solved)
                            throw_invalid_local_z();
                    }

                    const unsigned int dom_cur = (r_start >= 0.5) ? mf.component_a : mf.component_b;
                    if (std::abs(z_cursor - units[cur_u].z_lo) <= 1e-4 && !unit_excluded[cur_u]) {
                        for (size_t l = units[cur_u].bottom_idx; l <= units[cur_u].top_idx && l < layer_count; ++l)
                            result.degraded_dominant_overrides[{l, row_idx}] = dom_cur;
                        const double actual_h_a = (dom_cur == mf.component_a) ? units[cur_u].height : 0.0;
                        const double actual_h_b = units[cur_u].height - actual_h_a;
                        const double actual_r_a = (units[cur_u].height > EPSILON && dom_cur == mf.component_a) ? 1.0 : 0.0;
                        BOOST_LOG_TRIVIAL(info)
                            << "[LocalZ-SliceResult]   unit=" << cur_u
                            << " layers=[" << units[cur_u].bottom_idx << ".." << units[cur_u].top_idx << "]"
                            << " z=[" << fmt_mm(units[cur_u].z_lo) << "," << fmt_mm(units[cur_u].z_hi) << "]"
                            << " unit_h=" << fmt_mm(units[cur_u].height) << "mm"
                            << " | DEGRADED target_ratio=(A:" << fmt_pct(r_start) << "% / B:" << fmt_pct(1.0 - r_start) << "%)"
                            << " -> dominant=F" << dom_cur
                            << " actual_h=(A:" << fmt_mm(actual_h_a) << "mm, B:" << fmt_mm(actual_h_b) << "mm)"
                            << " actual_ratio=(A:" << fmt_pct(actual_r_a) << "% / B:" << fmt_pct(1.0 - actual_r_a) << "%)";
                        z_cursor = units[cur_u].z_hi;
                    } else {
                        double cap_z_hi = units[cur_u].z_hi;
                        if (cap_z_hi - z_cursor < eff_h_min - 1e-4 &&
                            cur_u + 1 <= span_u_end &&
                            units[cur_u + 1].z_hi - z_cursor <= bounds.max_height + 1e-4) {
                            cap_z_hi = units[cur_u + 1].z_hi;
                        }
                        emit_dominant_cap(z_cursor, cap_z_hi, dom_cur, r_start);
                        z_cursor = cap_z_hi;
                    }
                    ++row_degraded_units;
                    ++degraded_layer_count;
                }
            }

            span_u_begin = span_u_end + 1;
        }

        if (row_had_candidate_layers && !row_had_any_valid_cycle) {
            throw_invalid_local_z();
        }

        unsigned int carried_comp = 0;
        for (size_t u = 0; u < units.size(); ++u) {
            if (row_unit_last_comp[u] != 0) {
                carried_comp = row_unit_last_comp[u];
            } else if (!unit_excluded[u]) {
                if (const auto it_deg = result.degraded_dominant_overrides.find({units[u].top_idx, row_idx});
                    it_deg != result.degraded_dominant_overrides.end())
                    carried_comp = it_deg->second;
            } else if (carried_comp == 0) {
                for (size_t u2 = u + 1; u2 < units.size(); ++u2) {
                    if (row_unit_last_comp[u2] != 0) {
                        carried_comp = row_unit_last_comp[u2];
                        break;
                    }
                }
            }
            if (unit_excluded[u] != 0 && carried_comp >= 1 && carried_comp <= num_physical) {
                for (size_t l = units[u].bottom_idx; l <= units[u].top_idx && l < layer_count; ++l)
                    result.last_pass_component_by_layer[{l, row_idx}] = carried_comp;
            }
        }

        BOOST_LOG_TRIVIAL(info)
            << "[LocalZ-SliceResult] Summary object=" << obj_name
            << " row=" << row_idx
            << " solved_cycles=" << row_solved_cycles
            << " (k1=" << row_k1_cycles << ", multi_k=" << row_multi_k_cycles << ")"
            << " degraded_units=" << row_degraded_units
            << " | gradient_start: " << (first_cycle_summary.empty() ? std::string("<none>") : first_cycle_summary)
            << " | pass_h_range: A=[" << fmt_mm(row_h_a_min) << "," << fmt_mm(row_h_a_max) << "]mm"
            << " B=[" << fmt_mm(row_h_b_min) << "," << fmt_mm(row_h_b_max) << "]mm";
    }

    std::vector<LocalZInterval> intervals;
    std::vector<SubLayerPlan>   plans;
    intervals.reserve(layer_count);
    size_t multi_row_layers = 0;
    int    last_local_z_tool = -1;

    for (size_t layer_idx = 1; layer_idx < layer_count; ++layer_idx) {
        if (layer_plans[layer_idx].empty() && layer_exclude_masks[layer_idx].empty())
            continue;
        if (multi_row_layer_flags[layer_idx] != 0)
            ++multi_row_layers;

        const Layer &layer = *print_object.get_layer(int(layer_idx));
        const size_t plans_before = plans.size();
        for (SubLayerPlan &p : layer_plans[layer_idx])
            plans.emplace_back(std::move(p));

        const size_t added_count = plans.size() - plans_before;
        if (added_count > 1) {
            schedule_local_z_passes(plans, plans_before, plans.size(), last_local_z_tool);
        } else if (added_count == 1) {
            plans[plans_before].pass_index = 0;
            const int tool = local_z_plan_extruder(plans[plans_before]);
            if (tool >= 0)
                last_local_z_tool = tool;
        }

        if (layer_exclude_masks[layer_idx].size() > 1)
            layer_exclude_masks[layer_idx] = union_ex(layer_exclude_masks[layer_idx]);

        LocalZInterval interval;
        interval.layer_id           = layer.id();
        interval.z_lo               = layer_interval_z_lo[layer_idx];
        interval.z_hi               = layer.print_z;
        interval.base_height        = std::max(layer.height, interval.z_hi - interval.z_lo);
        interval.sublayer_height    = interval.base_height;
        for (size_t i = plans_before; i < plans.size(); ++i)
            interval.sublayer_height = std::min(interval.sublayer_height, plans[i].flow_height);
        interval.has_mixed_paint    = true;
        interval.first_sublayer_idx = plans_before;
        interval.sublayer_count     = added_count;
        interval.base_exclude_masks = std::move(layer_exclude_masks[layer_idx]);
        intervals.emplace_back(std::move(interval));

        if (added_count > 0)
            ++split_layer_count;
    }

    BOOST_LOG_TRIVIAL(info) << "Local-Z plan object=" << (print_object.model_object() ? print_object.model_object()->name : std::string("<unknown>"))
                            << " intervals=" << intervals.size()
                            << " plans=" << plans.size()
                            << " split_layers=" << split_layer_count
                            << " multi_period_cycles=" << multi_period_cycles
                            << " multi_row_layers=" << multi_row_layers
                            << " degraded_layers=" << degraded_layer_count
                            << " h_a=[" << h_a_min << "," << h_a_max << "]"
                            << " h_b=[" << h_b_min << "," << h_b_max << "]"
                            << " r_a=[" << r_a_min << "," << r_a_max << "]"
                            << " preferred=[" << preferred_a << "," << preferred_b << "]"
                            << " safe_local_h=" << safe_local_h;
    if (multi_row_layers > 0)
        BOOST_LOG_TRIVIAL(warning) << "Local-Z split " << multi_row_layers
                                   << " layers with multiple active gradient rows";
    for (size_t row_idx = 0; row_idx < row_painted_layers.size(); ++row_idx) {
        const std::vector<int> &layers = row_painted_layers[row_idx];
        if (layers.empty())
            continue;
        const MixedFilament &mf = mixed_rows[row_idx];
        BOOST_LOG_TRIVIAL(info) << "Local-Z gradient row " << row_idx
                                << " painted_layers=" << layers.size()
                                << " range=[" << layers.front() << "," << layers.back() << "]"
                                << " gradient_start=" << mf.gradient_start
                                << " gradient_end=" << mf.gradient_end
                                << " mix_b=" << mf.mix_b_percent;
        if (layers.size() < 2)
            BOOST_LOG_TRIVIAL(warning) << "Local-Z gradient row " << row_idx
                                       << " is painted on fewer than two layers; no vertical gradient can be formed";
        if (std::abs(double(mf.gradient_start) - double(mf.gradient_end)) < 1e-4)
            BOOST_LOG_TRIVIAL(warning) << "Local-Z gradient row " << row_idx
                                       << " has equal gradient_start/gradient_end; pass thickness will not vary";
    }
    print_object.set_local_z_plan(std::move(intervals), std::move(plans));
    return result;
}

namespace {

// Multi nozzle diameter prints one band of several slicing grid layers as a single, thicker
// extrusion on the band top. A Colour Mixing cadence is expressed in *printed* layers, so every
// grid layer swallowed by the same band must resolve to the same component. Otherwise the band
// top selects one component and the components assigned to the swallowed layers below it are
// never extruded (the component disappears exactly when the other physical filament is painted
// on those layers, and a two-colour gradient ends up splitting a single grid layer instead of a
// whole band).
//
// Returns, for every grid layer, the index the mixed cadence must be evaluated at. All layers of
// one band share the band's ordinal, and the ordinal advances once per printed band. Without
// multi-diameter band merging the identity mapping is returned.
std::vector<int> mixed_band_cadence_indices(const PrintObject &print_object, double nozzle_diameter)
{
    const size_t layer_count = print_object.layer_count();
    std::vector<int> indices(layer_count);
    for (size_t layer_idx = 0; layer_idx < layer_count; ++layer_idx)
        indices[layer_idx] = int(layer_idx);

    const Print *print = print_object.print();
    if (print == nullptr || layer_count < 2 || nozzle_diameter <= EPSILON ||
        ! print->uses_multiple_nozzle_diameters())
        return indices;

    // compute_adaptive_merge_groups() measures the ladder against the same anchor and base layer
    // height, so the cadence bands and the printed bands cannot drift apart.
    const double min_nozzle        = layer_grid_nozzle_diameter(print->full_print_config());
    const double base_layer_height = print_object.slicing_parameters().layer_height;
    if (min_nozzle <= EPSILON || base_layer_height <= EPSILON)
        return indices;

    const size_t band_size = adaptive_layer_band_size(nozzle_diameter, min_nozzle, base_layer_height);
    if (band_size < 2)
        return indices;

    std::vector<double> layer_heights;
    layer_heights.reserve(layer_count);
    for (size_t layer_idx = 0; layer_idx < layer_count; ++layer_idx)
        layer_heights.emplace_back(print_object.get_layer(int(layer_idx))->height);

    const std::vector<AdaptiveLayerBand> bands = build_adaptive_layer_bands(
        layer_heights, band_size, adaptive_layer_height_range(nozzle_diameter));
    if (bands.empty())
        return indices;

    std::vector<int> band_of_layer(layer_count, -1);
    for (size_t band_idx = 0; band_idx < bands.size(); ++band_idx)
        for (size_t layer_idx = bands[band_idx].bottom_idx;
             layer_idx <= bands[band_idx].top_idx && layer_idx < layer_count; ++layer_idx)
            band_of_layer[layer_idx] = int(band_idx);

    // A layer the ladder left out (a single-step tail or an unprintable gap) is printed together
    // with the band below it, if at all, so it keeps that band's cadence.
    int  cadence   = 0;
    bool have_band = false;
    for (size_t layer_idx = 0; layer_idx < layer_count; ++layer_idx) {
        if (band_of_layer[layer_idx] >= 0) {
            cadence   = band_of_layer[layer_idx];
            have_band = true;
        } else if (! have_band) {
            cadence = int(layer_idx);
        }
        indices[layer_idx] = cadence;
    }
    return indices;
}

// Physical filament and background presence of the layer region that owns a painted mask.
// The mask is a subset of that region's slices, so the region with the largest overlap is its
// parent. Used to keep a Local-Z gradient patch from resolving to the same filament as a
// surrounding background: in that case apply_mm_segmentation() would merge the two geometries
// and the background's fill would run straight through the gradient patch. When no surrounding
// background exists (e.g. whole-object virtual filament), no merge hazard exists.
struct MixedParentInfo
{
    int  filament { -1 };
    bool has_surrounding_background { false };
};

MixedParentInfo mixed_parent_info(const Layer &layer, const ExPolygons &mask, const ExPolygons &all_segmented_masks)
{
    MixedParentInfo info;
    double             best_overlap = -1.;
    const LayerRegion *best_region  = nullptr;
    const BoundingBox  mask_bbox    = get_extents(mask);
    for (int region_idx = 0; region_idx < layer.region_count(); ++region_idx) {
        const LayerRegion *region = layer.get_region(region_idx);
        if (region == nullptr || region->slices.empty())
            continue;
        if (!get_extents(region->slices.surfaces).overlap(mask_bbox))
            continue;
        const ExPolygons overlap = intersection_ex(to_expolygons(region->slices.surfaces), mask);
        if (overlap.empty())
            continue;
        const double overlap_area = ::Slic3r::area(overlap);
        if (overlap_area > best_overlap) {
            best_overlap = overlap_area;
            best_region  = region;
        }
    }
    if (best_region != nullptr) {
        info.filament = best_region->region().config().wall_filament.value;
        Polygons remaining = diff(to_polygons(best_region->slices.surfaces), all_segmented_masks);
        if (!remaining.empty())
            remaining = opening(union_ex(remaining), scaled<float>(5. * EPSILON), scaled<float>(5. * EPSILON));
        info.has_surrounding_background = !remaining.empty();
    }
    return info;
}

} // namespace

template<typename ThrowOnCancel>
static inline void apply_mm_segmentation(PrintObject &print_object,
                                         std::vector<std::vector<ExPolygons>> segmentation,
                                         const LocalZPlanBuildResult &local_z_result,
                                         ThrowOnCancel throw_on_cancel)
{
    // Returns MM segmentation based on painting in MM segmentation gizmo
    assert(segmentation.size() == print_object.layer_count());
    // Orca: physical filaments are the real ones. Color Mixing entries are painted as extra
    // virtual channels after them and are collapsed onto a physical component per layer.
    const MixedFilamentManager &mixed_mgr    = print_object.print()->mixed_filament_manager();
    const PrintConfig          &print_cfg    = print_object.print()->config();
    const size_t                num_physical = print_cfg.filament_colour.size();
    const size_t                num_channels = mixed_mgr.total_filaments(num_physical);
    const bool                  multi_diameter = print_object.print()->uses_multiple_nozzle_diameters();
    const bool                  local_z_gradient_active =
        mixed_mgr.local_z_gradient_enabled(print_cfg.dithering_local_z_mode.value) &&
        (!print_cfg.enable_prime_tower.value ||
         (print_object.print()->wipe_tower_type() == WipeTowerType::Type2 &&
          print_cfg.print_sequence == PrintSequence::ByLayer));

    // Multi nozzle diameter: a merged band prints on its top grid layer only, so the Colour
    // Mixing cadence has to be evaluated per printed band instead of per slicing grid layer.
    std::map<double, std::vector<int>> mixed_cadence_by_nozzle;
    if (multi_diameter) {
        for (size_t channel = num_physical; channel < num_channels; ++channel) {
            const unsigned int   state_id = unsigned(channel) + 1;
            const MixedFilament *mixed_row = mixed_mgr.mixed_filament_from_id(state_id, num_physical);
            if (mixed_row == nullptr ||
                mixed_filament_mixes_nozzle_diameters(*mixed_row, print_cfg.nozzle_diameter.values))
                continue;
            const double nozzle = mixed_row_band_nozzle(print_cfg, mixed_mgr, state_id, num_physical);
            if (nozzle <= EPSILON || mixed_cadence_by_nozzle.find(nozzle) != mixed_cadence_by_nozzle.end())
                continue;
            mixed_cadence_by_nozzle.emplace(nozzle, mixed_band_cadence_indices(print_object, nozzle));
        }
    }

    tbb::parallel_for(
        tbb::blocked_range<size_t>(0, segmentation.size(), std::max(segmentation.size() / 128, size_t(1))),
        [&print_object, &segmentation, &mixed_mgr, &print_cfg, &mixed_cadence_by_nozzle, &local_z_result,
         num_physical, num_channels, multi_diameter, local_z_gradient_active,
         throw_on_cancel](const tbb::blocked_range<size_t> &range) {
            const auto  &layer_ranges   = print_object.shared_regions()->layer_ranges;
            double       z              = print_object.get_layer(int(range.begin()))->slice_z;
            auto         it_layer_range = layer_range_first(layer_ranges, z);

            struct ByExtruder {
                ExPolygons  expolygons;
                BoundingBox bbox;
            };

            struct ByRegion {
                ExPolygons expolygons;
                bool       needs_merge { false };
            };

            std::vector<ByExtruder> by_extruder;
            std::vector<ByRegion>   by_region;
            for (size_t layer_id = range.begin(); layer_id < range.end(); ++layer_id) {
                throw_on_cancel();
                Layer &layer = *print_object.get_layer(int(layer_id));
                it_layer_range = layer_range_next(layer_ranges, it_layer_range, layer.slice_z);
                const PrintObjectRegions::LayerRangeRegions &layer_range = *it_layer_range;
                // Collect union of all segmented masks on this layer before std::move below, so
                // mixed_parent_info() can distinguish partial painted patches from whole objects.
                ExPolygons all_segmented_masks;
                if (local_z_gradient_active) {
                    bool has_virtual_channel = false;
                    for (size_t ch = num_physical; ch < num_channels && ch < segmentation[layer_id].size(); ++ch) {
                        if (!segmentation[layer_id][ch].empty()) {
                            has_virtual_channel = true;
                            break;
                        }
                    }
                    if (has_virtual_channel) {
                        for (size_t ch = 0; ch < num_channels && ch < segmentation[layer_id].size(); ++ch)
                            append(all_segmented_masks, segmentation[layer_id][ch]);
                        if (all_segmented_masks.size() > 1)
                            all_segmented_masks = union_ex(all_segmented_masks);
                    }
                }
                // Gather per physical extruder expolygons.
                by_extruder.assign(num_physical, ByExtruder());
                by_region.assign(layer.region_count(), ByRegion());
                bool layer_split = false;
                for (size_t ch = 0; ch < num_physical && ch < segmentation[layer_id].size(); ++ch) {
                    ByExtruder &region = by_extruder[ch];
                    append(region.expolygons, std::move(segmentation[layer_id][ch]));
                    if (! region.expolygons.empty()) {
                        region.bbox = get_extents(region.expolygons);
                        layer_split = true;
                    }
                }

                // Orca: a mixed channel (state > num_physical) is not printed directly. Resolve it
                // to the physical component selected for this layer and move its masks there, so
                // that the split below uses the physical painted region created in PrintApply.
                for (size_t ch = num_physical; ch < num_channels && ch < segmentation[layer_id].size(); ++ch) {
                    if (segmentation[layer_id][ch].empty())
                        continue;
                    const unsigned int state_id = unsigned(ch) + 1;
                    const MixedFilament *mixed_row = mixed_mgr.mixed_filament_from_id(state_id, num_physical);
                    const int mixed_idx = mixed_mgr.mixed_index_from_filament_id(state_id, num_physical);
                    // Local-Z prints both components of a gradient row through its sublayer passes, so
                    // the painted mask is folded onto one physical component exactly like every other
                    // mixed row. Registering it in both components instead (previous behaviour) left two
                    // LayerRegions with identical geometry, and the pass clipper in GCode::process_layer()
                    // clips every region, so each pass extruded the same path twice at the same Z.
                    const bool local_z_row = ! multi_diameter && local_z_gradient_active && mixed_row != nullptr &&
                        is_simple_gradient(*mixed_row) &&
                        (print_cfg.dithering_local_z_mode.value || mixed_row->local_z_max_sublayers >= 2);
                    unsigned int resolved = 0;
                    if (mixed_idx >= 0) {
                        if (const auto it_deg = local_z_result.degraded_dominant_overrides.find({layer_id, size_t(mixed_idx)});
                            it_deg != local_z_result.degraded_dominant_overrides.end()) {
                            resolved = it_deg->second;
                        }
                    }
                    const bool split_layer = (mixed_idx >= 0) &&
                        local_z_result.covered_by_local_z.count({layer_id, size_t(mixed_idx)}) > 0;
                    // A Local-Z gradient must keep its rectangle as an independent painted
                    // region on every band. If the cadence resolved it to the same physical
                    // filament as the surrounding background, apply_mm_segmentation() merged the
                    // two geometries and the background fill ran straight through the gradient;
                    // the Local-Z passes then clipped that fill and printed it in gradient
                    // colours. Fix such rows to the component that differs from the parent
                    // region's filament instead; Local-Z still supplies both colours through the
                    // band passes.
                    if (resolved == 0 && multi_diameter && mixed_row != nullptr && is_simple_gradient(*mixed_row) &&
                        local_z_gradient_active && split_layer) {
                        unsigned int fixed = 0;
                        if (mixed_idx >= 0) {
                            if (const auto it_last = local_z_result.last_pass_component_by_layer.find({layer_id, size_t(mixed_idx)});
                                it_last != local_z_result.last_pass_component_by_layer.end() &&
                                it_last->second >= 1 && it_last->second <= num_physical) {
                                fixed = it_last->second;
                            }
                        }
                        if (fixed < 1 || fixed > num_physical) {
                            fixed = mixed_row->component_a;
                            if (fixed < 1 || fixed > num_physical)
                                fixed = mixed_row->component_b;
                        }
                        const MixedParentInfo parent_info =
                            mixed_parent_info(layer, segmentation[layer_id][ch], all_segmented_masks);
                        if (parent_info.has_surrounding_background && int(fixed) == parent_info.filament) {
                            const unsigned int other = (fixed == mixed_row->component_a) ?
                                mixed_row->component_b : mixed_row->component_a;
                            if (other >= 1 && other <= num_physical)
                                fixed = other;
                        }
                        if (fixed >= 1 && fixed <= num_physical)
                            resolved = fixed;
                    }
                    if (resolved == 0 && split_layer && local_z_gradient_active && mixed_row != nullptr && mixed_idx >= 0) {
                        if (const auto it_last = local_z_result.last_pass_component_by_layer.find({layer_id, size_t(mixed_idx)});
                            it_last != local_z_result.last_pass_component_by_layer.end() &&
                            it_last->second >= 1 && it_last->second <= num_physical) {
                            resolved = it_last->second;
                            if (local_z_row) {
                                const MixedParentInfo parent_info =
                                    mixed_parent_info(layer, segmentation[layer_id][ch], all_segmented_masks);
                                if (parent_info.has_surrounding_background && int(resolved) == parent_info.filament) {
                                    const unsigned int other = (resolved == mixed_row->component_a) ?
                                        mixed_row->component_b : mixed_row->component_a;
                                    if (other >= 1 && other <= num_physical)
                                        resolved = other;
                                }
                            }
                        }
                    }
                    if (resolved == 0) {
                        // A band is one printed layer for its nozzle: evaluate the cadence at the
                        // band ordinal so the whole band resolves to the same physical component.
                        int cadence_layer = int(layer_id);
                        if (multi_diameter && mixed_row != nullptr) {
                            const double nozzle = mixed_row_band_nozzle(print_cfg, mixed_mgr, state_id, num_physical);
                            const auto   it     = mixed_cadence_by_nozzle.find(nozzle);
                            if (it != mixed_cadence_by_nozzle.end() && layer_id < it->second.size())
                                cadence_layer = it->second[layer_id];
                        }
                        resolved = mixed_mgr.resolve(state_id, num_physical, cadence_layer,
                                                     float(layer.print_z), float(layer.height));
                        if (local_z_row && mixed_row != nullptr) {
                            // Single-diameter Local-Z keeps a partial gradient patch as an independent painted
                            // region when surrounded by physical background. When the cadence picks the background's
                            // filament, apply_mm_segmentation() merges the patch into that region, so the patch
                            // loses its own outline (the "long thin stripe / missing wall" artifact).
                            // Both components are printed by the Local-Z passes anyway, so fold onto the
                            // other component instead. Only do this on a layer the planner really splits:
                            // a layer printed as one resolved colour must keep the cadence colour,
                            // otherwise the patch would change colour there.
                            const MixedParentInfo parent_info =
                                mixed_parent_info(layer, segmentation[layer_id][ch], all_segmented_masks);
                            if (parent_info.has_surrounding_background &&
                                resolved >= 1 && int(resolved) == parent_info.filament && split_layer) {
                                const unsigned int other = resolved == mixed_row->component_a ?
                                    mixed_row->component_b : mixed_row->component_a;
                                if (other >= 1 && other <= num_physical)
                                    resolved = other;
                            }
                        }
                    }
                    if (resolved < 1 || resolved > num_physical)
                        continue;
                    const size_t component = size_t(resolved) - 1;
                    ByExtruder &target = by_extruder[component];
                    append(target.expolygons, std::move(segmentation[layer_id][ch]));
                    target.bbox = get_extents(target.expolygons);
                    layer_split = true;
                }

                if (!layer_split)
                    continue;

                // Split LayerRegions by by_extruder regions.
                // layer_range.painted_regions are sorted by extruder ID and parent PrintObject region ID.
                auto it_painted_region_begin = layer_range.painted_regions.cbegin();
                for (int parent_layer_region_idx = 0; parent_layer_region_idx < layer.region_count(); ++parent_layer_region_idx) {
                    if (it_painted_region_begin == layer_range.painted_regions.cend())
                        continue;

                    const LayerRegion &parent_layer_region = *layer.get_region(parent_layer_region_idx);
                    const PrintRegion &parent_print_region = parent_layer_region.region();
                    assert(parent_print_region.print_object_region_id() == parent_layer_region_idx);
                    if (parent_layer_region.slices.empty())
                        continue;

                    // Find the first PaintedRegion, which overrides the parent PrintRegion.
                    auto it_first_painted_region = std::find_if(it_painted_region_begin, layer_range.painted_regions.cend(), [&layer_range, &parent_print_region](const auto &painted_region) {
                        return layer_range.volume_regions[painted_region.parent].region->print_object_region_id() == parent_print_region.print_object_region_id();
                    });

                    if (it_first_painted_region == layer_range.painted_regions.cend())
                        continue; // This LayerRegion isn't overrides by any PaintedRegion.

                    assert(&parent_print_region == layer_range.volume_regions[it_first_painted_region->parent].region);

                    // Update the beginning PaintedRegion iterator for the next iteration.
                    it_painted_region_begin = it_first_painted_region;

                    const BoundingBox parent_layer_region_bbox = get_extents(parent_layer_region.slices.surfaces);
                    bool              self_trimmed             = false;
                    int               self_extruder_id         = -1; // 1-based extruder ID
                    for (int extruder_id = 1; extruder_id <= int(by_extruder.size()); ++extruder_id) {
                        const ByExtruder &segmented = by_extruder[extruder_id - 1];
                        if (!segmented.bbox.defined || !parent_layer_region_bbox.overlap(segmented.bbox))
                            continue;

                        // Find the first target region iterator.
                        auto it_target_region = std::find_if(it_painted_region_begin, layer_range.painted_regions.cend(), [extruder_id](const auto &painted_region) {
                            return int(painted_region.extruder_id) >= extruder_id;
                        });

                        assert(it_target_region != layer_range.painted_regions.end());
                        assert(layer_range.volume_regions[it_target_region->parent].region == &parent_print_region && int(it_target_region->extruder_id) == extruder_id);

                        // Update the beginning PaintedRegion iterator for the next iteration.
                        it_painted_region_begin = it_target_region;

                        // FIXME: Don't trim by self, it is not reliable.
                        if (it_target_region->region == &parent_print_region) {
                            self_extruder_id = extruder_id;
                            continue;
                        }

                        // Steal from this region.
                        int        target_region_id = it_target_region->region->print_object_region_id();
                        ExPolygons stolen           = intersection_ex(parent_layer_region.slices.surfaces, segmented.expolygons);
                        if (!stolen.empty()) {
                            ByRegion &dst = by_region[target_region_id];
                            if (dst.expolygons.empty()) {
                                dst.expolygons = std::move(stolen);
                            } else {
                                append(dst.expolygons, std::move(stolen));
                                dst.needs_merge = true;
                            }
                        }
                    }

                    if (!self_trimmed) {
                        // Trim slices of this LayerRegion with all the MM regions.
                        Polygons mine = to_polygons(parent_layer_region.slices.surfaces);
                        for (auto &segmented : by_extruder) {
                            if (&segmented - by_extruder.data() + 1 != self_extruder_id && segmented.bbox.defined && parent_layer_region_bbox.overlap(segmented.bbox)) {
                                mine = diff(mine, segmented.expolygons);
                                if (mine.empty())
                                    break;
                            }
                        }

                        // Filter out unprintable polygons produced by subtraction multi-material painted regions from layerm.region().
                        // ExPolygon returned from multi-material segmentation does not precisely match ExPolygons in layerm.region()
                        // (because of preprocessing of the input regions in multi-material segmentation). Therefore, subtraction from
                        // layerm.region() could produce a huge number of small unprintable regions for the model's base extruder.
                        // This could, on some models, produce bulges with the model's base color (#7109).
                        if (!mine.empty()) {
                            mine = opening(union_ex(mine), scaled<float>(5. * EPSILON), scaled<float>(5. * EPSILON));
                        }

                        if (!mine.empty()) {
                            ByRegion &dst = by_region[parent_print_region.print_object_region_id()];
                            if (dst.expolygons.empty()) {
                                dst.expolygons = union_ex(mine);
                            } else {
                                append(dst.expolygons, union_ex(mine));
                                dst.needs_merge = true;
                            }
                        }
                    }
                }

                // Re-create Surfaces of LayerRegions.
                for (int region_id = 0; region_id < layer.region_count(); ++region_id) {
                    ByRegion &src = by_region[region_id];
                    if (src.needs_merge) {
                        // Multiple regions were merged into one.
                        src.expolygons = closing_ex(src.expolygons, scaled<float>(10. * EPSILON));
                    }

                    layer.get_region(region_id)->slices.set(std::move(src.expolygons), stInternal);
                }
            }
        });
}

template<typename ThrowOnCancel>
void apply_fuzzy_skin_segmentation(PrintObject &print_object, ThrowOnCancel throw_on_cancel)
{
    // Returns fuzzy skin segmentation based on painting in the fuzzy skin painting gizmo.
    std::vector<std::vector<ExPolygons>> segmentation = fuzzy_skin_segmentation_by_painting(print_object, throw_on_cancel);
    assert(segmentation.size() == print_object.layer_count());

    struct ByRegion
    {
        ExPolygons expolygons;
        bool       needs_merge { false };
    };

    tbb::parallel_for(tbb::blocked_range<size_t>(0, segmentation.size(), std::max(segmentation.size() / 128, size_t(1))), [&print_object, &segmentation, throw_on_cancel](const tbb::blocked_range<size_t> &range) {
        const auto &layer_ranges   = print_object.shared_regions()->layer_ranges;
        auto        it_layer_range = layer_range_first(layer_ranges, print_object.get_layer(int(range.begin()))->slice_z);

        for (size_t layer_idx = range.begin(); layer_idx < range.end(); ++layer_idx) {
            throw_on_cancel();

            Layer &layer = *print_object.get_layer(int(layer_idx));
            it_layer_range = layer_range_next(layer_ranges, it_layer_range, layer.slice_z);
            const PrintObjectRegions::LayerRangeRegions &layer_range = *it_layer_range;

            assert(segmentation[layer_idx].size() == 1);
            const ExPolygons &fuzzy_skin_segmentation      = segmentation[layer_idx][0];
            const BoundingBox fuzzy_skin_segmentation_bbox = get_extents(fuzzy_skin_segmentation);
            if (fuzzy_skin_segmentation.empty())
                continue;

            // Split LayerRegions by painted fuzzy skin regions.
            // layer_range.fuzzy_skin_painted_regions are sorted by parent PrintObject region ID.
            std::vector<ByRegion> by_region(layer.region_count());
            auto                  it_fuzzy_skin_region_begin = layer_range.fuzzy_skin_painted_regions.cbegin();
            for (int parent_layer_region_idx = 0; parent_layer_region_idx < layer.region_count(); ++parent_layer_region_idx) {
                if (it_fuzzy_skin_region_begin == layer_range.fuzzy_skin_painted_regions.cend())
                    continue;

                const LayerRegion &parent_layer_region = *layer.get_region(parent_layer_region_idx);
                const PrintRegion &parent_print_region = parent_layer_region.region();
                assert(parent_print_region.print_object_region_id() == parent_layer_region_idx);
                if (parent_layer_region.slices.empty())
                    continue;

                // Find the first FuzzySkinPaintedRegion, which overrides the parent PrintRegion.
                auto it_fuzzy_skin_region = std::find_if(it_fuzzy_skin_region_begin, layer_range.fuzzy_skin_painted_regions.cend(), [&layer_range, &parent_print_region](const auto &fuzzy_skin_region) {
                    return fuzzy_skin_region.parent_print_object_region_id(layer_range) == parent_print_region.print_object_region_id();
                });

                if (it_fuzzy_skin_region == layer_range.fuzzy_skin_painted_regions.cend())
                    continue; // This LayerRegion isn't overrides by any FuzzySkinPaintedRegion.

                assert(it_fuzzy_skin_region->parent_print_object_region(layer_range) == &parent_print_region);

                // Update the beginning FuzzySkinPaintedRegion iterator for the next iteration.
                it_fuzzy_skin_region_begin = std::next(it_fuzzy_skin_region);

                const BoundingBox parent_layer_region_bbox        = get_extents(parent_layer_region.slices.surfaces);
                Polygons          layer_region_remaining_polygons = to_polygons(parent_layer_region.slices.surfaces);
                // Don't trim by self, it is not reliable.
                if (parent_layer_region_bbox.overlap(fuzzy_skin_segmentation_bbox) && it_fuzzy_skin_region->region != &parent_print_region) {
                    // Steal from this region.
                    const int  target_region_id = it_fuzzy_skin_region->region->print_object_region_id();
                    ExPolygons stolen           = intersection_ex(parent_layer_region.slices.surfaces, fuzzy_skin_segmentation);
                    if (!stolen.empty()) {
                        ByRegion &dst = by_region[target_region_id];
                        if (dst.expolygons.empty()) {
                            dst.expolygons = std::move(stolen);
                        } else {
                            append(dst.expolygons, std::move(stolen));
                            dst.needs_merge = true;
                        }
                    }

                    // Trim slices of this LayerRegion by the fuzzy skin region.
                    layer_region_remaining_polygons = diff(layer_region_remaining_polygons, fuzzy_skin_segmentation);

                    // Filter out unprintable polygons. Detailed explanation is inside apply_mm_segmentation.
                    if (!layer_region_remaining_polygons.empty()) {
                        layer_region_remaining_polygons = opening(union_ex(layer_region_remaining_polygons), scaled<float>(5. * EPSILON), scaled<float>(5. * EPSILON));
                    }
                }

                if (!layer_region_remaining_polygons.empty()) {
                    ByRegion &dst = by_region[parent_print_region.print_object_region_id()];
                    if (dst.expolygons.empty()) {
                        dst.expolygons = union_ex(layer_region_remaining_polygons);
                    } else {
                        append(dst.expolygons, union_ex(layer_region_remaining_polygons));
                        dst.needs_merge = true;
                    }
                }
            }

            // Re-create Surfaces of LayerRegions.
            for (int region_id = 0; region_id < layer.region_count(); ++region_id) {
                ByRegion &src = by_region[region_id];
                if (src.needs_merge) {
                    // Multiple regions were merged into one.
                    src.expolygons = closing_ex(src.expolygons, scaled<float>(10. * EPSILON));
                }

                layer.get_region(region_id)->slices.set(std::move(src.expolygons), stInternal);
            }
        }
    }); // end of parallel_for
}

// 1) Decides Z positions of the layers,
// 2) Initializes layers and their regions
// 3) Slices the object meshes
// 4) Slices the modifier meshes and reclassifies the slices of the object meshes by the slices of the modifier meshes
// 5) Applies size compensation (offsets the slices in XY plane)
// 6) Replaces bad slices by the slices reconstructed from the upper/lower layer
// Resulting expolygons of layer regions are marked as Internal.
//
// this should be idempotent
void PrintObject::slice_volumes()
{
    BOOST_LOG_TRIVIAL(info) << "Slicing volumes..." << log_memory_info();
    const Print *print                      = this->print();
    const auto   throw_on_cancel_callback   = std::function<void()>([print](){ print->throw_if_canceled(); });

    // Clear old LayerRegions, allocate for new PrintRegions.
    for (Layer* layer : m_layers) {
        //BBS: should delete all LayerRegionPtr to avoid memory leak
        while (!layer->m_regions.empty()) {
            if (layer->m_regions.back())
                delete layer->m_regions.back();
            layer->m_regions.pop_back();
        }
        layer->m_regions.reserve(m_shared_regions->all_regions.size());
        for (const std::unique_ptr<PrintRegion> &pr : m_shared_regions->all_regions)
            layer->m_regions.emplace_back(new LayerRegion(layer, pr.get()));
    }

    std::vector<float>                   slice_zs      = zs_from_layers(m_layers);
    std::vector<VolumeSlices> objSliceByVolume;
    if (!slice_zs.empty()) {
        objSliceByVolume = slice_volumes_inner(
            print->config(), this->config(), this->trafo_centered(),
            this->model_object()->volumes, m_shared_regions->layer_ranges, slice_zs, throw_on_cancel_callback);
    }

    //BBS: "model_part" volumes are grouded according to their connections
    //const auto           scaled_resolution = scaled<double>(print->config().resolution.value);
    //firstLayerObjSliceByVolume = findPartVolumes(objSliceByVolume, this->model_object()->volumes);
    //groupingVolumes(objSliceByVolumeParts, firstLayerObjSliceByGroups, scaled_resolution);
    //applyNegtiveVolumes(this->model_object()->volumes, objSliceByVolume, firstLayerObjSliceByGroups, scaled_resolution);
    firstLayerObjSliceByVolume = objSliceByVolume;

    std::vector<std::vector<ExPolygons>> region_slices =
        slices_to_regions(print->config(), *this, this->model_object()->volumes, *m_shared_regions, slice_zs,
                          std::move(objSliceByVolume), PrintObject::clip_multipart_objects, throw_on_cancel_callback);

    for (size_t region_id = 0; region_id < region_slices.size(); ++ region_id) {
        std::vector<ExPolygons> &by_layer = region_slices[region_id];
        for (size_t layer_id = 0; layer_id < by_layer.size(); ++ layer_id)
            m_layers[layer_id]->regions()[region_id]->slices.append(std::move(by_layer[layer_id]), stInternal);
    }
    region_slices.clear();

    BOOST_LOG_TRIVIAL(debug) << "Slicing volumes - removing top empty layers";
    while (! m_layers.empty()) {
        const Layer *layer = m_layers.back();
        if (! layer->empty())
            break;
        delete layer;
        m_layers.pop_back();
    }
    if (! m_layers.empty())
        m_layers.back()->upper_layer = nullptr;
    m_print->throw_if_canceled();

    this->apply_conical_overhang();

    // Is any ModelVolume multi-material painted?
    const auto  &volumes               = this->model_object()->volumes;
    const size_t num_physical_filaments = m_print->config().filament_colour.size();
    const bool   has_painted_facets =
        std::find_if(volumes.begin(), volumes.end(), [](const ModelVolume* v) { return !v->mmu_segmentation_facets.empty(); }) != volumes.end();

    // Orca: a volume that is *assigned* (not painted) to a virtual Color Mixing filament is sliced
    // as if all of its facets were painted with that virtual filament: the masks are put into the
    // virtual channel and collapsed onto the physical components per layer further below.
    // A PrintRegion may be shared by several volumes, so only treat a region as virtual when none
    // of its model parts prints a physical filament.
    std::map<int, unsigned int> virtual_region_states;    // print_object_region_id -> virtual filament id
    std::map<int, bool>         region_has_physical_part; // print_object_region_id -> see above
    if (num_physical_filaments > 1) {
        for (const PrintObjectRegions::LayerRangeRegions &layer_range : this->shared_regions()->layer_ranges)
            for (const PrintObjectRegions::VolumeRegion &volume_region : layer_range.volume_regions) {
                const ModelVolume *volume = volume_region.model_volume;
                if (volume == nullptr || !volume->is_model_part())
                    continue;
                const int region_id   = volume_region.region->print_object_region_id();
                const int extruder_id = volume->extruder_id();
                // Ids above EnforcerBlockerType::ExtruderMax cannot be represented by a painted state.
                if (extruder_id > 0 && size_t(extruder_id) > num_physical_filaments &&
                    size_t(extruder_id) <= size_t(EnforcerBlockerType::ExtruderMax))
                    virtual_region_states[region_id] = unsigned(extruder_id);
                else
                    region_has_physical_part[region_id] = true;
            }
        for (const auto &entry : region_has_physical_part)
            virtual_region_states.erase(entry.first);
    }
    const bool has_virtual_regions = !virtual_region_states.empty();

    if (num_physical_filaments > 1 && // Orca: painted states index filament_colour
        (has_painted_facets || has_virtual_regions)) {

        // If XY Size compensation is also enabled, notify the user that XY Size compensation
        // would not be used because the object is multi-material painted.
        if (m_config.xy_hole_compensation.value != 0.f || m_config.xy_contour_compensation.value != 0.f) {
            this->active_step_add_warning(
                PrintStateBase::WarningLevel::CRITICAL,
                L("An object's XY size compensation will not be used because it is also color-painted.\nXY Size "
                  "compensation cannot be combined with color-painting."));
            BOOST_LOG_TRIVIAL(info) << "xy compensation will not work for object " << this->model_object()->name << " for multi filament.";
        }

        std::vector<std::vector<ExPolygons>> mm_segmentation;
        if (has_painted_facets) {
            BOOST_LOG_TRIVIAL(debug) << "Slicing volumes - MMU segmentation";
            mm_segmentation = multi_material_segmentation_by_painting(*this, [print]() { print->throw_if_canceled(); });
        }
        if (has_virtual_regions) {
            BOOST_LOG_TRIVIAL(debug) << "Slicing volumes - virtual filament assignment segmentation";
            const size_t channel_count = m_print->mixed_filament_manager().total_filaments(num_physical_filaments);
            if (mm_segmentation.size() != m_layers.size())
                mm_segmentation.assign(m_layers.size(), std::vector<ExPolygons>(channel_count));
            for (size_t layer_idx = 0; layer_idx < m_layers.size(); ++layer_idx) {
                if (mm_segmentation[layer_idx].size() < channel_count)
                    mm_segmentation[layer_idx].resize(channel_count);
                const Layer &layer = *m_layers[layer_idx];
                for (int region_idx = 0; region_idx < int(layer.region_count()); ++region_idx) {
                    const LayerRegion &layer_region = *layer.get_region(region_idx);
                    const auto         it           = virtual_region_states.find(layer_region.region().print_object_region_id());
                    if (it == virtual_region_states.end())
                        continue;
                    const size_t channel = size_t(it->second) - 1;
                    if (channel < num_physical_filaments || channel >= mm_segmentation[layer_idx].size())
                        continue;
                    // Only the *unpainted* part of the volume belongs to the assigned virtual filament:
                    // facets painted with another filament keep their own channel, otherwise the
                    // virtual component would cover (and erase) the painted regions.
                    ExPolygons painted;
                    for (size_t any_channel = 0; any_channel < mm_segmentation[layer_idx].size(); ++any_channel)
                        if (!mm_segmentation[layer_idx][any_channel].empty())
                            expolygons_append(painted, mm_segmentation[layer_idx][any_channel]);
                    ExPolygons volume_slices = to_expolygons(layer_region.slices.surfaces);
                    ExPolygons unpainted     = painted.empty() ? std::move(volume_slices) : diff_ex(volume_slices, painted);
                    expolygons_append(mm_segmentation[layer_idx][channel], std::move(unpainted));
                }
            }
        }
        // Build the Local-Z plan from the raw painted masks before
        // apply_mm_segmentation collapses virtual channels into a single
        // physical component for this layer.
        const LocalZPlanBuildResult local_z_result = build_local_z_plan(*this, mm_segmentation, [print]() { print->throw_if_canceled(); });
        apply_mm_segmentation(*this, std::move(mm_segmentation), local_z_result, [print]() { print->throw_if_canceled(); });
    }

    // Is any ModelVolume fuzzy skin painted?
    if (this->model_object()->is_fuzzy_skin_painted()) {
        // If XY Size compensation is also enabled, notify the user that XY Size compensation
        // would not be used because the object has custom fuzzy skin painted.
        if (m_config.xy_hole_compensation.value != 0.f || m_config.xy_contour_compensation.value != 0.f) {
            this->active_step_add_warning(
                PrintStateBase::WarningLevel::CRITICAL,
                _u8L("An object has enabled XY Size compensation which will not be used because it is also fuzzy skin painted.\nXY Size "
                     "compensation cannot be combined with fuzzy skin painting.") +
                    "\n" + (_u8L("Object name")) + ": " + this->model_object()->name);
        }

        BOOST_LOG_TRIVIAL(debug) << "Slicing volumes - Fuzzy skin segmentation";
        apply_fuzzy_skin_segmentation(*this, [print]() { print->throw_if_canceled(); });
    }

    InterlockingGenerator::generate_interlocking_structure(this, [print]() { print->throw_if_canceled(); });
    m_print->throw_if_canceled();

    BOOST_LOG_TRIVIAL(debug) << "Slicing volumes - make_slices in parallel - begin";
    {
        // Compensation value, scaled. Only applying the negative scaling here, as the positive scaling has already been applied during slicing.
        const size_t num_extruders = print->config().filament_diameter.size();
        const auto   xy_hole_scaled = (num_extruders > 1 && this->is_mm_painted()) ? scaled<float>(0.f) : scaled<float>(m_config.xy_hole_compensation.value);
        const auto   xy_contour_scaled            = (num_extruders > 1 && this->is_mm_painted()) ? scaled<float>(0.f) : scaled<float>(m_config.xy_contour_compensation.value);
        const float  elephant_foot_compensation_scaled = (m_config.raft_layers == 0) ?
        	// Only enable Elephant foot compensation if printing directly on the print bed.
            float(scale_(m_config.elefant_foot_compensation.value)) :
        	0.f;
        // Uncompensated slices for the layers in case the Elephant foot compensation is applied.
        std::vector<ExPolygons> lslices_elfoot_uncompensated;
        lslices_elfoot_uncompensated.resize(elephant_foot_compensation_scaled > 0 ? std::min(m_config.elefant_foot_compensation_layers.value, (int)m_layers.size()) : 0);
        //BBS: this part has been changed a lot to support seperated contour and hole size compensation
	    tbb::parallel_for(
	        tbb::blocked_range<size_t>(0, m_layers.size()),
			[this, xy_hole_scaled, xy_contour_scaled, elephant_foot_compensation_scaled, &lslices_elfoot_uncompensated](const tbb::blocked_range<size_t>& range) {
	            for (size_t layer_id = range.begin(); layer_id < range.end(); ++ layer_id) {
	                m_print->throw_if_canceled();
	                Layer *layer = m_layers[layer_id];
	                // Apply size compensation and perform clipping of multi-part objects.
	                float elfoot = elephant_foot_compensation_scaled > 0 && layer_id < m_config.elefant_foot_compensation_layers.value ? 
                        elephant_foot_compensation_scaled - (elephant_foot_compensation_scaled / m_config.elefant_foot_compensation_layers.value) * layer_id : 
                        0.f;
	                if (layer->m_regions.size() == 1) {
	                    // Optimized version for a single region layer.
	                    // Single region, growing or shrinking.
	                    LayerRegion *layerm = layer->m_regions.front();
                        if (elfoot > 0) {
		                    // Apply the elephant foot compensation and store the original layer slices without the Elephant foot compensation applied.
                            ExPolygons expolygons_to_compensate = to_expolygons(std::move(layerm->slices.surfaces));
                            if (xy_contour_scaled > 0 || xy_hole_scaled > 0) {
                                expolygons_to_compensate = _shrink_contour_holes(std::max(0.f, xy_contour_scaled),
                                                                   std::max(0.f, xy_hole_scaled),
                                                                   expolygons_to_compensate);
                            }
                            if (xy_contour_scaled < 0 || xy_hole_scaled < 0) {
                                expolygons_to_compensate = _shrink_contour_holes(std::min(0.f, xy_contour_scaled),
                                                                   std::min(0.f, xy_hole_scaled),
                                                                   expolygons_to_compensate);
                            }
                            lslices_elfoot_uncompensated[layer_id] = expolygons_to_compensate;
							layerm->slices.set(
								union_ex(
									Slic3r::elephant_foot_compensation(expolygons_to_compensate,
	                            		layerm->flow(frExternalPerimeter), unscale<double>(elfoot))),
								stInternal);
	                    } else {
	                        // Apply the XY contour and hole size compensation.
                            if (xy_contour_scaled != 0.0f || xy_hole_scaled != 0.0f) {
                                ExPolygons expolygons = to_expolygons(std::move(layerm->slices.surfaces));
                                if (xy_contour_scaled > 0 || xy_hole_scaled > 0) {
                                    expolygons = _shrink_contour_holes(std::max(0.f, xy_contour_scaled),
                                                                       std::max(0.f, xy_hole_scaled),
                                                                       expolygons);
                                }
                                if (xy_contour_scaled < 0 || xy_hole_scaled < 0) {
                                    expolygons = _shrink_contour_holes(std::min(0.f, xy_contour_scaled),
                                                                       std::min(0.f, xy_hole_scaled),
                                                                       expolygons);
                                }
                                layerm->slices.set(std::move(expolygons), stInternal);
                            }
	                    }
	                } else {
                        float max_growth = std::max(xy_hole_scaled, xy_contour_scaled);
                        float min_growth = std::min(xy_hole_scaled, xy_contour_scaled);
                        ExPolygons merged_poly_for_holes_growing;
                        if (max_growth > 0) {
                            //BBS: merge polygons because region can cut "holes".
                            //Then, cut them to give them again later to their region
                            merged_poly_for_holes_growing = layer->merged(float(SCALED_EPSILON));
                            merged_poly_for_holes_growing = _shrink_contour_holes(std::max(0.f, xy_contour_scaled),
                                                                                  std::max(0.f, xy_hole_scaled),
                                                                                  union_ex(merged_poly_for_holes_growing));

                            // BBS: clipping regions, priority is given to the first regions.
                            Polygons processed;
                            for (size_t region_id = 0; region_id < layer->regions().size(); ++region_id) {
                                ExPolygons slices = to_expolygons(std::move(layer->m_regions[region_id]->slices.surfaces));
                                if (max_growth > 0.f) {
                                    slices = intersection_ex(offset_ex(slices, max_growth), merged_poly_for_holes_growing);
                                }

                                //BBS: Trim by the slices of already processed regions.
                                if (region_id > 0)
                                    slices = diff_ex(to_polygons(std::move(slices)), processed);
                                if (region_id + 1 < layer->regions().size())
                                    // Collect the already processed regions to trim the to be processed regions.
                                    polygons_append(processed, slices);
                                layer->m_regions[region_id]->slices.set(std::move(slices), stInternal);
                            }
                        }
                        if (min_growth < 0.f || elfoot > 0.f) {
                            // Apply the negative XY compensation. (the ones that is <0)
                            ExPolygons trimming;
                            static const float eps = float(scale_(m_config.slice_closing_radius.value) * 1.5);
                            if (elfoot > 0.f) {
                                ExPolygons expolygons_to_compensate = offset_ex(layer->merged(eps), -eps);
                                lslices_elfoot_uncompensated[layer_id] = expolygons_to_compensate;
                                trimming = Slic3r::elephant_foot_compensation(expolygons_to_compensate,
                                    layer->m_regions.front()->flow(frExternalPerimeter), unscale<double>(elfoot));
                            } else {
                                trimming = layer->merged(float(SCALED_EPSILON));
                            }
                            if (min_growth < 0.0f)
                                trimming = _shrink_contour_holes(std::min(0.f, xy_contour_scaled),
                                                                 std::min(0.f, xy_hole_scaled),
                                                                 trimming);
                            //BBS: trim surfaces
                            for (size_t region_id = 0; region_id < layer->regions().size(); ++region_id) {
                                // BBS: split trimming result by region
                                ExPolygons contour_exp = to_expolygons(std::move(layer->regions()[region_id]->slices.surfaces));

                                layer->regions()[region_id]->slices.set(intersection_ex(contour_exp, to_polygons(trimming)), stInternal);
                            }
                        }
	                }
	                // Merge all regions' slices to get islands, chain them by a shortest path.
	                layer->make_slices();
	            }
	        });
	    if (elephant_foot_compensation_scaled > 0.f && ! m_layers.empty()) {
	    	// The Elephant foot has been compensated, therefore the elefant_foot_compensation_layers layer's lslices are shrank with the Elephant foot compensation value.
	    	// Store the uncompensated value there.
	    	assert(m_layers.front()->id() == 0);
            //BBS: sort the lslices_elfoot_uncompensated according to shortest path before saving
            //Otherwise the travel of the layer layer would be mess.
            for (int i = 0; i < lslices_elfoot_uncompensated.size(); i++) {
                ExPolygons &expolygons_uncompensated = lslices_elfoot_uncompensated[i];
                Points ordering_points;
                ordering_points.reserve(expolygons_uncompensated.size());
                for (const ExPolygon &ex : expolygons_uncompensated)
                    ordering_points.push_back(ex.contour.first_point());
                std::vector<Points::size_type> order = chain_points(ordering_points);
                ExPolygons lslices_sorted;
                lslices_sorted.reserve(expolygons_uncompensated.size());
                for (size_t i : order)
                    lslices_sorted.emplace_back(std::move(expolygons_uncompensated[i]));
                m_layers[i]->lslices = std::move(lslices_sorted);
            }
		}
	}

    m_print->throw_if_canceled();
    BOOST_LOG_TRIVIAL(debug) << "Slicing volumes - make_slices in parallel - end";
}

void PrintObject::apply_conical_overhang() {
    BOOST_LOG_TRIVIAL(info) << "Make overhang printable...";

    if (m_layers.empty()) {
        return;
    }
    
    const double conical_overhang_angle = this->config().make_overhang_printable_angle;
    if (conical_overhang_angle == 90.0) {
        return;
    }
    const double angle_radians = conical_overhang_angle * M_PI / 180.;
    const double max_hole_area = this->config().make_overhang_printable_hole_size; // in MM^2
    const double tan_angle = tan(angle_radians); // the XY-component of the angle
    BOOST_LOG_TRIVIAL(info) << "angle " << angle_radians << " maxHoleArea " << max_hole_area << " tan_angle "
                            << tan_angle;
    const coordf_t layer_thickness = m_config.layer_height.value;
    const coordf_t max_dist_from_lower_layer = tan_angle * layer_thickness; // max dist which can be bridged, in MM
    BOOST_LOG_TRIVIAL(info) << "layer_thickness " << layer_thickness << " max_dist_from_lower_layer "
                            << max_dist_from_lower_layer;

    // Pre-scale config
    const coordf_t scaled_max_dist_from_lower_layer = -float(scale_(max_dist_from_lower_layer));
    const coordf_t scaled_max_hole_area = float(scale_(scale_(max_hole_area)));


    for (auto i = m_layers.rbegin() + 1; i != m_layers.rend(); ++i) {
        m_print->throw_if_canceled();
        Layer *layer = *i;
        Layer *upper_layer = layer->upper_layer;

        if (upper_layer->empty()) {
          continue;
        }

        // Skip if entire layer has this disabled
        if (std::all_of(layer->m_regions.begin(), layer->m_regions.end(),
                        [](const LayerRegion *r) { return  r->slices.empty() || !r->region().config().make_overhang_printable; })) {
            continue;
        }

        //layer->export_region_slices_to_svg_debug("layer_before_conical_overhang");
        //upper_layer->export_region_slices_to_svg_debug("upper_layer_before_conical_overhang");


        // Merge the upper layer because we want to offset the entire layer uniformly, otherwise
        // the model could break at the region boundary.
        auto upper_poly = upper_layer->merged(float(SCALED_EPSILON));
        upper_poly = union_ex(upper_poly);

        // Merge layer for the same reason
        auto current_poly = layer->merged(float(SCALED_EPSILON));
        current_poly = union_ex(current_poly);

        // Avoid closing up of recessed holes in the base of a model.
        // Detects when a hole is completely covered by the layer above and removes the hole from the layer above before
        // adding it in.
        // This should have no effect any time a hole in a layer interacts with any polygon in the layer above
        if (scaled_max_hole_area > 0.0) {

            // Now go through all the holes in the current layer and check if they intersect anything in the layer above
            // If not, then they're the top of a hole and should be cut from the layer above before the union
            for (auto layer_polygon : current_poly) {
                for (auto hole : layer_polygon.holes) {
                    if (std::abs(hole.area()) < scaled_max_hole_area) {
                        ExPolygon hole_poly(hole);
                        auto hole_with_above = intersection_ex(upper_poly, hole_poly);
                        if (!hole_with_above.empty()) {
                            // The hole had some intersection with the above layer, check if it's a complete overlap
                            auto hole_difference = xor_ex(hole_with_above, hole_poly);
                            if (hole_difference.empty()) {
                                // The layer above completely cover it, remove it from the layer above
                                upper_poly = diff_ex(upper_poly, hole_poly);
                            }
                        }
                    }
                }
            }
        }

        // Now offset the upper layer to be added into current layer
        upper_poly = offset_ex(upper_poly, scaled_max_dist_from_lower_layer);

        for (size_t region_id = 0; region_id < this->num_printing_regions(); ++region_id) {
            // export_to_svg(debug_out_path("Surface-obj-%d-layer-%d-region-%d.svg", id().id, layer->id(), region_id).c_str(),
            //               layer->m_regions[region_id]->slices.surfaces);

            // Disable on given region
            if (!upper_layer->m_regions[region_id]->region().config().make_overhang_printable) {
                continue;
            }

            // Calculate the scaled upper poly that belongs to current region
            auto p = union_ex(intersection_ex(upper_layer->m_regions[region_id]->slices.surfaces, upper_poly));

            // Remove all islands that have already been fully covered by current layer
            p.erase(std::remove_if(p.begin(), p.end(), [&current_poly](const ExPolygon& ex) {
                return diff_ex(ex, current_poly).empty();
            }), p.end());

            // And now union it with current region
            ExPolygons layer_polygons = to_expolygons(layer->m_regions[region_id]->slices.surfaces);
            layer->m_regions[region_id]->slices.set(union_ex(layer_polygons, p), stInternal);

            // Then remove it from all other regions, to avoid overlapping regions
            for (size_t other_region = 0; other_region < this->num_printing_regions(); ++other_region) {
                if (other_region == region_id) {
                    continue;
                }
                ExPolygons s = to_expolygons(layer->m_regions[other_region]->slices.surfaces);
                layer->m_regions[other_region]->slices.set(diff_ex(s, p, ApplySafetyOffset::Yes), stInternal);
            }
        }
        //layer->export_region_slices_to_svg_debug("layer_after_conical_overhang");
    }
}

//BBS: this function is used to offset contour and holes of expolygons seperately by different value
ExPolygons PrintObject::_shrink_contour_holes(double contour_delta, double hole_delta, const ExPolygons& polys) const
{
    ExPolygons new_ex_polys;
    for (const ExPolygon& ex_poly : polys) {
        Polygons contours;
        Polygons holes;
        //BBS: modify hole
        for (const Polygon& hole : ex_poly.holes) {
            if (hole_delta != 0) {
                for (Polygon& newHole : offset(hole, -hole_delta)) {
                    newHole.make_counter_clockwise();
                    holes.emplace_back(std::move(newHole));
                }
            } else {
                holes.push_back(hole);
                holes.back().make_counter_clockwise();
            }
        }
        //BBS: modify contour
        if (contour_delta != 0) {
            Polygons new_contours = offset(ex_poly.contour, contour_delta);
            if (new_contours.size() == 0)
                continue;
            contours.insert(contours.end(), std::make_move_iterator(new_contours.begin()), std::make_move_iterator(new_contours.end()));
        } else {
            contours.push_back(ex_poly.contour);
        }
        ExPolygons temp = diff_ex(union_(contours), union_(holes));
        new_ex_polys.insert(new_ex_polys.end(), std::make_move_iterator(temp.begin()), std::make_move_iterator(temp.end()));
    }
    return union_ex(new_ex_polys);
}

std::vector<Polygons> PrintObject::slice_support_volumes(const ModelVolumeType model_volume_type) const
{
    auto it_volume     = this->model_object()->volumes.begin();
    auto it_volume_end = this->model_object()->volumes.end();
    for (; it_volume != it_volume_end && (*it_volume)->type() != model_volume_type; ++ it_volume) ;
    std::vector<Polygons> slices;
    if (it_volume != it_volume_end) {
        // Found at least a single support volume of model_volume_type.
        std::vector<float> zs = zs_from_layers(this->layers());
        std::vector<char>  merge_layers;
        bool               merge = false;
        const Print       *print = this->print();
        auto               throw_on_cancel_callback = std::function<void()>([print](){ print->throw_if_canceled(); });
        MeshSlicingParamsEx params;
        params.trafo = this->trafo_centered();
        for (; it_volume != it_volume_end; ++ it_volume)
            if ((*it_volume)->type() == model_volume_type) {
                std::vector<ExPolygons> slices2 = slice_volume(*(*it_volume), zs, params, throw_on_cancel_callback);
                if (slices.empty()) {
                    slices.reserve(slices2.size());
                    for (ExPolygons &src : slices2)
                        slices.emplace_back(to_polygons(std::move(src)));
                } else if (!slices2.empty()) {
                    if (merge_layers.empty())
                        merge_layers.assign(zs.size(), false);
                    for (size_t i = 0; i < zs.size(); ++ i) {
                        if (slices[i].empty())
                            slices[i] = to_polygons(std::move(slices2[i]));
                        else if (! slices2[i].empty()) {
                            append(slices[i], to_polygons(std::move(slices2[i])));
                            merge_layers[i] = true;
                            merge = true;
                        }
                    }
                }
            }
        if (merge) {
            std::vector<Polygons*> to_merge;
            to_merge.reserve(zs.size());
            for (size_t i = 0; i < zs.size(); ++ i)
                if (merge_layers[i])
                    to_merge.emplace_back(&slices[i]);
            tbb::parallel_for(
                tbb::blocked_range<size_t>(0, to_merge.size()),
                [&to_merge](const tbb::blocked_range<size_t> &range) {
                    for (size_t i = range.begin(); i < range.end(); ++ i)
                        *to_merge[i] = union_(*to_merge[i]);
            });
        }
    }
    return slices;
}

} // namespace Slic3r
