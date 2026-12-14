// Orca: WipeTower2 for all non bbl printers, support all MMU device and toolchanger

#ifndef WipeTower2_
#define WipeTower2_

#include <cmath>
#include <string>
#include <sstream>
#include <utility>
#include <algorithm>
#include <unordered_map>
#include <unordered_set>

#include "libslic3r/Point.hpp"
#include "libslic3r/Polygon.hpp"
#include "ToolOrdering.hpp"
#include "WipeTower.hpp"
namespace Slic3r
{

class WipeTowerWriter2;
class PrintRegionConfig;

class WipeTower2
{
public:
    static const std::string never_skip_tag() { return "_GCODE_WIPE_TOWER_NEVER_SKIP_TAG"; }
	static std::pair<double, double> get_wipe_tower_cone_base(double width, double height, double depth, double angle_deg);
	static std::vector<std::vector<float>> extract_wipe_volumes(const PrintConfig& config);

    
    // Construct ToolChangeResult from current state of WipeTower2 and WipeTowerWriter2.
    // WipeTowerWriter2 is moved from !
    WipeTower::ToolChangeResult construct_tcr(WipeTowerWriter2& writer,
                                   bool priming,
                                   size_t old_tool,
								   bool is_finish,
                                   bool is_contact = false) const;

	// x			-- x coordinates of wipe tower in mm ( left bottom corner )
	// y			-- y coordinates of wipe tower in mm ( left bottom corner )
	// width		-- width of wipe tower in mm ( default 60 mm - leave as it is )
	// wipe_area	-- space available for one toolchange in mm
    WipeTower2(const PrintConfig& config,
	          const PrintRegionConfig& default_region_config,
			  int plate_idx, Vec3d plate_origin,
			  const std::vector<std::vector<float>>& wiping_matrix,
			  size_t initial_tool);


	// Set the extruder properties.
    void set_extruder(size_t idx, const PrintConfig& config);
    // Multi-diameter: restrict the shared tower line width to the nozzles that actually print the tower.
    void set_tower_nozzle_diameter(float diameter);

    // BambuStudio-style block tower mode (model-Z anchored, downward-merged slabs & uniform outer wall).
    void set_use_bambu_blocks(bool enable);
    bool use_bambu_blocks() const { return m_use_bambu_blocks; }
    void set_multi_diameter_print(bool multi_diameter) { m_multi_diameter_print = multi_diameter; }
    void set_per_nozzle_tower_params(bool per_nozzle);
    bool per_nozzle_tower_params() const { return m_per_nozzle_tower_params; }
    void set_foundation_required(bool required) { m_foundation_required = required; }
    void set_tower_grid_reference_nozzle(float nozzle_diameter) { m_tower_grid_reference_nozzle = nozzle_diameter; }
    void set_tower_grid_layer_height(float layer_height) { m_tower_grid_layer_height = layer_height; }
    void set_filament_categories(const std::vector<int> &categories) { m_filament_categories = categories; }
    void set_first_layer_flow_ratio(float flow_ratio) { m_first_layer_flow_ratio = flow_ratio; }

	// Appends into internal structure m_plan containing info about the future wipe tower
	// to be used before building begins. The entries must be added ordered in z.
    void plan_toolchange(float z_par, float layer_height_par, unsigned int old_tool, unsigned int new_tool,
                         float wipe_volume = 0.f, bool has_model_geometry = true);

    // Orca: Local-Z pass toolchange. It is planned into a separate list on the
    // same tower layer so the normal layer toolchange sequence stays untouched.
    void plan_local_z_toolchange(float z_par, float layer_height_par, unsigned int old_tool, unsigned int new_tool,
                                 float wipe_volume = 0.f, bool has_model_geometry = true);

    // Iterates through prepared m_plan, generates ToolChangeResults and appends them to "result".
    // Local-Z pass toolchanges are generated into "local_z_result" (one vector per layer).
    void generate(std::vector<std::vector<WipeTower::ToolChangeResult>> &result,
                  std::vector<std::vector<WipeTower::ToolChangeResult>> &local_z_result);

    float get_depth() const { return m_wipe_tower_depth; }
	std::vector<std::pair<float, float>> get_z_and_depth_pairs() const;
    float get_brim_width() const { return m_wipe_tower_brim_width_real; }
	float get_wipe_tower_height() const { return m_wipe_tower_height; }
    // ORCA: Match WipeTower API used by Print skirt/brim planning.
    // Returned bounding box is in WIPE-TOWER-LOCAL coordinates (before placement on the bed).
    // Computed from the actual first-layer polygon (including brim), like WipeTower::get_bbx().
    BoundingBoxf get_bbx() const {
        if (m_first_layer_bbx.defined)
            return m_first_layer_bbx;
        // Fallback: nominal rectangle (used if generate() hasn't run yet)
        const float brim = m_wipe_tower_brim_width_real;
        return BoundingBoxf(Vec2d(-brim, -brim), Vec2d(double(m_wipe_tower_width) + brim, double(m_wipe_tower_depth) + brim));
    }
    // WT2 doesn't currently compute a rib-origin compensation like WipeTower (m_rib_offset),
    // so expose a zero offset for consistency purposes (to maintain API parity).
    Vec2f get_rib_offset() const { return Vec2f::Zero(); }
    float get_rib_width() const { return m_rib_width; }
    float get_rib_length() const { return m_rib_length; }

	// Switch to a next layer.
	void set_layer(
		// Print height of this layer.
		float print_z,
		// Layer height, used to calculate extrusion the rate.
		float layer_height,
		// Maximum number of tool changes on this layer or the layers below.
		size_t max_tool_changes,
		// Is this the first layer of the print? In that case print the brim first. (OBSOLETE)
		bool /*is_first_layer*/,
		// Is this the last layer of the waste tower?
		bool is_last_layer)
	{
		m_z_pos 				= print_z;
		// The first tower layer must rest on whatever is below it (the bed or the raft), not start
		// one swallowed grid step above it. The plan may contain a leading layer below the first
		// really printed one; stretch the first generated layer down to the already printed height.
		if (m_first_tower_layer && print_z > m_current_height + WT_EPSILON)
			layer_height = print_z - m_current_height;
		m_layer_height			= layer_height;
		m_depth_traversed  = 0.f;
        m_current_layer_finished = false;
        m_prev_layer_had_interface = m_current_layer_has_interface;

		
        // Advance m_layer_info iterator, making sure we got it right
		while (!m_plan.empty() && m_layer_info != m_plan.end() && m_layer_info->z < print_z - WT_EPSILON && m_layer_info+1 != m_plan.end())
			++m_layer_info;
        m_current_layer_has_interface = (m_layer_info != m_plan.end()) && (m_layer_info->toolchanges_depth() > WT_EPSILON);

		//m_current_shape = (! this->is_first_layer() && m_current_shape == SHAPE_NORMAL) ? SHAPE_REVERSED : SHAPE_NORMAL;
        m_current_shape = SHAPE_NORMAL;
		if (m_first_tower_layer || this->is_first_layer()) {
            m_num_layer_changes = 0;
            m_num_tool_changes 	= 0;
        } else
            ++ m_num_layer_changes;
		
		// Calculate extrusion flow from desired line width, nozzle diameter, filament diameter and layer_height:
		m_extrusion_flow = extrusion_flow(layer_height);
	}

	// Return the wipe tower position.
	const Vec2f& 		 position() const { return m_wipe_tower_pos; }
	// Return the wipe tower width.
	float     		 width()    const { return m_wipe_tower_width; }
	// The wipe tower is finished, there should be no more tool changes or wipe tower prints.
	bool 	  		 finished() const { return m_max_color_changes == 0; }

	// Returns gcode to prime the nozzles at the front edge of the print bed.
	std::vector<WipeTower::ToolChangeResult> prime(
		// print_z of the first layer.
		float 						first_layer_height, 
		// Extruder indices, in the order to be primed. The last extruder will later print the wipe tower brim, print brim and the object.
		const std::vector<unsigned int> &tools,
		// If true, the last priming are will be the same as the other priming areas, and the rest of the wipe will be performed inside the wipe tower.
		// If false, the last priming are will be large enough to wipe the last extruder sufficiently.
		bool 						last_wipe_inside_wipe_tower);

	// Returns gcode for a toolchange and a final print head position.
	// On the first layer, extrude a brim around the future wipe tower first.
    WipeTower::ToolChangeResult tool_change(size_t new_tool);

	// Fill the unfilled space with a sparse infill.
	// Call this method only if layer_finished() is false.
	WipeTower::ToolChangeResult finish_layer();

    // One vertical sub-pass of finish_layer(). A multi nozzle diameter tower layer may be thicker than
    // the current tool's nozzle can print in one go; finish_layer() splits it into k passes and
    // concatenates the results.
    WipeTower::ToolChangeResult finish_layer_single();
    WipeTower::ToolChangeResult concat_subpass_tcrs(std::vector<WipeTower::ToolChangeResult> &passes,
                                                    float print_z, float layer_height);

	// Is the current layer finished?
	bool 			 layer_finished() const {
        return m_current_layer_finished;
	}

    std::vector<float> get_used_filament() const { return m_used_filament_length; }
    std::vector<std::pair<float, std::vector<float>>> get_used_filament_until_layer() const { return m_used_filament_length_until_layer; }
    int get_number_of_toolchanges() const { return m_num_tool_changes; }

    // A point where the outer wall is opened for a wipe / interface entry.
    // The gap half width follows the nozzle that actually crosses the wall, not the (possibly much wider)
    // nozzle that prints the wall itself.
    struct WallSkipPoint
    {
        Vec2f pos            = Vec2f::Zero();
        float half_gap       = 0.f;
        bool  contact_portal = false;
    };

    struct FilamentParameters {
        std::string 	    material = "PLA";
        bool                is_soluble = false;
        int  			    temperature = 0;
        int  			    first_layer_temperature = 0;
        int                 interface_print_temperature = 0;
        float               loading_speed = 0.f;
        float               loading_speed_start = 0.f;
        float               unloading_speed = 0.f;
        float               unloading_speed_start = 0.f;
        float               delay = 0.f ;

		float               filament_stamping_loading_speed = 0.f;
		float               filament_stamping_distance = 0.f;

        int                 cooling_moves = 0;
        float               cooling_initial_speed = 0.f;
        float               cooling_final_speed = 0.f;
        float               ramming_line_width_multiplicator = 1.f;
        float               ramming_step_multiplicator = 1.f;
        float               max_e_speed = std::numeric_limits<float>::max();
        std::vector<float>  ramming_speed;
        float               nozzle_diameter;
        float               filament_area;
		bool			    multitool_ramming = false;
		float               multitool_ramming_time = 0.f;
		float               filament_minimal_purge_on_wipe_tower = 0.f;
        float               retract_length;
        float               retract_speed;
        float               wipe_dist = 0.f;
        bool                wipe_enabled = false;
        float               retract_before_wipe = 0.f;
        float               deretract_speed = 0.f;
        float               tower_interface_pre_extrusion_dist = 0.f;
        float               tower_interface_pre_extrusion_length = 0.f;
        float               tower_ironing_area = 4.f;
        float               tower_interface_purge_length = 0.f;
        bool                pressure_advance_enabled = false;
        float               pressure_advance = 0.f;
    };

private:
	enum wipe_shape // A fill-in direction
	{
		SHAPE_NORMAL = 1,
		SHAPE_REVERSED = -1
	};

    const float Width_To_Nozzle_Ratio = 1.25f; // desired line width (oval) in multiples of nozzle diameter - may not be actually neccessary to adjust
    const float WT_EPSILON            = 1e-3f;
    static constexpr float WT_MAX_CHAMFER_WIDTH = 3.f;
    float filament_area() const {
        return m_current_tool < m_filpar.size() ? m_filpar[m_current_tool].filament_area : m_filpar[0].filament_area;
    }
    float filament_area_for(size_t tool) const {
        return tool < m_filpar.size() ? m_filpar[tool].filament_area : m_filpar[0].filament_area;
    }


	bool   m_semm               = true; // Are we using a single extruder multimaterial printer?
	bool   m_enable_filament_ramming = true;
	bool   m_is_mk4mmu3         = false;
    int    m_wipe_tower_filament = 0;   // 1-based config value, 0 means auto
    Vec2f  m_wipe_tower_pos; 			// Left front corner of the wipe tower in mm.
	float  m_wipe_tower_width; 			// Width of the wipe tower.
	float  m_wipe_tower_depth 	= 0.f; 	// Depth of the wipe tower
	float  m_wipe_tower_height  = 0.f;
	float  m_wipe_tower_cone_angle = 0.f;
    float  m_wipe_tower_brim_width      = 0.f; 	// Width of brim (mm) from config
    float  m_wipe_tower_brim_width_real = 0.f; 	// Width of brim (mm) after generation
    BoundingBoxf m_first_layer_bbx;              // Actual first-layer bounding box (incl. brim/ribs)
	float  m_wipe_tower_rotation_angle = 0.f; // Wipe tower rotation angle in degrees (with respect to x axis)
    float  m_internal_rotation  = 0.f;
	float  m_y_shift			= 0.f;  // y shift passed to writer
	float  m_z_pos 				= 0.f;  // Current Z position.
	float  m_layer_height 		= 0.f; 	// Current layer height.
	size_t m_max_color_changes 	= 0; 	// Maximum number of color changes per layer.
    int    m_old_temperature    = -1;   // To keep track of what was the last temp that we set (so we don't issue the command when not neccessary)
    float  m_travel_speed       = 0.f;
    float  m_wipe_speed         = 90.f;
	float  m_infill_speed       = 0.f;
    float  m_wipe_tower_max_purge_speed   = 90.f;
	float  m_perimeter_speed    = 0.f;
    float  m_first_layer_speed  = 0.f;
    size_t m_first_layer_idx    = size_t(-1);
    bool   m_use_gap_wall       = false;
    bool   m_line_ironing       = false;
    bool   m_flat_ironing       = false;
    bool   m_enable_tower_interface_features = false;
    bool   m_enable_tower_interface_cooldown_during_tower = false;
    bool   m_prev_layer_had_interface = false;
    bool   m_current_layer_has_interface = false;

	int m_wall_type;
    bool   m_used_fillet                  = true;
    float  m_rib_width                    = 10;
    float  m_extra_rib_length             = 0;
    float  m_rib_length                   = 0;

    bool   m_enable_arc_fitting           = false;

	// G-code generator parameters.
    float           m_cooling_tube_retraction   = 0.f;
    float           m_cooling_tube_length       = 0.f;
    float           m_parking_pos_retraction    = 0.f;
    float           m_extra_loading_move        = 0.f;
    float           m_bridging                  = 0.f;
    bool            m_no_sparse_layers          = false;
    bool            m_set_extruder_trimpot      = false;
    bool            m_adhesion                  = true;
    GCodeFlavor     m_gcode_flavor;

    // Bed properties
    enum {
        RectangularBed,
        CircularBed,
        CustomBed
    } m_bed_shape;
    float m_bed_width; // width of the bed bounding box
    Vec2f m_bed_bottom_left; // bottom-left corner coordinates (for rectangular beds)
    Polygon m_bed_polygon; // printable area polygon for first-layer brim clipping

    // BambuStudio-style block tower state
    enum class WipeTowerLayerType : unsigned char { Normal, Contact, Solid, Contact_UP };

    struct WipeTowerBlock
    {
        int                             block_id{0};
        int                             filament_adhesiveness_category{0};
        int                             block_key{0};
        std::vector<float>              layer_depths;
        std::vector<float>              finish_depth;
        std::vector<WipeTowerLayerType> layers_type;
        std::vector<float>              layer_heights;
        std::vector<char>               layer_reserved;
        std::vector<int>                layer_fill_filament;
        float                           depth{0.f};
        float                           start_depth{0.f};
        float                           cur_depth{0.f};
        int                             last_filament_change_id{-1};
        int                             last_ramming_id{-1};
    };

    struct BlockDepthInfo
    {
        int   category{-1};
        float depth{0.f};
        float ramming_depth{0.f};
    };

    struct MergeLadderGroup
    {
        int   begin_step{0};
        int   top_step{0};
        int   filament_id{-1};
        float height{0.f};
    };

    struct PlannedBlockFill
    {
        int   filament_id       = -1;
        bool  active            = false;
        bool  deferred          = false;
        bool  use_solid         = false;
        bool  slow_solid        = false;
        bool  use_outside_entry = false;
        int   portal_layers     = 1;
        float fill_height       = 0.f;
    };

    static inline bool is_fine_block_nozzle(float diameter)
    {
        return diameter > 0.f && diameter <= 0.25f;
    }
    // Multi-size printers mix 0.2/0.4/0.6/0.8 mm nozzles in the same print. A 0.4 mm and a 0.8 mm part
    // share neither the extrusion width nor the usable layer height, so they must never share a block (or
    // a block lane): quantise the bore to 0.05 mm and every real nozzle gets its own bucket, while two
    // nozzles of the same diameter still land in the same one.
    static inline float block_bucket_nozzle(float diameter)
    {
        if (diameter <= 0.f)
            return 0.4f; // no nozzle information available: keep the legacy coarse bucket
        return std::round(diameter / 0.05f) * 0.05f;
    }
    // Key layout: [material category: bits 10..] [nozzle bucket in 0.05 mm units: bits 4..9] [lane: bits 0..3].
    // diam_units is clamped to 6 bits (63 * 0.05 = 3.15 mm), lane to 4 bits, and the category occupies every
    // higher bit, so encoding stays reversible for any real print.
    static int encode_block_key(int category, float nozzle_diameter, int lane)
    {
        const int diam_units = std::min(0x3F, int(block_bucket_nozzle(nozzle_diameter) / 0.05f + 0.5f));
        return (std::max(0, category) << 10) | (diam_units << 4) | (lane & 0xF);
    }
    static int decode_block_category(int block_key) { return block_key >> 10; }
    static float decode_block_nozzle(int block_key) { return float((block_key >> 4) & 0x3F) * 0.05f; }

    bool  m_use_bambu_blocks{false};
    bool  is_multi_head_bambu() const { return m_use_bambu_blocks && !m_semm; }
    bool  m_multi_diameter_print{false};
    bool  m_foundation_required{true};
    bool  m_merged_slabs_active{false};
    float m_tower_grid_nozzle_diameter{0.f};
    float m_tower_grid_reference_nozzle{0.f};
    float m_tower_grid_layer_height{0.f};
    float m_first_layer_flow_ratio{1.f};
    float m_extra_spacing{1.f};
    std::vector<int> m_filament_categories;
    std::vector<int> m_effective_filament_categories;

    std::vector<std::vector<BlockDepthInfo>>   m_all_layers_depth;
    std::vector<WipeTowerBlock>                m_wipe_tower_blocks;
    WipeTowerBlock*                            m_cur_block{nullptr};
    size_t                                     m_cur_layer_id{0};
    std::vector<std::unordered_map<int, int>>  m_lane_assignment;
    std::vector<std::unordered_map<int, float>> m_block_slab_height;
    std::vector<std::unordered_set<int>>       m_reserved_blocks;
    std::vector<float>                         m_layer_slab_height;
    std::vector<char>                          m_layer_skipped;
    std::vector<int>                           m_wall_filament;
    std::vector<float>                         m_wall_slab_height;
    std::vector<char>                          m_wall_reserved;
    // Per plan layer: index of the wall-printing layer sequence (phase), -1 when the layer prints no wall.
    std::vector<int>                           m_wall_layer_step;
    // Per plan layer: the unique wall-printing layer whose slab covers this layer's top Z.
    std::vector<int>                           m_layer_to_wall_layer;
    // Per plan layer: index among the layers that are really printed (skipped layers excluded).
    std::vector<int>                           m_layer_printed_step;
    std::vector<std::vector<WallSkipPoint>>    m_wall_skip_points;
    std::vector<std::unordered_map<int, PlannedBlockFill>> m_planned_block_fills;
    // Per layer, per toolchange (for_each_layer_tc order): 1 when the layer's outer wall has already been
    // printed when this toolchange runs. Only those toolchanges can actually hit the wall.
    std::vector<std::vector<uint8_t>>          m_tc_after_wall;
    // Index of the toolchange currently being generated inside its layer.
    size_t                                     m_cur_tc_seq = 0;

	float m_perimeter_width = 0.4f * Width_To_Nozzle_Ratio; // Width of an extrusion line, also a perimeter spacing for 100% infill.
	// Smallest nozzle printing the tower. Mixed nozzle diameters share one tower wall width that every
	// nozzle can actually lay down; any line wider than the narrowest nozzle would be unprintable there.
	float m_min_nozzle_diameter = 0.f;
	float m_max_nozzle_diameter = 0.f;
	float m_extrusion_flow = 0.038f; //0.029f;// Extrusion flow is derived from m_perimeter_width, layer height and filament diameter.

    // Multi nozzle diameter: the tower keeps the shared width of the narrowest nozzle (all tools can lay
    // that bead down) and splits a too-thick tower layer into vertical sub-passes per tool. The shell is
    // therefore inherently equal for every nozzle.
    float m_plan_perimeter_width = 0.f;
    // Absolute Z shift of the emitted G-code (the sub-pass Z moves have to match the rest of the G-code).
    float m_z_offset = 0.f;
    // True when the participating nozzles do not share one diameter. The depth post-pass in generate()
    // measures one full layer of extrusions and is not sub-pass aware, so it is skipped in that case.
    bool  m_mixed_diameter = false;
    bool  m_per_nozzle_tower_params = false;
    // Sub-pass state of the tower layer currently being generated.
    int   m_subpass_index = 0;
    int   m_subpass_count = 1;
    float m_layer_top_z   = 0.f;

	// Extruder specific parameters.
    std::vector<FilamentParameters> m_filpar;
    // First appearance of a tool on the tower: toolchangers do not run a filament load (no E10), so the
    // first wipe line gets a small extra extrusion to fill the cavity left by oozing during preheat.
    std::vector<unsigned char>      m_tool_appeared;
    std::vector<unsigned char>      m_used_tools_in_plan;

    // -- Multi nozzle diameter tool helpers ------------------------------------------------
    float tool_nozzle_diameter(size_t tool) const
    {
        return tool < m_filpar.size() && m_filpar[tool].nozzle_diameter > WT_EPSILON ? m_filpar[tool].nozzle_diameter : 0.4f;
    }
    float tower_line_width_for_diameter(float diameter) const;
    float tool_line_width(size_t tool) const { return tower_line_width_for_diameter(tool_nozzle_diameter(tool)); }
    float capped_wall_grid_width(size_t tool) const;
    float tool_min_layer_height(size_t tool) const { return 0.20f * tool_nozzle_diameter(tool); }
    float tool_max_layer_height(size_t tool) const { return 0.70f * tool_nozzle_diameter(tool); }
    float tool_extrusion_flow(size_t tool, float layer_height) const
    {
        if (tool >= m_filpar.size() || m_filpar[tool].filament_area <= WT_EPSILON)
            return 0.f;
        const float width = tool_line_width(tool);
        return layer_height * (width - layer_height * (1.f - float(M_PI) / 4.f)) / m_filpar[tool].filament_area;
    }
    // Flow of a bead of the shared (narrowest nozzle) tower width. Type2 prints every tool with this width,
    // so the strip depth planned by make_toolchange() matches what the generator consumes.
    float plan_extrusion_flow(float layer_height) const
    {
        if (m_perimeter_width <= WT_EPSILON || filament_area() <= WT_EPSILON)
            return 0.f;
        return layer_height * (m_perimeter_width - layer_height * (1.f - float(M_PI) / 4.f)) / filament_area();
    }
    int tool_subpass_count(size_t tool, float layer_height) const
    {
        const float h_max = tool_max_layer_height(tool);
        if (h_max <= WT_EPSILON || layer_height <= h_max + WT_EPSILON)
            return 1;
        return std::max(1, int(std::ceil(layer_height / h_max - WT_EPSILON)));
    }
    bool subpass_is_last() const { return m_subpass_index + 1 >= m_subpass_count; }
    // Shared tower line width used for planning and generation (the widest participating nozzle).
    float plan_width() const { return std::max(m_plan_perimeter_width, m_perimeter_width); }
    float outer_wall_half_width() const { return 0.5f * plan_width(); }
    float outer_wall_width_for_plan_layer(int layer_id, float slab_h) const;
    float outer_wall_width_for_z_span(float z_bot, float z_top) const;
    float bucket_max_nozzle_diameter(int block_key) const;
    float bucket_min_nozzle_diameter(int block_key) const;
    float block_line_width(int block_key) const
    {
        const float diam = bucket_max_nozzle_diameter(block_key);
        return diam > WT_EPSILON ? tower_line_width_for_diameter(diam) : m_perimeter_width;
    }
    float bambu_wipe_eff_width(size_t tool, bool first_layer) const
    {
        return tool_line_width(tool) * (first_layer ? std::max(1.f, m_extra_flow) : 1.f);
    }
    static constexpr float WT_BAMBU_WIPE_START_INSET = 4.f;
    static int bambu_wipe_line_count(float wipe_len, float usable_width)
    {
        if (wipe_len <= 1e-3f)
            return 0;
        const float w = std::max(1.f, usable_width);
        return std::max(1, int(std::ceil((wipe_len + WT_BAMBU_WIPE_START_INSET) / w - 1e-4f)));
    }
    static float strip_envelope_depth(int line_count, float dy, float eff_line_width)
    {
        return line_count <= 0 ? 0.f : float(line_count - 1) * dy + eff_line_width;
    }
    // Minimum X inset from the outer-wall centerline (X = 0 / X = m_wipe_tower_width) so an inner
    // extrusion of width `tool_width` never invades a wider outer wall.
    float inner_box_x_inset(float tool_width, float outer_wall_w = -1.f) const {
        if (m_use_bambu_blocks && !m_semm) {
            const float ow = (outer_wall_w > 0.f) ? outer_wall_w : plan_width();
            return 0.5f * ow + 0.5f * tool_width;
        }
        return std::max(tool_width, 0.5f * plan_width() + 0.5f * tool_width);
    }

	// State of the wipe tower generator.
	unsigned int m_num_layer_changes = 0; // Layer change counter for the output statistics.
	unsigned int m_num_tool_changes  = 0; // Tool change change counter for the output statistics.
	// Multi-diameter grid layers swallowed by the first band can create a tower plan entry below the
	// first really printed layer. The generator then starts on plan entry 1 and no longer recognizes
	// its first layer, which used to leave a thin, sparse tower base. This flag makes the first layer
	// that is actually generated span from the bed and use the first-layer solid infill.
	bool         m_first_tower_layer = true;

	// A fill-in direction (positive Y, negative Y) alternates with each layer.
	wipe_shape   	m_current_shape = SHAPE_NORMAL;
    size_t 	m_current_tool  = 0;
    const std::vector<std::vector<float>> wipe_volumes;

	float           m_depth_traversed = 0.f; // Current y position at the wipe tower.
    bool            m_current_layer_finished = false;
	bool 			m_left_to_right   = true;
	float			m_extra_flow      = 1.f;
	float			m_extra_spacing_wipe    = 1.f;
	float			m_extra_spacing_ramming = 1.f;
	float           m_prime_tower_infill_gap = 1.5f;
	float           m_prime_tower_line_width = 0.f;
    float           m_wipe_tower_ramming_width_ratio = 1.f;
    bool            m_wipe_tower_enable_pressure_advance = false;
    bool            m_wipe_tower_follow_filament_pressure_advance = false;
    float           m_wipe_tower_ramming_pressure_advance = 0.02f;

    bool is_first_layer() const { return size_t(m_layer_info - m_plan.begin()) == m_first_layer_idx; }
    // The plan may contain a swallowed grid layer below the first really printed tower layer, so
    // is_first_layer() alone is false during the actual first layer. All first-layer behaviour
    // (speed, spacing, temperatures, fan) has to use this combined test.
    bool is_effective_first_layer() const { return m_first_tower_layer || is_first_layer(); }

    // Blocked-tower wipe Y-spacing: for coarse nozzles (>= 0.6 mm), never let extra spacing open air gaps
    // wider than the bonded rounded-rectangle pitch so adjacent purge lines fuse cleanly instead of hanging loose.
    float blocked_wipe_y_spacing(size_t tool, float layer_height, bool first_layer) const
    {
        const float w      = tool_line_width(tool);
        const float line_w = w * m_extra_flow;
        if (first_layer) {
            float dy = m_extra_flow * w;
            if (tool_nozzle_diameter(tool) >= 0.55f) {
                const float bonded = std::max(0.55f * line_w, line_w - layer_height * float(1. - M_PI_4));
                dy = std::min(dy, bonded);
            }
            return dy;
        }
        if (!m_semm) {
            // Multi-head layers >= 2: space priming lines by prime_tower_infill_gap (default 150%)
            // so the priming lines themselves act as the sparse tower skeleton (BambuStudio model).
            const float gap_ratio = std::max(m_prime_tower_infill_gap, m_extra_spacing_wipe);
            return gap_ratio * w;
        }
        float dy = m_extra_spacing_wipe * w;
        if (tool_nozzle_diameter(tool) >= 0.55f) {
            const float bonded = std::max(0.55f * line_w, line_w - layer_height * float(1. - M_PI_4));
            dy = std::min(dy, bonded);
        }
        return dy;
    }

	// Calculates extrusion flow needed to produce required line width for given layer height
	float extrusion_flow(float layer_height = -1.f) const	// negative layer_height - return current m_extrusion_flow
	{
		if ( layer_height < 0 )
			return m_extrusion_flow;
		return layer_height * ( m_perimeter_width - layer_height * (1.f-float(M_PI)/4.f)) / filament_area();
	}
    float extrusion_spacing_for(float layer_height, float line_width) const
    {
        return line_width - layer_height * (1.f - float(M_PI) / 4.f);
    }
    float extrusion_flow_for(size_t tool, float layer_height, float line_width) const
    {
        const float area = filament_area_for(tool);
        if (area <= WT_EPSILON)
            return 0.f;
        return layer_height * extrusion_spacing_for(layer_height, line_width) / area;
    }


	// Calculates depth for all layers and propagates them downwards
	void plan_tower();
    void plan_tower_bambu();
    void generate_bambu(std::vector<std::vector<WipeTower::ToolChangeResult>> &result,
                        std::vector<std::vector<WipeTower::ToolChangeResult>> &local_z_result);

    // Goes through m_plan, calculates border and finish_layer extrusions and subtracts them from last wipe
    void save_on_last_wipe();

    // to store information about tool changes for a given layer
	struct WipeTowerInfo{
		struct ToolChange {
            size_t old_tool;
            size_t new_tool;
			float required_depth;
            float ramming_depth;
            float wiping_depth;
            float first_wipe_line;
            float wipe_volume;
			float wipe_volume_total;
            ToolChange(size_t old, size_t newtool, float depth=0.f, float ramming_depth=0.f, float fwl=0.f, float wv=0.f, float wd=-1.f)
            : old_tool{old}, new_tool{newtool}, required_depth{depth}, ramming_depth{ramming_depth},
              wiping_depth{wd >= 0.f ? wd : std::max(0.f, depth - ramming_depth)},
              first_wipe_line{fwl}, wipe_volume{wv}, wipe_volume_total{wv} {}
		};
		float z;		// z position of the layer
		float height;	// layer height
		float depth;	// depth of the layer based on all layers above
        float extra_spacing = 1.f;
        bool  extruder_fill = true;
        bool  has_model_geometry = false;
		float toolchanges_depth() const
        {
            float sum = 0.f;
            for (const auto &a : tool_changes)
                sum += a.required_depth;
            for (const auto &a : local_z_tool_changes)
                sum += a.required_depth;
            return sum;
        }

		std::vector<ToolChange> tool_changes;
        // Orca: Local-Z pass toolchanges for this nominal layer.
        std::vector<ToolChange> local_z_tool_changes;

        size_t last_new_tool() const
        {
            if (!tool_changes.empty())
                return tool_changes.back().new_tool;
            if (!local_z_tool_changes.empty())
                return local_z_tool_changes.back().new_tool;
            return 0;
        }
        size_t first_old_tool() const
        {
            if (!local_z_tool_changes.empty())
                return local_z_tool_changes.front().old_tool;
            if (!tool_changes.empty())
                return tool_changes.front().old_tool;
            return 0;
        }

		WipeTowerInfo(float z_par, float layer_height_par)
			: z{z_par}, height{layer_height_par}, depth{0} {}
	};

	std::vector<WipeTowerInfo> m_plan; 	// Stores information about all layers and toolchanges for the future wipe tower (filled by plan_toolchange(...))
	std::vector<WipeTowerInfo>::iterator m_layer_info = m_plan.end();

	// This sums height of all extruded layers, not counting the layers which
	// will be later removed when the "no_sparse_layers" is used.
	float m_current_height = 0.f;

    // Stores information about used filament length per extruder:
    std::vector<float> m_used_filament_length;
	std::vector<std::pair<float, std::vector<float>>> m_used_filament_length_until_layer;

    // Return index of first toolchange that switches to non-soluble extruder
    // ot -1 if there is no such toolchange.
    int first_toolchange_to_nonsoluble(
            const std::vector<WipeTowerInfo::ToolChange>& tool_changes) const;

    // Orca: shared depth/volume calculation for normal and Local-Z toolchanges.
    WipeTowerInfo::ToolChange make_toolchange(unsigned int old_tool, unsigned int new_tool,
                                              float layer_height_par, float wipe_volume);
    WipeTowerInfo::ToolChange make_toolchange_bambu(unsigned int old_tool, unsigned int new_tool,
                                                    float layer_height_par, float wipe_volume,
                                                    int layer_id, float extra_spacing = 1.f) const;

    // BambuStudio-style block tower helpers
    bool  tool_has_ramming(size_t tool) const;
    bool  is_tpu_filament(int filament_id) const;
    bool  is_petg_filament(int filament_id) const;
    int   get_filament_category(int filament_id) const;
    void  build_effective_filament_categories();
    int   get_block_key(int filament_id, int layer_id) const;
    // Land-lane key: a block is identified by (material category, quantised nozzle diameter) only.
    int   get_gap_key(int filament_id) const
    {
        const float d = tool_nozzle_diameter(size_t(std::max(0, filament_id)));
        return encode_block_key(get_filament_category(filament_id), d, 0);
    }
    // True when the filament belongs to the same (category, nozzle) bucket as the block. A block must never
    // mix materials or nozzle diameters: their layer-height windows and line widths are incompatible.
    bool  same_block_bucket(int filament_id, int block_key) const
    {
        if (filament_id < 0 || get_filament_category(filament_id) != decode_block_category(block_key))
            return false;
        const float d = tool_nozzle_diameter(size_t(filament_id));
        return std::abs(block_bucket_nozzle(d) - decode_block_nozzle(block_key)) < WT_EPSILON;
    }
    WipeTowerBlock *get_block_by_category(int block_key, bool create);
    void  add_depth_to_block(int filament_id, int block_key, float depth, bool is_ramming = false);
    void  reset_block_status();
    bool  layer_is_skipped(int layer_id) const;
    float layer_slab_height(int layer_id, float fallback) const;
    float slab_height_for(int filament_id, int layer_id, float fallback) const;
    int   first_printed_layer_idx() const;
    double tower_bed_z() const;
    bool  is_first_layer_for_slab(float slab_height) const;
    bool  merged_fill_active() const;
    int   loaded_filament(int layer_id) const;
    float band_fill_depth(const WipeTowerBlock &block, int layer_id) const;
    float min_layer_height_for_filament(int filament_id) const;
    float max_layer_height_for_filament(int filament_id) const;
    bool  filament_can_print_height(int filament_id, float height) const;
    size_t preferred_band_size_for_filament(int filament_id) const;
    float preferred_height_for_filament(int filament_id) const;
    bool  absorb_run_into_next_layer(int run_begin, int run_end);
    void  plan_tower_ladder();
    void  plan_merged_slabs();
    void  collect_printed_steps(std::vector<int> &printed) const;
    void  collect_tower_visitors(const std::vector<int> &printed, std::vector<std::vector<int>> &visitors) const;
    bool  plan_band_merge_ladder(const std::vector<int> &printed, int first_step, int last_step, double bottom_z,
                                  const std::vector<std::vector<int>> &visitors, const std::vector<char> &reservable,
                                  const std::vector<char> &can_merge_top, std::vector<MergeLadderGroup> &groups,
                                  float preferred_height = 0.f, bool prefer_max_height = false,
                                  float height_ceiling = 0.f) const;
    void  fold_thin_ladder_groups(const std::vector<std::vector<int>> &visitors, const std::vector<char> &reservable,
                                  const std::vector<char> &can_merge_top, std::vector<MergeLadderGroup> &groups,
                                  float height_ceiling = 0.f) const;
    void  generate_wipe_tower_blocks(bool add_solid_flag);
    void  update_all_layer_depth(float wipe_tower_depth);
    void  plan_merged_block_fill();
    void  plan_merged_outer_wall();
    void  audit_merged_slabs() const;
    bool  can_print_base_layers(int filament_id) const;
    int   get_wall_filament_for_all_layer() const;
    int   get_wall_filament_for_layer(const WipeTowerInfo &layer, int layer_id, int wall_filament) const;
    int   get_skeleton_filament_for_block(const WipeTowerBlock &block, int wall_filament) const;
    int   same_category_filler(const WipeTowerInfo &layer, int block_key) const;
    int   block_fill_filament_base(const WipeTowerInfo &layer, int layer_id, const WipeTowerBlock &block, int wall_filament,
                                   int prev_fill_cat = -1) const;
    int   get_block_fill_filament(const WipeTowerInfo &layer, int layer_id, const WipeTowerBlock &block, int wall_filament,
                                  int prev_fill_cat = -1) const;
    float wipe_y_spacing_bambu(size_t tool, float layer_height, bool first_layer, bool solid_toolchange, float extra_spacing = 1.f) const;
    WipeTower::box_coordinates align_perimeter(const WipeTower::box_coordinates &perimeter_box) const;
    int   brim_chamfer_loops_num(float layer_height, bool first_layer, int dist_to_first, float line_width) const;
    WipeTower::ToolChangeResult tool_change_bambu(size_t new_tool, bool solid_tc = false, bool solid_ram = false,
                                                  const WipeTowerInfo::ToolChange *tc_ptr = nullptr);
    WipeTower::ToolChangeResult finish_layer_bambu(bool extrude_perimeter, bool extrude_fill, bool extrude_fill_wall,
                                                   float wall_height, bool wall_reserved);
    WipeTower::ToolChangeResult finish_block_bambu(const WipeTowerBlock &block, int filament_id, bool extrude_fill,
                                                   float fill_height_override = 0.f);
    WipeTower::ToolChangeResult finish_block_solid_bambu(const WipeTowerBlock &block, int filament_id, bool extrude_fill,
                                                         WipeTowerLayerType layer_type, bool force_outside_entry = false,
                                                         bool force_slow = false);
    void plan_bambu_block_fills(int wall_filament);
    WipeTower::ToolChangeResult merge_tcr_bambu(WipeTower::ToolChangeResult &first, WipeTower::ToolChangeResult &second, bool direct_to_outer_wall = false) const;
    struct BambuWipeEntry
    {
        Vec2f start_pos         = Vec2f::Zero();
        float entry_y           = 0.f;
        float wall_x            = 0.f;
        bool  is_left           = true;
        bool  from_top          = false;
        bool  use_outside_entry = false;
        bool  is_outside_tower  = false;
    };
    float          effective_wall_depth_for_layer(int layer_id) const;
    Polygon        build_reference_outer_wall_polygon(float wipe_tower_depth) const;
    float          outer_wall_x_at_y(float y, bool is_left, float wipe_tower_depth) const;
    BambuWipeEntry resolve_bambu_wipe_entry(size_t tool, float slab_height,
                                            const WipeTower::box_coordinates &cleaning_box,
                                            float wipe_length, bool solid_toolchange,
                                            size_t old_tool = size_t(-1)) const;
    BambuWipeEntry resolve_bambu_solid_block_entry(size_t tool, float left_x, float right_x,
                                                   float y_bot, float y_top, bool do_interface) const;
    bool  is_dissimilar_material_tc(size_t old_tool, size_t new_tool) const;
    float outside_entry_pre_dist(size_t tool) const;
    bool  should_use_outside_entry(size_t old_tool, size_t new_tool, bool solid_tc, bool first_layer) const;
    Vec2f get_next_pos_bambu(size_t tool, float slab_height, const WipeTower::box_coordinates &cleaning_box,
                             float wipe_length, bool solid_toolchange, size_t old_tool = size_t(-1)) const;
    Vec2f offset_pos_outside_tower(const Vec2f &pos, float pre_dist) const;
    void  get_all_wall_skip_points(int wall_filament);
    // Outer-wall entry phase shared by gap carving, wipe start, line ironing and solid-block grids.
    struct WallEntryDir
    {
        bool is_left  = true;   // wall entry on the X = 0 side, otherwise on X = m_wipe_tower_width
        bool from_top = false;  // start the wipe at the top of the cleaning box and sweep down
    };
    void          build_wall_layer_mapping();
    WallEntryDir  get_wall_entry_dir(int layer_id) const;
    bool          has_active_wall_gap(int layer_id, float y, bool is_left) const;
    // Mirrors the exact finish_layer_bambu() mounting order in generate_bambu().
    void          build_toolchange_wall_timing(int wall_filament);
    bool          tc_after_wall(int layer_id, size_t tc_seq) const {
        return layer_id >= 0 && size_t(layer_id) < m_tc_after_wall.size() && tc_seq < m_tc_after_wall[layer_id].size() &&
               m_tc_after_wall[layer_id][tc_seq] != 0;
    }
    bool          can_use_gap_edge_entry(int layer_id, size_t tc_seq, float y, bool is_left) const;
    bool  compute_solid_block_grid(const WipeTowerBlock &block, int layer_id, int filament_id,
                                   float cur_depth, float planned_depth, float &out_extrusion_height,
                                   float &out_y_first, float &out_spacing, int &out_n,
                                   bool tight_interface_spacing = true) const;
    void  toolchange_wipe_bambu(WipeTowerWriter2 &writer, const WipeTower::box_coordinates &cleaning_box, float wipe_length,
                                bool solid_toolchange, bool interface_layer, float extra_extrusion_mm,
                                const BambuWipeEntry *entry_ptr = nullptr);
    void  emit_fill_box_grid_bambu(WipeTowerWriter2 &writer, const WipeTower::box_coordinates &path_box,
                                    float fill_width, float capped_width, float block_nozzle_diameter,
                                    float slab_height, float feedrate, bool first_layer,
                                    bool extrude_fill_wall, bool extrude_fill, bool solid_infill,
                                    float retract_length, float retract_speed, float travel_speed,
                                    std::vector<Vec2f> &finish_rect_wipe_path) const;
    float calc_tower_feedrate_bambu(size_t tool, float flow, bool first_layer, bool is_wall = false) const;
    std::pair<float, float> block_front_back_offsets() const;
    // Set while generating a Local-Z pass toolchange so tool_change() uses its
    // reserved depth instead of searching the normal layer sequence.
    const WipeTowerInfo::ToolChange *m_active_local_z_tool_change { nullptr };

	void toolchange_Unload(
		WipeTowerWriter2 &writer,
		const WipeTower::box_coordinates  &cleaning_box, 
		const std::string&	 	current_material,
		const int 				old_temperature,
		const int 				new_temperature);

    bool ramming_moves_enabled() const;
    float ramming_line_width() const;
    void set_ramming_pressure_advance(WipeTowerWriter2 &writer);

	void toolchange_Change(
		WipeTowerWriter2 &writer,
        const size_t		new_tool,
		const std::string& 		new_material,
        const Vec2f        *override_xy_after_change = nullptr);
	
	void toolchange_Load(
		WipeTowerWriter2 &writer,
		const WipeTower::box_coordinates  &cleaning_box);
	
	void toolchange_Wipe(
		WipeTowerWriter2 &writer,
		const WipeTower::box_coordinates  &cleaning_box,
		float wipe_volume,
        bool interface_layer,
        float extra_extrusion_mm = 0.f);

    // Retract (while wiping back over the last purge row) before the planner queue is flushed
    // with G4 S0 at the end of a toolchange. Returns the retracted length and records it in
    // ToolChangeResult::end_retracted so the outer G-code generator can synchronize itself.
    float retract_at_toolchange_end(
        WipeTowerWriter2 &writer,
        const WipeTower::box_coordinates &cleaning_box,
        size_t tool);


    Polygon generate_support_rib_wall(WipeTowerWriter2&                 writer,
                                      const WipeTower::box_coordinates& wt_box,
                                      double                 feedrate,
                                      bool                   first_layer,
                                      bool                   rib_wall,
                                      bool                   extrude_perimeter,
                                      bool                   skip_points,
                                      bool                   snap_initial_pos = false);

    Polygon generate_support_cone_wall(
        WipeTowerWriter2& writer, 
		const WipeTower::box_coordinates& wt_box, 
		double feedrate, 
		bool infill_cone, 
		float spacing,
        bool snap_initial_pos = false);

    Polygon generate_rib_polygon(const WipeTower::box_coordinates& wt_box) const;
};




} // namespace Slic3r

#endif // slic3r_GCode_WipeTower_hpp_ 
