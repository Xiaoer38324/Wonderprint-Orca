export interface GcodeBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  minBottomZ: number;
}

export interface ParsedGcodeData {
  /** Tightly packed [x1, y1, z1, x2, y2, z2, ...] in slicer coordinate space (mm, Z-up) */
  positions: Float32Array;
  /** Tightly packed [width, height, ...] per segment (mm) */
  dimensions: Float32Array;
  /** Filament/tool color index per segment */
  colorIndices: Uint16Array;
  /** 0 = internal infill / support / wipe tower / brim, 1 = visible side wall, 2 = visible horizontal top/bottom/bridge surface, 3 = inner wall shell */
  flags: Uint8Array;
  /** Matched backing inner-wall / solid-infill filament color index per segment (0xFFFF = no backing) */
  backingColorIndices: Uint16Array;
  /** Volumetric extrusion flow rate (mm^3/s) per segment */
  flowRates: Float32Array;
  /** Bitmask per segment: 1 = path start / Z-seam start, 2 = path end / Z-seam end, 4 = post-toolchange */
  seamFlags: Uint8Array;
  /** Discrete 0-based layer index per segment */
  layerIndices: Uint16Array;
  flowStats: { minFlow: number; maxFlow: number; medianFlow: number };
  segmentCount: number;
  outerCount: number;
  layerCount: number;
  filamentColors: string[];
  bounds: GcodeBounds;
  parseTimeMs: number;
  fileName: string;
  hasTypeComments: boolean;
  defaultLineWidth: number;
  defaultLayerHeight: number;
}

export interface WorkerParseRequest {
  id: number;
  text: string;
  fileName: string;
  /** 按物体拆分解析（多盘 3D 装配模式）；缺省 false 时完全沿用原有单 G-code 解析逻辑 */
  splitByObject?: boolean;
}

export interface WorkerParseResponse {
  id: number;
  ok: true;
  data: ParsedGcodeData;
}

export interface WorkerParseError {
  id: number;
  ok: false;
  error: string;
}

/** 多盘装配会话初始化配置（由切片端 C++ 传入） */
export interface AssemblySessionConfig {
  sessionId: string;
  totalPlates: number;
  projectName?: string;
  language?: string;
  filamentColors?: string[];
  filamentTds?: Array<number | null>;
}

/** 单个盘的 G-code 载荷 */
export interface AssemblyPlatePayload {
  sessionId: string;
  /** 1-based plater_id，对应 model_settings.config 中 <plate> 的 plater_id */
  plateIndex: number;
  gcodeUrl: string;
  metaUrl?: string;
  /** 该盘在多盘画布中的热床原点 [ox, oy] (mm)；未提供时后端走兜底推算 */
  plateOrigin?: [number, number];
  fileName?: string;
}

/** 装配所需的两个 XML 文本地址 */
export interface AssemblyMetadataPayload {
  sessionId: string;
  modelXmlUrl: string;
  settingsXmlUrl: string;
}

/** Worker 按物体拆分后的单个物体解析结果 */
export interface ParsedPlateObject {
  rawName: string;
  identifyId?: string;
  instanceId?: number;
  data: ParsedGcodeData;
}

/** 按物体拆分模式下的 Worker 响应 */
export interface WorkerParseAssemblyPlateResponse {
  id: number;
  ok: true;
  objects: ParsedPlateObject[];
}

export type HdriPresetId = 'studio' | 'daylight' | 'warm';

export type MaterialGroupId = 'pla' | 'engineering' | 'composite';

export type MaterialPresetId =
  | 'pla'
  | 'matte_pla'
  | 'silk_pla'
  | 'translucent_pla'
  | 'petg'
  | 'abs'
  | 'asa'
  | 'tpu'
  | 'pa_nylon'
  | 'pc'
  | 'cf_filled'
  | 'wood_pla';

export type ViewingDistancePreset = 'free' | '30cm' | '50cm' | '1m';

export type TdMode = 'off' | 'normal_pla' | 'translucent_pla' | 'custom';

export interface RenderSettings {
  showAllStructures: boolean;
  materialPreset: MaterialPresetId;
  tdMode: TdMode;
  filamentTds: number[];
  enableMicroJitter: boolean;
  enableZSeam: boolean;
  flowGlossStrength: number;
  grooveAoStrength: number;
  cavityBounceStrength: number;
  tdCouplingScale: number;
  exposure: number;
  enableGtaoOnRender: boolean;
  hdriPreset: HdriPresetId;
  hdriRotationDeg: number;
  showHdriBackground: boolean;
  liveRealisticPreview: boolean;
  keyLightAzimuthDeg: number;
  keyLightElevationDeg: number;
  viewingDistance: ViewingDistancePreset;
  ppi: number;
}

export interface ViewingTelemetry {
  preset: ViewingDistancePreset;
  distanceMm: number;
  fovDeg: number;
  screenHeightMm: number;
  apparentCoveragePct: number;
}

export interface ViewportStats {
  sizeXMm: number;
  sizeYMm: number;
  sizeZMm: number;
  totalSegments: number;
  visibleSegments: number;
  triangleCount: number;
  parseTimeMs: number;
  buildTimeMs: number;
  lastFrameMs: number;
  viewing: ViewingTelemetry;
  hdriFallbackActive: boolean;
}

export interface RenderResult {
  /** 'raster' = the original 2× supersampled render; 'pathtrace' = offline path traced result */
  renderMode: 'raster' | 'pathtrace';
  /** Actual completed SPP for a path traced result (may be lower than target after early stop). */
  pathTraceSpp?: number;
  /** Target SPP selected when the path trace session started. */
  pathTraceTargetSpp?: number;
  beforeDataUrl: string;
  afterDataUrl: string;
  width: number;
  height: number;
  supersampleWidth: number;
  supersampleHeight: number;
  renderTimeMs: number;
  usedFallbackHdri: boolean;
  hdriPreset: HdriPresetId;
  materialPreset: MaterialPresetId;
  tdMode: TdMode;
  tdSummary: string;
  usedGtao: boolean;
  viewing: ViewingTelemetry;
}

export interface GRenderMeta {
  fileName?: string;
  filamentColors?: string[];
  filamentTds?: Array<number | null>;
  nozzleDiameter?: number;
  nozzleDiameters?: number[];
  layerHeight?: number;
  plateIndex?: number;
  source?: string;
  language?: string;
}

export interface GRenderBridgeApi {
  /**
   * Set to true only by the real embedded implementation after every bridge method exists.
   * The Wonderprint-Orca assembly dispatcher polls for this flag before sending multi-plate jobs;
   * without it it waits ~60 seconds before falling back to calling the bridge anyway.
   */
  readonly __grenderReady?: boolean;
  load(gcodeUrl: string, metaUrl?: string): Promise<void>;
  clear(): void;
  setActive(active: boolean): void;
  setLanguage(lang: string): void;
  dispose(): void;
  beginAssemblySession(config: AssemblySessionConfig): void;
  pushAssemblyPlate(payload: AssemblyPlatePayload): Promise<void>;
  pushAssemblyMetadata(payload: AssemblyMetadataPayload): Promise<void>;
  commitAssemblySession(sessionId: string): Promise<void>;
}

declare global {
  interface Window {
    GRenderBridge?: GRenderBridgeApi;
  }
}
