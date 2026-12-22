import type {
  ParsedGcodeData,
  ParsedPlateObject,
  WorkerParseAssemblyPlateResponse,
  WorkerParseRequest,
  WorkerParseResponse,
  WorkerParseError,
} from '../types';

const DEFAULT_PALETTE = [
  '#2D68B8',
  '#F2EFE9',
  '#E55934',
  '#E9B44C',
  '#3CA370',
  '#8C5AE2',
  '#38BDF8',
  '#EC4899',
];

const SIDE_WALL_TYPES = new Set([
  'outer wall',
  'external perimeter',
  'overhang wall',
  'overhang perimeter',
  'wall-outer',
]);

const HORIZONTAL_SURFACE_TYPES = new Set([
  'top surface',
  'top solid infill',
  'bottom surface',
  'bottom solid infill',
  'bridge',
  'bridge infill',
  'ironing',
  'skin',
]);

const INNER_WALL_TYPES = new Set([
  'inner wall',
  'perimeter',
  'wall inner',
]);

const INTERNAL_SOLID_TYPES = new Set([
  'internal solid infill',
  'solid infill',
  'gap infill',
  'internal bridge',
]);

const INTERNAL_TYPES = new Set([
  'sparse infill',
  'infill',
  'support',
  'support interface',
  'support transition',
  'support material',
  'support material interface',
  'prime tower',
  'wipe tower',
  'skirt',
  'brim',
  'skirt/brim',
  'custom',
  'fill',
]);

// 多盘拼接时强制过滤的辅助结构（避免把每盘的擦拭塔/裙边/支撑粘到模型上）
const AUXILIARY_TYPE_NAMES = new Set([
  'wipe tower',
  'prime tower',
  'skirt',
  'brim',
  'skirt brim',
  'support',
  'support interface',
  'support transition',
  'support material',
  'support material interface',
]);

function classifyType(rawType: string): { flag: 0 | 1 | 2 | 3; backingPrio: 0 | 1 | 2; auxiliary: boolean } {
  const norm = rawType.trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ');
  const auxiliary =
    AUXILIARY_TYPE_NAMES.has(norm) ||
    norm.startsWith('support ') ||
    norm === 'support';
  if (SIDE_WALL_TYPES.has(norm)) return { flag: 1, backingPrio: 0, auxiliary };
  if (HORIZONTAL_SURFACE_TYPES.has(norm)) return { flag: 2, backingPrio: 0, auxiliary };
  if (INNER_WALL_TYPES.has(norm)) return { flag: 3, backingPrio: 1, auxiliary };
  if (INTERNAL_SOLID_TYPES.has(norm)) return { flag: 0, backingPrio: 2, auxiliary };
  if (INTERNAL_TYPES.has(norm)) return { flag: 0, backingPrio: 0, auxiliary };
  if (norm.includes('top') || norm.includes('bottom') || norm.includes('bridge')) {
    return { flag: 2, backingPrio: 0, auxiliary };
  }
  if (norm.includes('outer') || norm.includes('external') || norm.includes('overhang')) {
    return { flag: 1, backingPrio: 0, auxiliary };
  }
  if (norm.includes('inner')) {
    return { flag: 3, backingPrio: 1, auxiliary };
  }
  return { flag: 0, backingPrio: 0, auxiliary };
}

function normalizeHexColor(c: string): string | null {
  const s = c.trim().replace(/^["']+|["']+$/g, '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toUpperCase();
  if (/^#[0-9a-fA-F]{8}$/.test(s)) return s.slice(0, 7).toUpperCase();
  if (/^[0-9a-fA-F]{6}$/.test(s)) return '#' + s.toUpperCase();
  return null;
}

interface HeaderMetadata {
  colors: string[];
  defaultLayerHeight: number;
  defaultLineWidth: number;
  filamentDiameter: number;
}

function scanMetadata(text: string): HeaderMetadata {
  let colors: string[] = [];
  let defaultLayerHeight = 0.20;
  let defaultLineWidth = 0.42;
  let filamentDiameter = 1.75;

  // Scan larger header and footer windows (or full text if small) and skip embedded thumbnails
  const len = text.length;
  const windowSize = 400_000;
  const chunks = len > windowSize * 2
    ? [text.slice(0, windowSize), text.slice(len - windowSize)]
    : [text];

  for (const chunk of chunks) {
    const lines = chunk.split(/\r?\n/);
    let inThumbnail = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line.startsWith(';')) continue;
      const body = line.slice(1).trim();
      const lowerBody = body.toLowerCase();
      if (lowerBody.startsWith('thumbnail begin') || lowerBody.startsWith('thumbnail_')) {
        if (lowerBody.startsWith('thumbnail begin')) inThumbnail = true;
        continue;
      }
      if (lowerBody.startsWith('thumbnail end')) {
        inThumbnail = false;
        continue;
      }
      if (inThumbnail) continue;

      const eqIdx = body.indexOf('=');
      if (eqIdx === -1) continue;
      const key = body.slice(0, eqIdx).trim().toLowerCase();
      const val = body.slice(eqIdx + 1).trim();

      if ((key === 'filament_colour' || key === 'extruder_colour') && val.length > 0) {
        const rawTokens = val.includes(';') ? val.split(';') : val.split(/[,\s]+/);
        const parsed: string[] = [];
        let hasAnyValid = false;
        for (let idx = 0; idx < rawTokens.length; idx++) {
          const norm = normalizeHexColor(rawTokens[idx]);
          if (norm) {
            parsed.push(norm);
            hasAnyValid = true;
          } else if (val.includes(';')) {
            // Preserve slot alignment when an empty/invalid slot precedes a valid tool slot
            parsed.push(DEFAULT_PALETTE[idx % DEFAULT_PALETTE.length]);
          }
        }
        if (hasAnyValid && (key === 'filament_colour' || colors.length === 0)) {
          colors = parsed;
        }
      } else if (key === 'layer_height') {
        const num = parseFloat(val);
        if (Number.isFinite(num) && num > 0.02 && num < 1.5) {
          defaultLayerHeight = num;
        }
      } else if (key === 'outer_wall_line_width' || key === 'line_width' || key === 'extrusion_width') {
        const firstVal = val.replace('%', '');
        const num = parseFloat(firstVal);
        if (Number.isFinite(num) && num > 0.1 && num < 3.0 && !val.includes('%')) {
          defaultLineWidth = num;
        }
      } else if (key === 'filament_diameter') {
        const num = parseFloat(val.split(/[;,]/)[0]);
        if (Number.isFinite(num) && num > 0.5 && num < 4.0) {
          filamentDiameter = num;
        }
      }
    }
  }

  return {
    colors,
    defaultLayerHeight,
    defaultLineWidth,
    filamentDiameter,
  };
}

class DynamicSegments {
  capacity: number;
  count = 0;
  positions: Float32Array;
  dimensions: Float32Array;
  colorIndices: Uint16Array;
  flags: Uint8Array;
  backingPrio: Uint8Array;
  flowRates: Float32Array;
  seamFlags: Uint8Array;
  layerIndices: Uint16Array;
  /** 仅拼接模式启用：每条挤出段所属物体桶（-1 = 非物体辅助路径） */
  objectBucketIdx: Int32Array | null = null;

  constructor(initialCapacity = 16384, trackObjects = false) {
    this.capacity = initialCapacity;
    this.positions = new Float32Array(initialCapacity * 6);
    this.dimensions = new Float32Array(initialCapacity * 2);
    this.colorIndices = new Uint16Array(initialCapacity);
    this.flags = new Uint8Array(initialCapacity);
    this.backingPrio = new Uint8Array(initialCapacity);
    this.flowRates = new Float32Array(initialCapacity);
    this.seamFlags = new Uint8Array(initialCapacity);
    this.layerIndices = new Uint16Array(initialCapacity);
    if (trackObjects) {
      this.objectBucketIdx = new Int32Array(initialCapacity);
      this.objectBucketIdx.fill(-1);
    }
  }

  private grow() {
    const nextCap = Math.floor(this.capacity * 1.75);
    const nextPos = new Float32Array(nextCap * 6);
    nextPos.set(this.positions);
    this.positions = nextPos;

    const nextDim = new Float32Array(nextCap * 2);
    nextDim.set(this.dimensions);
    this.dimensions = nextDim;

    const nextCol = new Uint16Array(nextCap);
    nextCol.set(this.colorIndices);
    this.colorIndices = nextCol;

    const nextFlg = new Uint8Array(nextCap);
    nextFlg.set(this.flags);
    this.flags = nextFlg;

    const nextBp = new Uint8Array(nextCap);
    nextBp.set(this.backingPrio);
    this.backingPrio = nextBp;

    const nextFlow = new Float32Array(nextCap);
    nextFlow.set(this.flowRates);
    this.flowRates = nextFlow;

    const nextSeam = new Uint8Array(nextCap);
    nextSeam.set(this.seamFlags);
    this.seamFlags = nextSeam;

    const nextLayer = new Uint16Array(nextCap);
    nextLayer.set(this.layerIndices);
    this.layerIndices = nextLayer;

    if (this.objectBucketIdx) {
      const nextBucket = new Int32Array(nextCap);
      nextBucket.set(this.objectBucketIdx);
      nextBucket.fill(-1, this.count, nextCap);
      this.objectBucketIdx = nextBucket;
    }

    this.capacity = nextCap;
  }

  push(
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    width: number,
    height: number,
    colorIdx: number,
    isOuter: number,
    backingPriority: number,
    flowRate: number,
    seamFlag: number,
    layerIndex: number,
    objectBucket = -1
  ) {
    if (this.count >= this.capacity) {
      this.grow();
    }
    const i = this.count;
    const p = i * 6;
    this.positions[p] = x1;
    this.positions[p + 1] = y1;
    this.positions[p + 2] = z1;
    this.positions[p + 3] = x2;
    this.positions[p + 4] = y2;
    this.positions[p + 5] = z2;

    const d = i * 2;
    this.dimensions[d] = width;
    this.dimensions[d + 1] = height;

    this.colorIndices[i] = colorIdx;
    this.flags[i] = isOuter;
    this.backingPrio[i] = backingPriority;
    this.flowRates[i] = flowRate;
    this.seamFlags[i] = seamFlag;
    this.layerIndices[i] = layerIndex;
    if (this.objectBucketIdx) this.objectBucketIdx[i] = objectBucket;
    this.count++;
  }

  trim(): {
    positions: Float32Array;
    dimensions: Float32Array;
    colorIndices: Uint16Array;
    flags: Uint8Array;
    backingPrio: Uint8Array;
    flowRates: Float32Array;
    seamFlags: Uint8Array;
    layerIndices: Uint16Array;
    objectBucketIdx: Int32Array | null;
  } {
    return {
      positions: this.positions.slice(0, this.count * 6),
      dimensions: this.dimensions.slice(0, this.count * 2),
      colorIndices: this.colorIndices.slice(0, this.count),
      flags: this.flags.slice(0, this.count),
      backingPrio: this.backingPrio.slice(0, this.count),
      flowRates: this.flowRates.slice(0, this.count),
      seamFlags: this.seamFlags.slice(0, this.count),
      layerIndices: this.layerIndices.slice(0, this.count),
      objectBucketIdx: this.objectBucketIdx ? this.objectBucketIdx.slice(0, this.count) : null,
    };
  }
}

function computeBackingColors(
  positions: Float32Array,
  dimensions: Float32Array,
  colorIndices: Uint16Array,
  flags: Uint8Array,
  backingPrio: Uint8Array,
  segmentCount: number,
  bounds: { minX: number; maxX: number; minY: number; maxY: number; minZ: number },
  defaultLineWidth: number,
  defaultLayerHeight: number
): Uint16Array {
  const NO_BACKING = 0xffff;
  const backingColorIndices = new Uint16Array(segmentCount);
  backingColorIndices.fill(NO_BACKING);
  if (segmentCount === 0) return backingColorIndices;

  // Detect true layer step (supports 0.08mm fine layers)
  let minObservedH = Infinity;
  for (let i = 0; i < segmentCount; i++) {
    const h = dimensions[i * 2 + 1];
    if (h >= 0.04 && h < minObservedH) minObservedH = h;
  }
  const layerStepZ = Math.max(0.04, Math.min(0.5, minObservedH < 10 ? minObservedH : defaultLayerHeight));

  const cellXY = Math.max(0.65, defaultLineWidth * 1.85);
  const gridW = Math.max(1, Math.ceil((bounds.maxX - bounds.minX) / cellXY) + 2);
  const gridH = Math.max(1, Math.ceil((bounds.maxY - bounds.minY) / cellXY) + 2);
  const layerStride = gridW * gridH;
  const minX = bounds.minX;
  const minY = bounds.minY;
  const minZ = Number.isFinite(bounds.minZ) ? bounds.minZ : 0;

  // Temporary 2D per-layer spatial hash for inner walls (prio 1) & solid infill (prio 2)
  let capacity = Math.max(4096, Math.floor(segmentCount * 0.8));
  let bCount = 0;
  let bx = new Float32Array(capacity);
  let by = new Float32Array(capacity);
  let bColor = new Uint16Array(capacity);
  let bPrio = new Uint8Array(capacity);
  let bNext = new Int32Array(capacity);

  const ensureCap = () => {
    if (bCount < capacity) return;
    const nextCap = Math.floor(capacity * 1.6);
    const nx = new Float32Array(nextCap); nx.set(bx); bx = nx;
    const ny = new Float32Array(nextCap); ny.set(by); by = ny;
    const nc = new Uint16Array(nextCap); nc.set(bColor); bColor = nc;
    const np = new Uint8Array(nextCap); np.set(bPrio); bPrio = np;
    const nn = new Int32Array(nextCap); nn.set(bNext); bNext = nn;
    capacity = nextCap;
  };

  const cellHead = new Map<number, number>();
  const sampleStep = cellXY * 0.75;

  for (let i = 0; i < segmentCount; i++) {
    const prio = backingPrio[i];
    if (prio === 0) continue;

    const p = i * 6;
    const x1 = positions[p];
    const y1 = positions[p + 1];
    const z1 = positions[p + 2];
    const x2 = positions[p + 3];
    const y2 = positions[p + 4];
    const z2 = positions[p + 5];

    const segLen = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.min(48, Math.ceil(segLen / sampleStep)));
    const cIdx = colorIndices[i];

    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const sx = x1 + (x2 - x1) * t;
      const sy = y1 + (y2 - y1) * t;
      const sz = z1 + (z2 - z1) * t;

      const gx = Math.max(0, Math.min(gridW - 1, Math.floor((sx - minX) / cellXY)));
      const gy = Math.max(0, Math.min(gridH - 1, Math.floor((sy - minY) / cellXY)));
      const lz = Math.max(0, Math.round((sz - minZ) / layerStepZ));
      const key = lz * layerStride + gy * gridW + gx;

      ensureCap();
      const idx = bCount++;
      bx[idx] = sx;
      by[idx] = sy;
      bColor[idx] = cIdx;
      bPrio[idx] = prio;
      const prev = cellHead.get(key);
      bNext[idx] = prev === undefined ? -1 : prev;
      cellHead.set(key, idx);
    }
  }

  if (bCount === 0) return backingColorIndices;

  const findBackingInLayer = (qx: number, qy: number, targetLz: number, maxDistSq: number): number => {
    if (targetLz < 0) return NO_BACKING;
    const gx = Math.max(0, Math.min(gridW - 1, Math.floor((qx - minX) / cellXY)));
    const gy = Math.max(0, Math.min(gridH - 1, Math.floor((qy - minY) / cellXY)));
    const x0 = Math.max(0, gx - 1);
    const x1 = Math.min(gridW - 1, gx + 1);
    const y0 = Math.max(0, gy - 1);
    const y1 = Math.min(gridH - 1, gy + 1);
    const layerBase = targetLz * layerStride;

    let bestP1Dist = maxDistSq;
    let bestP1Color = NO_BACKING;
    let bestP2Dist = maxDistSq;
    let bestP2Color = NO_BACKING;

    for (let cy = y0; cy <= y1; cy++) {
      const rowBase = layerBase + cy * gridW;
      for (let cx = x0; cx <= x1; cx++) {
        let ptr = cellHead.get(rowBase + cx);
        if (ptr === undefined) continue;
        while (ptr !== -1) {
          const dx = bx[ptr] - qx;
          const dy = by[ptr] - qy;
          const d2 = dx * dx + dy * dy;
          if (d2 <= maxDistSq) {
            if (bPrio[ptr] === 1) {
              if (d2 < bestP1Dist) {
                bestP1Dist = d2;
                bestP1Color = bColor[ptr];
              }
            } else if (d2 < bestP2Dist) {
              bestP2Dist = d2;
              bestP2Color = bColor[ptr];
            }
          }
          ptr = bNext[ptr];
        }
      }
    }

    return bestP1Color !== NO_BACKING ? bestP1Color : bestP2Color;
  };

  for (let i = 0; i < segmentCount; i++) {
    const flag = flags[i];
    if (flag !== 1 && flag !== 2) continue;

    const p = i * 6;
    const mx = (positions[p] + positions[p + 3]) * 0.5;
    const my = (positions[p + 1] + positions[p + 4]) * 0.5;
    const mz = (positions[p + 2] + positions[p + 5]) * 0.5;
    const lz = Math.max(0, Math.round((mz - minZ) / layerStepZ));
    const width = dimensions[i * 2];
    const maxDist = 1.5 * Math.max(width, defaultLineWidth);
    const maxDistSq = maxDist * maxDist;

    if (flag === 1) {
      backingColorIndices[i] = findBackingInLayer(mx, my, lz, maxDistSq);
    } else {
      let hit = findBackingInLayer(mx, my, lz - 1, maxDistSq);
      if (hit === NO_BACKING) {
        hit = findBackingInLayer(mx, my, lz, maxDistSq);
      }
      backingColorIndices[i] = hit;
    }
  }

  return backingColorIndices;
}

interface ObjectBucketInfo {
  rawName: string;
  identifyId?: string;
  instanceId?: number;
}

type TrimmedBuffers = ReturnType<DynamicSegments['trim']>;

function computeFlowStatsFor(
  flags: Uint8Array,
  flowRates: Float32Array,
  count: number,
  hasTypeComments: boolean
): ParsedGcodeData['flowStats'] {
  const flowSample: number[] = [];
  const sampleStride = Math.max(1, Math.floor(count / 4096));
  for (let i = 0; i < count; i += sampleStride) {
    const f = flags[i];
    if (!hasTypeComments || f === 1 || f === 2) {
      flowSample.push(flowRates[i]);
    }
  }
  let flowStats = { minFlow: 2.0, maxFlow: 12.0, medianFlow: 6.0 };
  if (flowSample.length > 0) {
    flowSample.sort((a, b) => a - b);
    const p10 = flowSample[Math.floor((flowSample.length - 1) * 0.1)];
    const p50 = flowSample[Math.floor((flowSample.length - 1) * 0.5)];
    const p90 = flowSample[Math.floor((flowSample.length - 1) * 0.9)];
    flowStats = {
      minFlow: +p10.toFixed(2),
      medianFlow: +p50.toFixed(2),
      maxFlow: +Math.max(p90, p10 + 0.5).toFixed(2),
    };
  }
  return flowStats;
}

/**
 * 将单盘的动态段缓冲按 objectBucketIdx 拆成独立物体，并为每个物体独立计算
 * bounds / backingColorIndices / flowStats（全部在单盘原生 Z-up 空间完成）。
 */
function buildSplitObjects(
  buffers: TrimmedBuffers,
  segmentCount: number,
  objectBuckets: ObjectBucketInfo[],
  fileName: string,
  filamentColors: string[],
  hasTypeComments: boolean,
  meta: HeaderMetadata,
  parseTimeMs: number
): ParsedPlateObject[] {
  if (segmentCount === 0) return [];

  const bucketIdx = buffers.objectBucketIdx;
  const bucketCount = objectBuckets.length;

  const makeData = (indices: Int32Array | null, count: number): ParsedGcodeData => {
    const positions = new Float32Array(count * 6);
    const dimensions = new Float32Array(count * 2);
    const colorIndices = new Uint16Array(count);
    const flags = new Uint8Array(count);
    const backingPrio = new Uint8Array(count);
    const flowRates = new Float32Array(count);
    const seamFlags = new Uint8Array(count);
    const layerIndices = new Uint16Array(count);

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    let minBottomZ = Infinity;
    let outer = 0;
    let maxLayer = -1;

    for (let dst = 0; dst < count; dst++) {
      const src = indices ? indices[dst] : dst;
      const p = src * 6;
      const d = src * 2;
      const x1 = buffers.positions[p];
      const y1 = buffers.positions[p + 1];
      const z1 = buffers.positions[p + 2];
      const x2 = buffers.positions[p + 3];
      const y2 = buffers.positions[p + 4];
      const z2 = buffers.positions[p + 5];
      const width = buffers.dimensions[d];
      const height = buffers.dimensions[d + 1];
      const dp = dst * 6;
      const dd = dst * 2;
      positions[dp] = x1;
      positions[dp + 1] = y1;
      positions[dp + 2] = z1;
      positions[dp + 3] = x2;
      positions[dp + 4] = y2;
      positions[dp + 5] = z2;
      dimensions[dd] = width;
      dimensions[dd + 1] = height;
      colorIndices[dst] = buffers.colorIndices[src];
      const flag = buffers.flags[src];
      flags[dst] = flag;
      backingPrio[dst] = buffers.backingPrio[src];
      flowRates[dst] = buffers.flowRates[src];
      seamFlags[dst] = buffers.seamFlags[src];
      const li = buffers.layerIndices[src];
      layerIndices[dst] = li;
      if (li > maxLayer) maxLayer = li;

      const halfW = width * 0.5;
      if (x1 - halfW < minX) minX = x1 - halfW;
      if (x2 - halfW < minX) minX = x2 - halfW;
      if (x1 + halfW > maxX) maxX = x1 + halfW;
      if (x2 + halfW > maxX) maxX = x2 + halfW;
      if (y1 - halfW < minY) minY = y1 - halfW;
      if (y2 - halfW < minY) minY = y2 - halfW;
      if (y1 + halfW > maxY) maxY = y1 + halfW;
      if (y2 + halfW > maxY) maxY = y2 + halfW;

      const topZ = Math.max(z1, z2);
      const botZ = Math.min(z1, z2) - height;
      if (topZ > maxZ) maxZ = topZ;
      if (Math.min(z1, z2) < minZ) minZ = Math.min(z1, z2);
      if (botZ < minBottomZ) minBottomZ = botZ;
      if (flag === 1 || flag === 2) outer++;
    }

    if (count === 0) {
      minX = maxX = minY = maxY = minZ = maxZ = minBottomZ = 0;
    }

    const bounds = { minX, maxX, minY, maxY, minZ, maxZ, minBottomZ };
    const backingColorIndices = computeBackingColors(
      positions,
      dimensions,
      colorIndices,
      flags,
      backingPrio,
      count,
      { minX, maxX, minY, maxY, minZ },
      meta.defaultLineWidth,
      meta.defaultLayerHeight
    );

    return {
      positions,
      dimensions,
      colorIndices,
      flags,
      backingColorIndices,
      flowRates,
      seamFlags,
      layerIndices,
      flowStats: computeFlowStatsFor(flags, flowRates, count, hasTypeComments),
      segmentCount: count,
      outerCount: hasTypeComments ? outer : count,
      layerCount: Math.max(1, maxLayer + 1),
      filamentColors,
      bounds,
      parseTimeMs,
      fileName,
      hasTypeComments,
      defaultLineWidth: meta.defaultLineWidth,
      defaultLayerHeight: meta.defaultLayerHeight,
    };
  };

  const counts = new Int32Array(Math.max(1, bucketCount));
  let hasNamedSegments = false;
  if (bucketIdx) {
    for (let i = 0; i < segmentCount; i++) {
      const b = bucketIdx[i];
      if (b >= 0 && b < bucketCount) {
        counts[b]++;
        hasNamedSegments = true;
      }
    }
  }

  // 没有任何物体边界标记（或所有标记下均无挤出）：整盘作为单个隐式物体
  if (!hasNamedSegments) {
    return [{ rawName: fileName, data: makeData(null, segmentCount) }];
  }

  const bucketIndices: Int32Array[] = new Array(bucketCount);
  const cursor = new Int32Array(bucketCount);
  for (let b = 0; b < bucketCount; b++) {
    bucketIndices[b] = new Int32Array(counts[b]);
  }
  if (bucketIdx) {
    for (let i = 0; i < segmentCount; i++) {
      const b = bucketIdx[i];
      if (b >= 0 && b < bucketCount) {
        bucketIndices[b][cursor[b]++] = i;
      }
    }
  }

  const objects: ParsedPlateObject[] = [];
  for (let b = 0; b < bucketCount; b++) {
    if (counts[b] === 0) continue;
    const info = objectBuckets[b];
    objects.push({
      rawName: info.rawName,
      identifyId: info.identifyId,
      instanceId: info.instanceId,
      data: makeData(bucketIndices[b], counts[b]),
    });
  }
  if (objects.length === 0) {
    return [{ rawName: fileName, data: makeData(null, segmentCount) }];
  }
  return objects;
}

function parseGcodeInternal(
  text: string,
  fileName: string,
  splitByObject: boolean
): ParsedGcodeData | ParsedPlateObject[] {
  const t0 = performance.now();
  const meta = scanMetadata(text);
  const filamentArea = Math.PI * (meta.filamentDiameter * 0.5) * (meta.filamentDiameter * 0.5);

  const estimatedSegs = Math.max(4096, Math.min(400_000, Math.floor(text.length / 45)));
  const segs = new DynamicSegments(estimatedSegs, splitByObject);

  let x = 0;
  let y = 0;
  let z = 0;
  let e = 0;

  let absXYZ = true;
  let absE = true; // M82 default unless M83 encountered
  let activeTool = 0;
  let maxToolSeen = 0;
  let currentFeedMmMin = 2400; // Default F (mm/min)
  let pendingSeamStart = true;
  let pendingToolChangeSeam = false;
  let lastExtrudeSegIdx = -1;

  let currentWidth = meta.defaultLineWidth;
  let currentHeight = meta.defaultLayerHeight;
  let hasExplicitHeight = false;
  let lastExtrudeZ = 0;
  let currentSurfaceFlag: 0 | 1 | 2 | 3 = 1;
  let currentBackingPrio: 0 | 1 | 2 = 0;
  let currentTypeAuxiliary = false;
  let hasTypeComments = false;
  let layerCount = 0;
  let lastZCounted = -999;

  // ---- 按物体拆分状态（仅在 splitByObject === true 时启用）----
  const objectBuckets: ObjectBucketInfo[] = [];
  const objectBucketMap = new Map<string, number>();
  let currentObjectBucket = -1;
  let sawPrintingObjectMarker = false;
  const startObjectBucket = (rawName: string, identifyId?: string, instanceId?: number) => {
    if (!splitByObject) return;
    const name = rawName.trim();
    if (!name) return;
    const key = `${name}\u0001${identifyId ?? ''}\u0001${instanceId ?? ''}`;
    let idx = objectBucketMap.get(key);
    if (idx === undefined) {
      idx = objectBuckets.length;
      objectBucketMap.set(key, idx);
      objectBuckets.push({ rawName: name, identifyId, instanceId });
    }
    currentObjectBucket = idx;
  };
  const stopObjectBucket = () => {
    if (!splitByObject) return;
    currentObjectBucket = -1;
  };

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  let minBottomZ = Infinity;
  let outerCount = 0;

  // Lossless collinear micro-segment merge buffer
  let hasPending = false;
  let pX1 = 0, pY1 = 0, pZ1 = 0;
  let pX2 = 0, pY2 = 0, pZ2 = 0;
  let pLenSum = 0;
  let pWidthLenSum = 0;
  let pFlowLenSum = 0;
  let pHeight = 0;
  let pTool = 0;
  let pFlag: 0 | 1 | 2 | 3 = 1;
  let pBackingPrio: 0 | 1 | 2 = 0;
  let pSeamFlag = 0;
  let pLayerIdx = 0;
  let pObjectBucket = -1;
  const midX: number[] = [];
  const midY: number[] = [];

  const flushPendingSegment = () => {
    if (!hasPending) return;
    hasPending = false;
    if (pFlag === 1 || pFlag === 2) outerCount++;
    const invLen = pLenSum > 1e-8 ? 1 / pLenSum : 1;
    segs.push(
      pX1, pY1, pZ1, pX2, pY2, pZ2,
      pWidthLenSum * invLen, pHeight, pTool, pFlag, pBackingPrio,
      pFlowLenSum * invLen, pSeamFlag, pLayerIdx, pObjectBucket
    );
    lastExtrudeSegIdx = segs.count - 1;
    midX.length = 0;
    midY.length = 0;
  };

  const markSeamBreak = () => {
    flushPendingSegment();
    if (lastExtrudeSegIdx >= 0 && lastExtrudeSegIdx < segs.count) {
      segs.seamFlags[lastExtrudeSegIdx] |= 2; // path end
    }
    pendingSeamStart = true;
    lastExtrudeSegIdx = -1;
  };

  const recordSegment = (
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    dE: number
  ) => {
    const len = Math.hypot(x2 - x1, y2 - y1, z2 - z1);
    if (len < 0.002) return;

    // Dynamic true line width from extruded filament volume: w = (dE * A_fil) / (dL * h)
    let width = currentWidth;
    if (dE > 1e-6 && len > 0.01) {
      const vol = dE * filamentArea;
      const inferred = vol / (len * Math.max(0.04, currentHeight));
      if (Number.isFinite(inferred) && inferred >= 0.12 && inferred <= 1.8) {
        width = Math.max(0.20, Math.min(1.20, inferred));
      }
    }

    // Volumetric flow rate Q = (dE * A_fil) / dt = (dE * A_fil * v) / dL  (mm^3/s)
    const speedMmSec = Math.max(2.0, Math.min(600.0, currentFeedMmMin / 60.0));
    const rawFlow = dE > 0 ? (dE * filamentArea * speedMmSec) / len : 0;
    const flowRate = Number.isFinite(rawFlow) && rawFlow > 0
      ? Math.max(0.2, Math.min(45.0, rawFlow))
      : width * currentHeight * speedMmSec;

    const flag = hasTypeComments ? currentSurfaceFlag : 1;
    const bPrio = hasTypeComments ? currentBackingPrio : 0;
    const objectBucket = splitByObject
      ? currentTypeAuxiliary
        ? -1
        : currentObjectBucket
      : -1;

    let seamFlag = 0;
    if (pendingSeamStart) {
      seamFlag |= 1;
      pendingSeamStart = false;
    }
    if (pendingToolChangeSeam) {
      seamFlag |= 4;
      pendingToolChangeSeam = false;
    }

    const layerIdx = Math.max(0, layerCount - 1);

    // Update bounds using exact unmerged segment endpoints
    const halfW = width * 0.5;
    if (x1 - halfW < minX) minX = x1 - halfW;
    if (x2 - halfW < minX) minX = x2 - halfW;
    if (x1 + halfW > maxX) maxX = x1 + halfW;
    if (x2 + halfW > maxX) maxX = x2 + halfW;

    if (y1 - halfW < minY) minY = y1 - halfW;
    if (y2 - halfW < minY) minY = y2 - halfW;
    if (y1 + halfW > maxY) maxY = y1 + halfW;
    if (y2 + halfW > maxY) maxY = y2 + halfW;

    const topZ = Math.max(z1, z2);
    const botZ = Math.min(z1, z2) - currentHeight;
    if (topZ > maxZ) maxZ = topZ;
    if (Math.min(z1, z2) < minZ) minZ = Math.min(z1, z2);
    if (botZ < minBottomZ) minBottomZ = botZ;

    // Attempt lossless collinear micro-segment merge
    if (hasPending && seamFlag === 0) {
      const pInvLen = pLenSum > 1e-8 ? 1 / pLenSum : 1;
      const pWidth = pWidthLenSum * pInvLen;
      const pFlow = pFlowLenSum * pInvLen;
      const contiguous = Math.hypot(x1 - pX2, y1 - pY2, z1 - pZ2) <= 1e-3;
      const sameState =
        activeTool === pTool &&
        flag === pFlag &&
        bPrio === pBackingPrio &&
        layerIdx === pLayerIdx &&
        objectBucket === pObjectBucket;
      const flatLayer =
        Math.abs(z2 - z1) <= 0.005 &&
        Math.abs(pZ2 - pZ1) <= 0.005 &&
        Math.abs(z2 - pZ1) <= 0.005 &&
        Math.abs(currentHeight - pHeight) <= 0.005;
      const sameExtrusion =
        Math.abs(width - pWidth) <= 0.03 &&
        Math.abs(flowRate - pFlow) <= 0.15 * Math.max(pFlow, 0.5);

      if (contiguous && sameState && flatLayer && sameExtrusion) {
        const dxM = x2 - pX1;
        const dyM = y2 - pY1;
        const mergedLen = Math.hypot(dxM, dyM);
        const noFoldBack = (pX2 - pX1) * (x2 - pX2) + (pY2 - pY1) * (y2 - pY2) >= 0;

        if (mergedLen > 1e-6 && mergedLen <= 2.0 && noFoldBack) {
          const ux = dxM / mergedLen;
          const uy = dyM / mergedLen;
          let deviationOk = Math.abs((pX2 - pX1) * uy - (pY2 - pY1) * ux) <= 0.012;
          if (deviationOk) {
            for (let m = 0; m < midX.length; m++) {
              if (Math.abs((midX[m] - pX1) * uy - (midY[m] - pY1) * ux) > 0.012) {
                deviationOk = false;
                break;
              }
            }
          }
          if (deviationOk) {
            midX.push(pX2);
            midY.push(pY2);
            pX2 = x2;
            pY2 = y2;
            pZ2 = z2;
            pLenSum += len;
            pWidthLenSum += width * len;
            pFlowLenSum += flowRate * len;
            return;
          }
        }
      }
    }

    flushPendingSegment();
    hasPending = true;
    pX1 = x1;
    pY1 = y1;
    pZ1 = z1;
    pX2 = x2;
    pY2 = y2;
    pZ2 = z2;
    pLenSum = len;
    pWidthLenSum = width * len;
    pFlowLenSum = flowRate * len;
    pHeight = currentHeight;
    pTool = activeTool;
    pFlag = flag;
    pBackingPrio = bPrio;
    pSeamFlag = seamFlag;
    pLayerIdx = layerIdx;
    pObjectBucket = objectBucket;
  };

  let lineStart = 0;
  const len = text.length;

  while (lineStart < len) {
    let lineEnd = text.indexOf('\n', lineStart);
    if (lineEnd === -1) lineEnd = len;

    let rawLine = text.slice(lineStart, lineEnd);
    lineStart = lineEnd + 1;

    if (rawLine.endsWith('\r')) rawLine = rawLine.slice(0, -1);
    const trimmed = rawLine.trim();
    if (trimmed.length === 0) continue;

    // Pure comment line
    if (trimmed.charCodeAt(0) === 59 /* ';' */) {
      const c = trimmed.slice(1).trim();
      if (splitByObject && /^printing object\s+/i.test(c)) {
        const m = /^printing object\s+(.+?)(?:\s+id:(\S+))?(?:\s+copy\s+(\d+))?\s*$/i.exec(c);
        if (m) {
          sawPrintingObjectMarker = true;
          const copyNum = m[3] !== undefined ? parseInt(m[3], 10) : undefined;
          startObjectBucket(m[1], m[2], copyNum !== undefined && Number.isFinite(copyNum) ? copyNum : undefined);
        }
      } else if (splitByObject && /^stop printing object\b/i.test(c)) {
        stopObjectBucket();
      } else if (splitByObject && c.startsWith('MESH:')) {
        // Cura 兜底；已有 Bambu/Orca printing object 标记时不覆盖
        if (!sawPrintingObjectMarker) {
          const meshName = c.slice(5).trim();
          if (!meshName || /^NONMESH$/i.test(meshName)) {
            stopObjectBucket();
          } else {
            startObjectBucket(meshName);
          }
        }
      } else if (c.startsWith('TYPE:')) {
        hasTypeComments = true;
        const classified = classifyType(c.slice(5));
        currentSurfaceFlag = classified.flag;
        currentBackingPrio = classified.backingPrio;
        currentTypeAuxiliary = classified.auxiliary;
      } else if (c.startsWith('WIDTH:')) {
        const w = parseFloat(c.slice(6));
        if (Number.isFinite(w) && w > 0.05 && w < 5.0) {
          currentWidth = w;
        }
      } else if (c.startsWith('HEIGHT:')) {
        const h = parseFloat(c.slice(7));
        if (Number.isFinite(h) && h > 0.02 && h < 2.0) {
          currentHeight = h;
          hasExplicitHeight = true;
        }
      } else if (c.startsWith('Z:')) {
        const zv = parseFloat(c.slice(2));
        if (Number.isFinite(zv) && zv > 0) {
          if (Math.abs(zv - lastZCounted) > 0.01) {
            layerCount++;
            lastZCounted = zv;
          }
        }
      } else if (c === 'LAYER_CHANGE') {
        // Counted via ;Z: or Z move
      }
      continue;
    }

    // Strip inline comment
    const semiIdx = trimmed.indexOf(';');
    const codePart = semiIdx === -1 ? trimmed : trimmed.slice(0, semiIdx).trim();
    if (codePart.length === 0) continue;

    if (splitByObject) {
      const upperCode = codePart.toUpperCase();
      if (upperCode.startsWith('EXCLUDE_OBJECT_START')) {
        // Bambu/Orca 的 G-code 会同时输出 "; printing object" 与 EXCLUDE_OBJECT_*；
        // 前者信息更完整（name / id / copy），有它时不让 EXCLUDE 覆盖当前物体桶。
        if (!sawPrintingObjectMarker) {
          const m = /^EXCLUDE_OBJECT_START\s+NAME=(.+?)\s*$/i.exec(codePart);
          if (m) {
            const rawName = m[1].replace(/^["']+|["']+$/g, '').trim();
            startObjectBucket(rawName);
          }
        }
        continue;
      }
      if (upperCode.startsWith('EXCLUDE_OBJECT_END')) {
        if (!sawPrintingObjectMarker) stopObjectBucket();
        continue;
      }
    }

    // Fast token scan
    const tokens = codePart.split(/\s+/);
    const cmd = tokens[0].toUpperCase();

    if (cmd === 'G1' || cmd === 'G0' || cmd === 'G2' || cmd === 'G3') {
      let nx = x;
      let ny = y;
      let nz = z;
      let ne = e;
      let hasX = false;
      let hasY = false;
      let hasZ = false;
      let hasE = false;
      let arcI = 0;
      let arcJ = 0;
      let arcR = NaN;

      for (let t = 1; t < tokens.length; t++) {
        const tok = tokens[t];
        if (tok.length < 2) continue;
        const axis = tok.charCodeAt(0);
        const val = parseFloat(tok.slice(1));
        if (!Number.isFinite(val)) continue;

        switch (axis) {
          case 88: case 120: // X / x
            nx = absXYZ ? val : x + val;
            hasX = true;
            break;
          case 89: case 121: // Y / y
            ny = absXYZ ? val : y + val;
            hasY = true;
            break;
          case 90: case 122: // Z / z
            nz = absXYZ ? val : z + val;
            hasZ = true;
            break;
          case 69: case 101: // E / e
            ne = absE ? val : e + val;
            hasE = true;
            break;
          case 70: case 102: // F / f (mm/min)
            if (val > 10 && val < 100000) currentFeedMmMin = val;
            break;
          case 73: case 105: // I / i
            arcI = val;
            break;
          case 74: case 106: // J / j
            arcJ = val;
            break;
          case 82: case 114: // R / r
            arcR = val;
            break;
        }
      }

      const dE = hasE ? (ne - e) : 0;
      const isExtruding = dE > 1e-6 && (hasX || hasY || hasZ) && (cmd !== 'G0');

      if (!isExtruding) {
        // Any travel move, Z-hop, or retraction breaks continuous extrusion path -> Z-Seam marker
        if (cmd === 'G0' || dE < -1e-6 || (hasX || hasY || hasZ)) {
          markSeamBreak();
        }
      } else {
        if (!hasExplicitHeight && nz > lastExtrudeZ && lastExtrudeZ > 0) {
          const dz = nz - lastExtrudeZ;
          if (dz >= 0.04 && dz <= 1.2) {
            currentHeight = dz;
          }
        }
        if (nz > 0) {
          lastExtrudeZ = nz;
        }
        if (Math.abs(nz - lastZCounted) > 0.01 && nz > 0) {
          layerCount++;
          lastZCounted = nz;
        }

        if ((cmd === 'G2' || cmd === 'G3') && (arcI !== 0 || arcJ !== 0 || Number.isFinite(arcR))) {
          // Subdivide arc into ~0.5mm chords
          const clockwise = cmd === 'G2';
          let cx = x + arcI;
          let cy = y + arcJ;
          if (Number.isFinite(arcR) && arcI === 0 && arcJ === 0) {
            const dx = nx - x;
            const dy = ny - y;
            const d = Math.hypot(dx, dy);
            if (d > 1e-5) {
              const h = Math.sqrt(Math.max(0, arcR * arcR - (d * 0.5) * (d * 0.5)));
              const sign = (clockwise ? -1 : 1) * (arcR > 0 ? 1 : -1);
              cx = (x + nx) * 0.5 - sign * (dy / d) * h;
              cy = (y + ny) * 0.5 + sign * (dx / d) * h;
            }
          }
          const radius = Math.hypot(x - cx, y - cy);
          if (radius > 0.05) {
            const startAng = Math.atan2(y - cy, x - cx);
            const endAng = Math.atan2(ny - cy, nx - cx);
            let sweep = endAng - startAng;
            if (clockwise) {
              if (sweep >= 0) sweep -= Math.PI * 2;
            } else {
              if (sweep <= 0) sweep += Math.PI * 2;
            }
            if (Math.abs(sweep) < 1e-4 && Math.hypot(nx - x, ny - y) < 0.01) {
              sweep = clockwise ? -Math.PI * 2 : Math.PI * 2;
            }
            const arcLen = Math.abs(sweep) * radius;
            const steps = Math.max(2, Math.min(96, Math.ceil(arcLen / 0.5)));
            let px = x;
            let py = y;
            let pz = z;
            const stepE = dE / steps;
            for (let s = 1; s <= steps; s++) {
              const frac = s / steps;
              const ang = startAng + sweep * frac;
              const sx = s === steps ? nx : cx + Math.cos(ang) * radius;
              const sy = s === steps ? ny : cy + Math.sin(ang) * radius;
              const sz = z + (nz - z) * frac;
              recordSegment(px, py, pz, sx, sy, sz, stepE);
              px = sx;
              py = sy;
              pz = sz;
            }
          } else {
            recordSegment(x, y, z, nx, ny, nz, dE);
          }
        } else {
          recordSegment(x, y, z, nx, ny, nz, dE);
        }
      }

      x = nx;
      y = ny;
      z = nz;
      if (hasE) e = ne;
    } else if (cmd === 'G90') {
      absXYZ = true;
    } else if (cmd === 'G91') {
      absXYZ = false;
    } else if (cmd === 'M82') {
      absE = true;
    } else if (cmd === 'M83') {
      absE = false;
    } else if (cmd === 'G92') {
      for (let t = 1; t < tokens.length; t++) {
        const tok = tokens[t];
        if (tok.length < 2) continue;
        const axis = tok.charCodeAt(0);
        const val = parseFloat(tok.slice(1));
        if (!Number.isFinite(val)) continue;
        if (axis === 69 || axis === 101) e = val;
        else if (axis === 88 || axis === 120) x = val;
        else if (axis === 89 || axis === 121) y = val;
        else if (axis === 90 || axis === 122) z = val;
      }
    } else if (cmd.charCodeAt(0) === 84 /* 'T' */ && /^T\d+$/.test(cmd)) {
      const toolIdx = parseInt(cmd.slice(1), 10);
      // Ignore Bambu unload/park pseudo-tool codes like T255 or T65535
      if (toolIdx >= 0 && toolIdx < 64) {
        if (toolIdx !== activeTool) {
          markSeamBreak();
          pendingToolChangeSeam = true;
        }
        activeTool = toolIdx;
        if (toolIdx > maxToolSeen) maxToolSeen = toolIdx;
      }
    }
  }

  markSeamBreak();

  const trimmedBuffers = segs.trim();
  const neededColors = Math.max(meta.colors.length, maxToolSeen + 1);
  const filamentColors: string[] = [];
  for (let i = 0; i < neededColors; i++) {
    filamentColors.push(meta.colors[i] ?? DEFAULT_PALETTE[i % DEFAULT_PALETTE.length]);
  }

  if (splitByObject) {
    const splitParseTimeMs = +(performance.now() - t0).toFixed(1);
    return buildSplitObjects(
      trimmedBuffers,
      segs.count,
      objectBuckets,
      fileName,
      filamentColors,
      hasTypeComments,
      meta,
      splitParseTimeMs
    );
  }

  if (segs.count === 0) {
    minX = maxX = minY = maxY = minZ = maxZ = minBottomZ = 0;
  }

  const backingColorIndices = computeBackingColors(
    trimmedBuffers.positions,
    trimmedBuffers.dimensions,
    trimmedBuffers.colorIndices,
    trimmedBuffers.flags,
    trimmedBuffers.backingPrio,
    segs.count,
    { minX, maxX, minY, maxY, minZ },
    meta.defaultLineWidth,
    meta.defaultLayerHeight
  );

  // Robust 10th / 50th / 90th percentile flow stats over visible outer segments
  const flowSample: number[] = [];
  const sampleStride = Math.max(1, Math.floor(segs.count / 4096));
  for (let i = 0; i < segs.count; i += sampleStride) {
    const f = trimmedBuffers.flags[i];
    if (!hasTypeComments || f === 1 || f === 2) {
      flowSample.push(trimmedBuffers.flowRates[i]);
    }
  }
  let flowStats = { minFlow: 2.0, maxFlow: 12.0, medianFlow: 6.0 };
  if (flowSample.length > 0) {
    flowSample.sort((a, b) => a - b);
    const p10 = flowSample[Math.floor((flowSample.length - 1) * 0.1)];
    const p50 = flowSample[Math.floor((flowSample.length - 1) * 0.5)];
    const p90 = flowSample[Math.floor((flowSample.length - 1) * 0.9)];
    flowStats = {
      minFlow: +p10.toFixed(2),
      medianFlow: +p50.toFixed(2),
      maxFlow: +Math.max(p90, p10 + 0.5).toFixed(2),
    };
  }

  const parseTimeMs = +(performance.now() - t0).toFixed(1);

  return {
    positions: trimmedBuffers.positions,
    dimensions: trimmedBuffers.dimensions,
    colorIndices: trimmedBuffers.colorIndices,
    flags: trimmedBuffers.flags,
    backingColorIndices,
    flowRates: trimmedBuffers.flowRates,
    seamFlags: trimmedBuffers.seamFlags,
    layerIndices: trimmedBuffers.layerIndices,
    flowStats,
    segmentCount: segs.count,
    outerCount: hasTypeComments ? outerCount : segs.count,
    layerCount: Math.max(1, layerCount),
    filamentColors,
    bounds: {
      minX,
      maxX,
      minY,
      maxY,
      minZ,
      maxZ,
      minBottomZ,
    },
    parseTimeMs,
    fileName,
    hasTypeComments,
    defaultLineWidth: meta.defaultLineWidth,
    defaultLayerHeight: meta.defaultLayerHeight,
  };
}

function parseGcode(text: string, fileName: string): ParsedGcodeData {
  return parseGcodeInternal(text, fileName, false) as ParsedGcodeData;
}

function parseGcodeAssembly(text: string, fileName: string): ParsedPlateObject[] {
  return parseGcodeInternal(text, fileName, true) as ParsedPlateObject[];
}

function collectObjectTransferables(objects: ParsedPlateObject[]): ArrayBuffer[] {
  const buffers = new Set<ArrayBuffer>();
  const add = (arr: ArrayBufferView) => {
    if (arr.buffer instanceof ArrayBuffer) buffers.add(arr.buffer);
  };
  for (const obj of objects) {
    const data = obj.data;
    add(data.positions);
    add(data.dimensions);
    add(data.colorIndices);
    add(data.flags);
    add(data.backingColorIndices);
    add(data.flowRates);
    add(data.seamFlags);
    add(data.layerIndices);
  }
  return Array.from(buffers);
}

self.onmessage = (ev: MessageEvent<WorkerParseRequest>) => {
  const { id, text, fileName, splitByObject } = ev.data;
  try {
    if (splitByObject) {
      const objects = parseGcodeAssembly(text, fileName);
      const resp: WorkerParseAssemblyPlateResponse = { id, ok: true, objects };
      self.postMessage(resp, collectObjectTransferables(objects));
      return;
    }
    const data = parseGcode(text, fileName);
    const resp: WorkerParseResponse = { id, ok: true, data };
    self.postMessage(resp, [
      data.positions.buffer,
      data.dimensions.buffer,
      data.colorIndices.buffer,
      data.flags.buffer,
      data.backingColorIndices.buffer,
      data.flowRates.buffer,
      data.seamFlags.buffer,
      data.layerIndices.buffer,
    ]);
  } catch (err) {
    const resp: WorkerParseError = {
      id,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
    self.postMessage(resp);
  }
};
