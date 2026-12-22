const MIB = 1024 * 1024;
const GIB = 1024 * MIB;

/** The path trace is stopped only when its projected working set reaches this share of the budget. */
export const PATH_TRACE_MEMORY_STOP_RATIO = 0.92;
/** Preflight warning threshold: may be overridden by the user, unlike the 92% render stop. */
export const PATH_TRACE_PREFLIGHT_MEMORY_RATIO = 0.9;

export interface PathTraceMemoryEstimate {
  /** Projected peak working set (expanded geometry, staging copies, BVH, GPU attribute textures, render targets). */
  usedBytes: number;
  /** Memory budget for this browser/device. */
  totalBytes: number;
  /** usedBytes at or above this value forces a preflight stop. */
  stopThresholdBytes: number;
  /** usedBytes / totalBytes (may exceed 1 for an impossible model). */
  ratio: number;
  overLimit: boolean;
}

/** Warning decision shared by the UI and unit tests. */
export function isPathTracePreflightMemoryRisk(
  estimate: Pick<PathTraceMemoryEstimate, 'overLimit' | 'ratio'>
): boolean {
  return estimate.overLimit || estimate.ratio >= PATH_TRACE_PREFLIGHT_MEMORY_RATIO;
}

interface ChromiumPerformance extends Performance {
  memory?: {
    usedJSHeapSize?: number;
    totalJSHeapSize?: number;
    jsHeapSizeLimit?: number;
  };
}

interface DeviceMemoryNavigator extends Navigator {
  deviceMemory?: number;
}

/**
 * WebGL2 does not expose an exact VRAM counter. Chromium/WebView2 exposes the renderer's JS heap
 * ceiling via performance.memory.jsHeapSizeLimit; where available we additionally cap the budget
 * by a conservative share of navigator.deviceMemory. The path tracer's own working-set estimate
 * is then compared against that budget, and the job stops only near the limit.
 */
export function detectPathTraceMemoryBudget(): number {
  const perf =
    typeof performance !== 'undefined'
      ? (performance as ChromiumPerformance)
      : undefined;
  const nav =
    typeof navigator !== 'undefined'
      ? (navigator as DeviceMemoryNavigator)
      : undefined;

  const heapLimit = perf?.memory?.jsHeapSizeLimit ?? 0;
  let total = heapLimit > 0 ? heapLimit : 0;
  const deviceGiB = nav?.deviceMemory ?? 0;
  if (deviceGiB > 0) {
    const deviceBudget = deviceGiB * GIB * 0.75;
    total = total > 0 ? Math.min(total, deviceBudget) : deviceBudget;
  }
  if (!(total > 0)) total = 2048 * MIB;
  return Math.max(768 * MIB, Math.min(total, 8192 * MIB));
}

/**
 * Estimates peak temporary memory for a path trace session.
 *
 * The InstancedMesh expansion writes 16 floats per baked vertex (position/normal/color/tangent/uv)
 * plus indices. PathTracingSceneGenerator keeps at least two additional staging copies (intermediate
 * + merged geometry); MeshBVH adds bounds/indirect data; the path tracer uploads attribute textures
 * for position, normal, tangent, uv, color and index. A 1.1x headroom factor covers allocator and
 * alignment overhead. Render targets are derived from the requested output dimensions.
 */
export function estimatePathTraceMemory(
  totalVertices: number,
  totalIndices: number,
  width: number,
  height: number,
  totalBytesOverride?: number
): PathTraceMemoryEstimate {
  const totalBytes = totalBytesOverride ?? detectPathTraceMemoryBudget();
  const safeWidth = Math.max(1, Math.floor(width));
  const safeHeight = Math.max(1, Math.floor(height));
  const fixedBytes = safeWidth * safeHeight * 64 + 32 * MIB;
  const bakedGeometryBytes = totalVertices * 64 + totalIndices * 4;
  const rawPeakBytes =
    fixedBytes +
    bakedGeometryBytes * 3 +
    totalIndices * 12 +
    totalVertices * 96;
  const usedBytes = Math.ceil(rawPeakBytes * 1.1);
  const stopThresholdBytes = Math.floor(totalBytes * PATH_TRACE_MEMORY_STOP_RATIO);
  return {
    usedBytes,
    totalBytes,
    stopThresholdBytes,
    ratio: usedBytes / totalBytes,
    overLimit: usedBytes > stopThresholdBytes,
  };
}

export function formatPathTraceBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
  const mib = bytes / MIB;
  if (mib >= 1024) return `${(mib / 1024).toFixed(2)} GB`;
  if (mib >= 100) return `${Math.round(mib)} MB`;
  if (mib >= 1) return `${mib.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
