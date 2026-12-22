import * as THREE from 'three';
import { GradientEquirectTexture, WebGLPathTracer } from 'three-gpu-pathtracer';
import { GenerateMeshBVHWorker } from 'three-mesh-bvh/worker';
import ViteGenerateMeshBVHWorker from 'three-mesh-bvh/src/workers/generateMeshBVH.worker.js?worker';
import type { RenderSettings } from '../types';
import {
  PathTraceDenoisePipeline,
  copyLinearHdrToHalfFloat,
  PATH_TRACE_RADIANCE_SOFT_KNEE,
  PATH_TRACE_RADIANCE_SOFT_MAX,
} from './PathTraceDenoisePipeline';
import {
  PATH_TRACE_MEMORY_STOP_RATIO,
  estimatePathTraceMemory,
  formatPathTraceBytes,
  type PathTraceMemoryEstimate,
} from './pathTraceMemory';
import {
  PATH_TRACE_DIAG_KEY_ONLY_ENV_SCALE,
  getPathTraceDiagMode,
  publishPathTraceDiagReport,
  type PathTraceDiagMode,
} from './pathTraceDiagnostics';

/**
 * Vite serves node_modules pre-bundles in dev mode, where GenerateMeshBVHWorker's internal
 * `new URL('./generateMeshBVH.worker.js', import.meta.url)` points at the optimized dependency
 * chunk instead of the real worker entry. Using Vite's dedicated worker import works identically
 * in dev and production while keeping three-mesh-bvh's worker messaging/BVH serialization.
 */
class ViteMeshBVHWorker extends GenerateMeshBVHWorker {
  public getWorker(): Worker {
    return new ViteGenerateMeshBVHWorker();
  }
}

export type PathTracePhase =
  | 'building'
  | 'sampling'
  | 'denoising'
  | 'presenting'
  | 'complete'
  | 'error';

export interface PathTraceEnvironment {
  texture: THREE.Texture | null;
  isFallback: boolean;
}

export interface PathTraceProgress {
  phase: PathTracePhase;
  /** Raw progressive sample count (fractional while a tiled pass is in flight). */
  samples: number;
  /** Whole-image guaranteed SPP (conservative floor of samples). */
  completedSpp: number;
  targetSpp: number;
  elapsedMs: number;
  remainingMs: number | null;
  paused: boolean;
  usedFallbackEnvironment: boolean;
  /** True only when the shared WebGL canvas was just refreshed by this step. */
  frameReady: boolean;
  /** Projected peak path-tracing working set (expanded geometry, staging, BVH, GPU attributes, targets). */
  memoryUsedBytes: number;
  /** Memory budget derived from the current browser/device. */
  memoryTotalBytes: number;
  /** usedBytes at or above this value triggers the forced preflight stop. */
  memoryStopThresholdBytes: number;
}

export interface PathTraceCostEstimate extends PathTraceMemoryEstimate {
  totalInstances: number;
  totalVertices: number;
  totalIndices: number;
  removedInvalidInstances: number;
  removedShortInstances: number;
}

export interface PathTraceFinishInfo {
  completedSpp: number;
  targetSpp: number;
  elapsedMs: number;
  usedFallbackEnvironment: boolean;
  earlyStop: boolean;
}

export interface PathTracingSessionOptions {
  renderer: THREE.WebGLRenderer;
  modelGroup: THREE.Group;
  tabletopMesh: THREE.Mesh;
  sourceScene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  settings: RenderSettings;
  width: number;
  height: number;
  targetSpp: number;
  hostActive: boolean;
  /** Enable the linear-HDR albedo-demodulated à-trous denoiser (default: true). */
  denoise?: boolean;
  /** True only after the user explicitly accepted the high-resource preflight warning. */
  allowMemoryOverLimit?: boolean;
  /**
   * Diagnostic isolation mode (see pathTraceDiagnostics.ts). Defaults to the global mode, which
   * is 'off' => production rendering completely unchanged.
   */
  diagMode?: PathTraceDiagMode;
  resolveEnvironment: () => Promise<PathTraceEnvironment>;
  onProgress: (progress: PathTraceProgress) => void;
  onError: (error: Error) => void;
  onFinished?: (info: PathTraceFinishInfo) => void;
}

interface InternalMaterial extends THREE.Material {
  uniforms?: Record<string, { value?: unknown }>;
  defines?: Record<string, unknown>;
  fragmentShader?: string;
}

interface InternalPathTracingRenderer {
  material?: InternalMaterial;
  _fsQuad?: { _mesh?: THREE.Mesh };
  _blendQuad?: { material?: InternalMaterial };
  dispose?: () => void;
}

interface InternalPathTracer {
  _generator?: {
    attributes?: string[];
    geometry?: THREE.BufferGeometry;
    staticGeometryGenerator?: {
      _intermediateGeometry?: Map<string, THREE.BufferGeometry>;
    };
  };
  _pathTracer?: InternalPathTracingRenderer;
  _lowResPathTracer?: InternalPathTracingRenderer;
  _internalBackground?: THREE.Texture | null;
  _colorBackground?: GradientEquirectTexture | null;
}

interface InstancedGeometryPart {
  mesh: THREE.InstancedMesh;
  instanceColor: Float32Array;
  validInstances: Uint32Array;
}

interface PathTraceBeadTemplate {
  positions: Float32Array;
  normals: Float32Array;
  /** Unit outward normal of each profile edge (same index order as the profile edges). */
  faceNormals: Float32Array;
  uvs: Float32Array;
  indices: Uint32Array;
  vertexCount: number;
  indexCount: number;
  profileSides: number;
}

interface InstancedModelPlan {
  parts: InstancedGeometryPart[];
  totalVertices: number;
  totalIndices: number;
  totalInstances: number;
  hasUv: boolean;
  template: PathTraceBeadTemplate;
  removedInvalidInstances: number;
  removedShortInstances: number;
}

const PATH_TRACE_TILES_X = 4;
const PATH_TRACE_TILES_Y = 3;
// A single path-traced draw must stay short enough for the GPU watchdog/driver TDR. At 5K on
// large assemblies a 4×3 split means ~1.5M pixels per draw on a 15M-triangle BVH; the AMD iGPU
// lost its WebGL context at 0.58 SPP (GPU process exit_code=34). Cap the number of pixels per
// draw instead of using a fixed tile count, so bigger outputs and heavier scenes get more,
// smaller tiles. Total shading work is unchanged; only the granularity of each GPU submission.
const PATH_TRACE_TILE_TARGET_PIXELS = 150_000;
const PATH_TRACE_BOUNCES = 8;
const PATH_TRACE_TRANSMISSIVE_BOUNCES = 2;
const PATH_TRACE_FILTER_GLOSSY = 0.8;
/**
 * three-gpu-pathtracer 0.0.28 exposes `filterGlossyFactor` but no firefly-clamp uniform. We add
 * an energy-controlled per-sample soft clamp directly to the pinned physical material shader so
 * a single extreme path cannot poison an accumulated pixel before the wavelet stage sees it.
 */
const PATH_TRACE_FIREFLY_MARKER = 'gl_FragColor.a *= opacity;';
const PATH_TRACE_FIREFLY_PATCH_TAG = 'GRender per-sample firefly soft clamp v1';
/**
 * Path tracing treats DirectionalLight as a zero-size emitter. Replace each directional proxy
 * light with a same-direction circular area light subtending this angular radius, giving soft
 * penumbrae (matching the raster PCF key light) without changing the requested render workload.
 */
const PATH_TRACE_DIRECT_LIGHT_ANGULAR_RADIUS_DEG = 1.5;
const BAKE_YIELD_INSTANCES = 2048;
// The preview builder already stretches layer height by 6% to overlap neighbours. Our path-trace
// profile keeps the same 0.48 half-height (the crown is at the centre, not a flat plateau), so
// relieving another 1.5% leaves a full bead height of 0.96 * 1.06 * 0.985 = 1.00238 x layer
// height: a small positive vertical overlap at the crown that avoids near-coplanar grazing fights
// without opening a light-leaking slit between layers.
const PATH_TRACE_LAYER_HEIGHT_RELIEF = 0.015;
const PATH_TRACE_MIN_SEGMENT_MM = 0.04;

let cachedBeadTemplate: PathTraceBeadTemplate | null = null;

function choosePathTraceTiles(width: number, height: number): { x: number; y: number } {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const wantedTiles = Math.max(1, Math.ceil((safeW * safeH) / PATH_TRACE_TILE_TARGET_PIXELS));
  const x = Math.max(
    PATH_TRACE_TILES_X,
    Math.round(Math.sqrt(wantedTiles * (safeW / safeH)))
  );
  const y = Math.max(PATH_TRACE_TILES_Y, Math.ceil(wantedTiles / x));
  return { x: Math.min(32, x), y: Math.min(32, y) };
}

/**
 * 12-sided capless bead template for path tracing: 24 vertices / 24 triangles per bead (was 12/12).
 *
 * Cross-section: a superellipse (|x/0.5|^2.6 + |y/0.48|^2.6 = 1) whose sample points are placed
 * so the smooth shading normal turns uniformly AFTER the per-instance width/height scale, for a
 * reference width/height ratio of 3.2. FDM beads are strongly flattened (typical width/height
 * ratios are 1.2-6), and a profile sampled uniformly in local space ends up with very uneven
 * world-space normal turns at the equator; sampling at local normal angle
 * atan(tan(worldNormalAngle) / 3.2) bounds that unevenness across the whole practical range.
 * The outer bounds are unchanged (x ±0.5, y ±0.48), so layer-height relief, overlap and the
 * instance footprint stay identical to the old 6-sided race-track. The profile is capless: its
 * ends stay hidden inside the overlapping neighbouring bead, exactly as before.
 *
 * The stored `normals` are local-space angle bisectors of the two adjacent face normals (valid
 * unit vectors, used as a degenerate fallback). `bakeInstancedModel` builds the actual shading
 * normals per instance in world space from the transformed face normals; this matters because
 * the non-uniform width/height/length matrix changes normal angles (normalMatrix alone does not
 * preserve them). With the new profile the max shading-vs-face deviation is ~17-24° for aspect
 * ratios 1-6 (the old 6-sided radial-normal profile was 40-63° under the same flattening). The
 * index winding below is verified at template-build time to agree with the outward normals.
 */
function getPathTraceBeadTemplate(): PathTraceBeadTemplate {
  if (cachedBeadTemplate) return cachedBeadTemplate;
  // CCW in the local XY (width/height) plane. Normal angle = 0, 30, 60, 90 ... degrees in
  // world space at the reference aspect 3.2: the four axis points (±x equator, ±y crown) are
  // explicit vertices, so the top ridge is a real smooth-normal highlight line, not a flat band.
  const profile: ReadonlyArray<readonly [number, number]> = [
    [0.5, 0.0],
    [0.489293, 0.157015],
    [0.446113, 0.284458],
    [0.0, 0.48],
    [-0.446113, 0.284458],
    [-0.489293, 0.157015],
    [-0.5, 0.0],
    [-0.489293, -0.157015],
    [-0.446113, -0.284458],
    [0.0, -0.48],
    [0.446113, -0.284458],
    [0.489293, -0.157015],
  ];
  const n = profile.length;
  // Outward unit normal of each profile edge (the profile is CCW, so (dy, -dx) points outward).
  const edgeNormals: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) {
    const a = profile[i];
    const b = profile[(i + 1) % n];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = dy / len;
    const ny = -dx / len;
    // Convex profile containing the origin: the outward normal must agree with the midpoint.
    if (nx * (a[0] + b[0]) + ny * (a[1] + b[1]) <= 0) {
      throw new Error('[PathTrace] bead profile edge normal is not outward-facing.');
    }
    edgeNormals.push([nx, ny]);
  }
  // Smooth local normals: angle bisector of the two adjacent face normals. Convexity keeps both
  // dot products positive (no normal can flip past 90° relative to its triangles).
  const localVertexNormals: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) {
    const prev = edgeNormals[(i + n - 1) % n];
    const next = edgeNormals[i];
    const nx = prev[0] + next[0];
    const ny = prev[1] + next[1];
    const len = Math.hypot(nx, ny) || 1;
    if (prev[0] * nx + prev[1] * ny <= 0 || next[0] * nx + next[1] * ny <= 0) {
      throw new Error('[PathTrace] bead vertex normal folded past a geometric face normal.');
    }
    localVertexNormals.push([nx / len, ny / len]);
  }
  // Layout per bead: [front ring n][back ring n] (+0.5 / -0.5 along local Z, the extrusion axis).
  const vertexCount = 2 * n;
  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const faceNormals = new Float32Array(n * 3);
  const uvs = new Float32Array(vertexCount * 2);
  for (let i = 0; i < n; i++) {
    const [x, y] = profile[i];
    const [nx, ny] = localVertexNormals[i];
    faceNormals[i * 3] = edgeNormals[i][0];
    faceNormals[i * 3 + 1] = edgeNormals[i][1];
    faceNormals[i * 3 + 2] = 0;
    for (let side = 0; side < 2; side++) {
      const idx = side === 0 ? i : n + i;
      const z = side === 0 ? 0.5 : -0.5;
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;
      normals[idx * 3] = nx;
      normals[idx * 3 + 1] = ny;
      normals[idx * 3 + 2] = 0;
      uvs[idx * 2] = side === 0 ? 1 : 0;
      uvs[idx * 2 + 1] = i / Math.max(1, n - 1);
    }
  }
  const indexList: number[] = [];
  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    indexList.push(i, n + i, n + next, i, n + next, next);
  }
  // Winding check: every emitted triangle's geometric normal must agree with the outward
  // face normal of its profile edge (the same check also guards the front/back ring layout).
  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    const a = i;
    const b = n + i;
    const c = n + next;
    const e1x = positions[b * 3] - positions[a * 3];
    const e1y = positions[b * 3 + 1] - positions[a * 3 + 1];
    const e1z = positions[b * 3 + 2] - positions[a * 3 + 2];
    const e2x = positions[c * 3] - positions[a * 3];
    const e2y = positions[c * 3 + 1] - positions[a * 3 + 1];
    const e2z = positions[c * 3 + 2] - positions[a * 3 + 2];
    const cx = e1y * e2z - e1z * e2y;
    const cy = e1z * e2x - e1x * e2z;
    const cz = e1x * e2y - e1y * e2x;
    if (cx * edgeNormals[i][0] + cy * edgeNormals[i][1] + cz * 0 <= 0) {
      throw new Error('[PathTrace] bead template triangle winding points inward.');
    }
    // The second triangle of the quad shares the same orientation test.
    const d = next;
    const f1x = positions[c * 3] - positions[a * 3];
    const f1y = positions[c * 3 + 1] - positions[a * 3 + 1];
    const f1z = positions[c * 3 + 2] - positions[a * 3 + 2];
    const f2x = positions[d * 3] - positions[a * 3];
    const f2y = positions[d * 3 + 1] - positions[a * 3 + 1];
    const f2z = positions[d * 3 + 2] - positions[a * 3 + 2];
    const dx = f1y * f2z - f1z * f2y;
    const dy = f1z * f2x - f1x * f2z;
    const dz = f1x * f2y - f1y * f2x;
    if (dx * edgeNormals[i][0] + dy * edgeNormals[i][1] + dz * 0 <= 0) {
      throw new Error('[PathTrace] bead template second triangle winding points inward.');
    }
  }
  cachedBeadTemplate = {
    positions,
    normals,
    faceNormals,
    uvs,
    indices: new Uint32Array(indexList),
    vertexCount,
    indexCount: indexList.length,
    profileSides: n,
  };
  return cachedBeadTemplate;
}

/**
 * Collects the InstancedMesh batches for three-gpu-pathtracer. Its StaticGeometryGenerator
 * ignores InstancedMesh.instanceMatrix / instanceColor, so every valid visible instance is baked
 * into an indexed BufferGeometry with per-vertex linear colors. Invalid/non-finite
 * transforms, non-positive determinants and degenerate <0.04 mm extrusion segments are dropped
 * before any BVH work begins.
 */
function analyzeInstancedModel(group: THREE.Group): InstancedModelPlan {
  group.updateMatrixWorld(true);
  const template = getPathTraceBeadTemplate();
  const parts: InstancedGeometryPart[] = [];
  let totalVertices = 0;
  let totalIndices = 0;
  let totalInstances = 0;
  let removedInvalidInstances = 0;
  let removedShortInstances = 0;
  const worldMatrix = new THREE.Matrix4();
  const endA = new THREE.Vector3();
  const endB = new THREE.Vector3();

  group.traverseVisible((obj) => {
    if (!(obj instanceof THREE.InstancedMesh)) return;
    const geometry = obj.geometry;
    const position = geometry.getAttribute('position');
    const normal = geometry.getAttribute('normal');
    const index = geometry.getIndex();
    if (!position || !normal || !index) {
      throw new Error('模型缺少光追烘焙所需的 position / normal / index 几何属性。');
    }
    if (!obj.instanceColor) {
      throw new Error('模型实例缺少颜色属性，无法正确映射挤出线颜色。');
    }
    if (obj.count <= 0) return;

    const colorsArray = obj.instanceColor.array as Float32Array;
    if (colorsArray.length < obj.count * 3) {
      throw new Error('模型实例颜色数据少于实例数量，无法完整映射挤出线颜色。');
    }
    const matrices = obj.instanceMatrix.array as Float32Array;
    const valid: number[] = [];
    for (let inst = 0; inst < obj.count; inst++) {
      const base = inst * 16;
      let finite = true;
      for (let k = 0; k < 16; k++) {
        if (!Number.isFinite(matrices[base + k])) {
          finite = false;
          break;
        }
      }
      if (!finite) {
        removedInvalidInstances++;
        continue;
      }
      worldMatrix.fromArray(matrices, base).premultiply(obj.matrixWorld);
      const elements = worldMatrix.elements;
      let worldFinite = true;
      for (let k = 0; k < 16; k++) {
        if (!Number.isFinite(elements[k])) {
          worldFinite = false;
          break;
        }
      }
      const det = worldMatrix.determinant();
      if (!worldFinite || !Number.isFinite(det) || !(det > 1e-12)) {
        removedInvalidInstances++;
        continue;
      }
      endA.set(0, 0, -0.5).applyMatrix4(worldMatrix);
      endB.set(0, 0, 0.5).applyMatrix4(worldMatrix);
      const length = endA.distanceTo(endB);
      if (!Number.isFinite(length) || length < PATH_TRACE_MIN_SEGMENT_MM) {
        removedShortInstances++;
        continue;
      }
      valid.push(inst);
    }
    if (valid.length === 0) return;
    parts.push({
      mesh: obj,
      instanceColor: colorsArray,
      validInstances: new Uint32Array(valid),
    });
    totalVertices += valid.length * template.vertexCount;
    totalIndices += valid.length * template.indexCount;
    totalInstances += valid.length;
  });

  if (parts.length === 0 || totalInstances === 0) {
    throw new Error('当前模型没有有效的可见挤出线段（实例变换非法或线段均短于 0.04mm）。');
  }
  return {
    parts,
    totalVertices,
    totalIndices,
    totalInstances,
    hasUv: true,
    template,
    removedInvalidInstances,
    removedShortInstances,
  };
}

/**
 * Fast, allocation-free preflight: counts the visible baked instances and predicts the path
 * tracer's peak working set. It does not allocate geometry, build a BVH, or touch WebGL.
 */
export function predictPathTraceCost(
  group: THREE.Group,
  width: number,
  height: number
): PathTraceCostEstimate {
  const plan = analyzeInstancedModel(group);
  const memory = estimatePathTraceMemory(
    plan.totalVertices,
    plan.totalIndices,
    width,
    height
  );
  return {
    ...memory,
    totalInstances: plan.totalInstances,
    totalVertices: plan.totalVertices,
    totalIndices: plan.totalIndices,
    removedInvalidInstances: plan.removedInvalidInstances,
    removedShortInstances: plan.removedShortInstances,
  };
}

async function bakeInstancedModel(
  plan: InstancedModelPlan,
  isCancelled: () => boolean
): Promise<{
  geometry: THREE.BufferGeometry;
  instances: number;
  triangles: number;
}> {
  const { parts, totalVertices, totalIndices, totalInstances, template } = plan;
  const positions = new Float32Array(totalVertices * 3);
  const normals = new Float32Array(totalVertices * 3);
  const colors = new Float32Array(totalVertices * 4);
  // PathTracingSceneGenerator always feeds a tangent attribute to AttributesTextureArray.
  // Our asset materials have no normal maps, so a zero tangent avoids a costly computeTangents()
  // pass over millions of baked vertices while keeping the expected attribute layout.
  const tangents = new Float32Array(totalVertices * 4);
  const uvs = new Float32Array(totalVertices * 2);
  const indices = new Uint32Array(totalIndices);
  const worldMatrix = new THREE.Matrix4();
  const normalMatrix = new THREE.Matrix3();
  const pos = new THREE.Vector3();
  const nrm = new THREE.Vector3();
  const profileSides = template.profileSides;
  // Per-instance world-space face normals (profile edges). The shading normals of a bead are
  // rebuilt as world-space angle bisectors of these: normalMatrix transforms face normals and
  // vertex normals identically, so the ANGLE between them (the shadow-terminator driver) is
  // only correct if the bisector is taken after the vertex-stage normal transform.
  const worldFaceNormals = new Float32Array(profileSides * 3);
  const layerScale = 1 - PATH_TRACE_LAYER_HEIGHT_RELIEF;

  let vertexCursor = 0;
  let indexCursor = 0;
  let instanceOffset = 0;
  let processedInstances = 0;
  for (const part of parts) {
    const mesh = part.mesh;
    const matrixArray = mesh.instanceMatrix.array as Float32Array;
    const colorsArray = part.instanceColor;
    const vertexCount = template.vertexCount;
    const indexCount = template.indexCount;

    for (let validSlot = 0; validSlot < part.validInstances.length; validSlot++) {
      const inst = part.validInstances[validSlot];
      worldMatrix.fromArray(matrixArray, inst * 16).premultiply(mesh.matrixWorld);
      // Relieve local layer-height axis (bead local Y) by 1.5%; other axes are untouched.
      worldMatrix.elements[4] *= layerScale;
      worldMatrix.elements[5] *= layerScale;
      worldMatrix.elements[6] *= layerScale;
      normalMatrix.getNormalMatrix(worldMatrix);
      for (let f = 0; f < profileSides; f++) {
        nrm
          .set(template.faceNormals[f * 3], template.faceNormals[f * 3 + 1], template.faceNormals[f * 3 + 2])
          .applyMatrix3(normalMatrix);
        if (!Number.isFinite(nrm.x + nrm.y + nrm.z) || nrm.lengthSq() < 1e-12) {
          nrm.set(0, 1, 0);
        } else {
          nrm.normalize();
        }
        worldFaceNormals[f * 3] = nrm.x;
        worldFaceNormals[f * 3 + 1] = nrm.y;
        worldFaceNormals[f * 3 + 2] = nrm.z;
      }
      const colorOffset = inst * 3;
      const rawR = colorsArray[colorOffset];
      const rawG = colorsArray[colorOffset + 1];
      const rawB = colorsArray[colorOffset + 2];
      const r = Math.min(0.95, Math.max(0.005, Number.isFinite(rawR) ? rawR : 0.8));
      const g = Math.min(0.95, Math.max(0.005, Number.isFinite(rawG) ? rawG : 0.8));
      const b = Math.min(0.95, Math.max(0.005, Number.isFinite(rawB) ? rawB : 0.8));

      for (let v = 0; v < vertexCount; v++) {
        const v3 = v * 3;
        pos
          .set(template.positions[v3], template.positions[v3 + 1], template.positions[v3 + 2])
          .applyMatrix4(worldMatrix);
        // Ring layout is [front 0..n-1][back 0..n-1]; both rings share the profile vertex index.
        const profileIndex = v % profileSides;
        const facePrev = (profileIndex + profileSides - 1) % profileSides;
        const faceNext = profileIndex;
        nrm.set(
          worldFaceNormals[facePrev * 3] + worldFaceNormals[faceNext * 3],
          worldFaceNormals[facePrev * 3 + 1] + worldFaceNormals[faceNext * 3 + 1],
          worldFaceNormals[facePrev * 3 + 2] + worldFaceNormals[faceNext * 3 + 2]
        );
        if (!Number.isFinite(pos.x + pos.y + pos.z)) pos.set(0, 0, 0);
        if (!Number.isFinite(nrm.x + nrm.y + nrm.z) || nrm.lengthSq() < 1e-12) {
          // Degenerate instance: fall back to the transformed local bisector, then +Y.
          nrm
            .set(template.normals[v3], template.normals[v3 + 1], template.normals[v3 + 2])
            .applyMatrix3(normalMatrix);
        }
        if (!Number.isFinite(nrm.x + nrm.y + nrm.z) || nrm.lengthSq() < 1e-12) {
          nrm.set(0, 1, 0);
        } else {
          nrm.normalize();
        }
        const outPos = (vertexCursor + v) * 3;
        positions[outPos] = pos.x;
        positions[outPos + 1] = pos.y;
        positions[outPos + 2] = pos.z;
        normals[outPos] = nrm.x;
        normals[outPos + 1] = nrm.y;
        normals[outPos + 2] = nrm.z;

        const outColor = (vertexCursor + v) * 4;
        colors[outColor] = r;
        colors[outColor + 1] = g;
        colors[outColor + 2] = b;
        colors[outColor + 3] = 1;

        const outUv = (vertexCursor + v) * 2;
        uvs[outUv] = template.uvs[v * 2];
        uvs[outUv + 1] = template.uvs[v * 2 + 1];
      }

      for (let k = 0; k < indexCount; k++) {
        indices[indexCursor++] = instanceOffset + template.indices[k];
      }
      vertexCursor += vertexCount;
      instanceOffset += vertexCount;
      processedInstances++;
      if (processedInstances % BAKE_YIELD_INSTANCES === 0) {
        if (isCancelled()) throw new Error('光追渲染已取消');
        await new Promise<void>((resolve) => setTimeout(resolve, 0));
        if (isCancelled()) throw new Error('光追渲染已取消');
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.name = 'GRenderPathTraceBakedModelGeometry';
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  geometry.setAttribute('tangent', new THREE.BufferAttribute(tangents, 4));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  return { geometry, instances: totalInstances, triangles: totalIndices / 3 };
}

function findFilamentMaterial(group: THREE.Group): THREE.MeshPhysicalMaterial | null {
  let found: THREE.MeshPhysicalMaterial | null = null;
  group.traverseVisible((obj) => {
    if (found) return;
    if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshPhysicalMaterial) {
      found = obj.material;
    }
  });
  return found;
}

/**
 * Path tracing ignores MeshPhysicalMaterial.onBeforeCompile, so build a dedicated material from
 * the real PBR parameters and let the baked vertex color attribute carry the TD/view colors.
 * Plastic remains opaque (transmission = 0) so PLA never turns into glass.
 */
function createPathTracingModelMaterial(source: THREE.MeshPhysicalMaterial | null): THREE.MeshPhysicalMaterial {
  const clampParam = (value: number | undefined, fallback: number, min: number, max: number): number => {
    const v = typeof value === 'number' && Number.isFinite(value) ? value : fallback;
    return Math.min(max, Math.max(min, v));
  };
  return new THREE.MeshPhysicalMaterial({
    name: 'PathTraceFilamentMaterial',
    color: new THREE.Color(0xffffff),
    vertexColors: true,
    // Smooth world-space vertex normals must reach the BSDF: flatShading: true replaced them
    // with one constant face normal and turned every bead into a flat colour band. The low-poly
    // shadow-terminator problem that originally motivated flat shading is now solved at the
    // source: the 12-sided aspect-aware profile + world-space bisector normals keep the shading
    // normal within ~17-24° of its geometric face for aspect-ratio-1..6 beads (used to be 40-63°),
    // and a 30° hard normal guard in the physical material protects pathological aspect ratios.
    flatShading: false,
    roughness: clampParam(source?.roughness, 0.42, 0.08, 1),
    metalness: clampParam(source?.metalness, 0, 0, 1),
    clearcoat: clampParam(source?.clearcoat, 0, 0, 1),
    clearcoatRoughness: clampParam(source?.clearcoatRoughness, 0.35, 0.08, 1),
    ior: clampParam(source?.ior, 1.46, 1, 1.8),
    envMapIntensity: clampParam(source?.envMapIntensity, 0.5, 0, 1.5),
    sheen: clampParam(source?.sheen, 0, 0, 1),
    sheenRoughness: clampParam(source?.sheenRoughness, 0.5, 0.08, 1),
    sheenColor: source?.sheenColor.clone() ?? new THREE.Color(0xffffff),
    specularIntensity: clampParam(source?.specularIntensity, 1, 0, 1),
    transparent: false,
    opacity: 1,
    depthWrite: true,
    transmission: 0,
    thickness: 0,
    emissive: new THREE.Color(0x000000),
    emissiveIntensity: 0,
  });
}

/**
 * Diagnostic only (normal_shading / normal_geo): replaces the radiance of the primary hit with
 * the normal the path tracer actually used, encoded as N*0.5+0.5 in world space. The value is
 * written as linear light that sRGB-encodes back to exactly N*0.5+0.5 on screen (tone mapping is
 * disabled for these modes by the session). Never applied when the diagnostic mode is 'off'.
 *  - normal_shading: surf.normal      = what BSDF / NEE / MIS really shade with (interpolated,
 *                                       smoothly varying world normal after the terminator guard)
 *  - normal_geo:     surf.faceNormal  = triangle geometric normal from the BVH hit
 */
const PATH_TRACE_DIAG_NORMAL_MARKER = 'scatterRec = bsdfSample( - ray.direction, surf );';

/**
 * Shadow-terminator safety net applied to the pinned physical material's fragment shader string
 * (never to node_modules). It clamps a shading normal that strays more than 30° from its triangle's
 * geometric normal, rotating it back in the plane spanned by the two normals and rebuilding the
 * BSDF frames. The refined bead profile stays below ~24° for normal print aspect ratios (1-6), so
 * this guard is dormant there and cannot flatten the restored highlight; it exists for extreme
 * width/layer-height ratios (or future geometry) where linear normal interpolation could
 * otherwise tilt the shading normal towards/below the geometric horizon and cause the historical
 * grazing shadow-terminator black samples.
 *
 * three-gpu-pathtracer 0.0.28 has no terminator offset option; it only rejects scatter directions
 * that lie between the shading-normal and geometric-normal planes (isDirectionValid), which is not
 * sufficient once the two normals diverge widely. Clamping the normal keeps that rejection rare.
 */
const PATH_TRACE_TERMINATOR_GUARD_MAX_DEG = 30;
const PATH_TRACE_TERMINATOR_GUARD_TAG = 'GRender shadow-terminator shading-normal guard v1';
const PATH_TRACE_SHADER_CACHE_KEY = 'grender-pt-physical-v2-terminator30-firefly';

function patchPathTracerTerminatorGuard(material: InternalMaterial): boolean {
  const source = material.fragmentShader;
  if (
    typeof source !== 'string' ||
    source.split(PATH_TRACE_DIAG_NORMAL_MARKER).length !== 2
  ) {
    console.warn(
      '[PathTrace] 无法在 three-gpu-pathtracer 0.0.28 的片段着色器中唯一定位 BSDF 采样点，跳过阴影终结线法线保护补丁（几何剖面与平滑法线仍然生效）。'
    );
    return false;
  }
  if (source.includes(PATH_TRACE_TERMINATOR_GUARD_TAG)) return true;
  const maxRad = THREE.MathUtils.degToRad(PATH_TRACE_TERMINATOR_GUARD_MAX_DEG);
  const cosMax = Math.cos(maxRad).toFixed(7);
  const sinMax = Math.sin(maxRad).toFixed(7);
  const patch = [
    `// ${PATH_TRACE_TERMINATOR_GUARD_TAG}: clamp shading normal to ${PATH_TRACE_TERMINATOR_GUARD_MAX_DEG} degrees from its geometric face normal.`,
    '{',
    '  vec3 grGeoN = normalize( surf.faceNormal );',
    '  vec3 grShadeN = normalize( surf.normal );',
    '  float grShadeCos = dot( grShadeN, grGeoN );',
    `  if ( grShadeCos < ${cosMax} ) {`,
    '    vec3 grTangent = grShadeN - grGeoN * grShadeCos;',
    '    float grTangentLen = length( grTangent );',
    '    if ( grTangentLen > 1e-6 ) {',
    `      grShadeN = normalize( grGeoN * ${cosMax} + grTangent / grTangentLen * ${sinMax} );`,
    '    } else {',
    '      grShadeN = grGeoN;',
    '    }',
    '    surf.normal = grShadeN;',
    '    surf.normalBasis = getBasisFromNormal( grShadeN );',
    '    surf.normalInvBasis = inverse( surf.normalBasis );',
    '    // Keep the clearcoat lobe in the same clamped frame so it cannot reintroduce the terminator.',
    '    surf.clearcoatNormal = grShadeN;',
    '    surf.clearcoatBasis = surf.normalBasis;',
    '    surf.clearcoatInvBasis = surf.normalInvBasis;',
    '  }',
    '}',
    PATH_TRACE_DIAG_NORMAL_MARKER,
  ].join('\n');
  material.fragmentShader = source.replace(PATH_TRACE_DIAG_NORMAL_MARKER, patch);
  material.customProgramCacheKey = () => PATH_TRACE_SHADER_CACHE_KEY;
  return true;
}

function patchPathTracerDiagnosticNormals(
  material: InternalMaterial,
  mode: 'normal_shading' | 'normal_geo'
): void {
  const source = material.fragmentShader;
  if (
    typeof source !== 'string' ||
    source.split(PATH_TRACE_DIAG_NORMAL_MARKER).length !== 2
  ) {
    throw new Error(
      '[PathTraceDiag] 无法在 three-gpu-pathtracer 0.0.28 的片段着色器中定位法线输出注入点（版本不匹配？）。'
    );
  }
  const normalExpr = mode === 'normal_shading' ? 'surf.normal' : 'surf.faceNormal';
  const patch = [
    `// GRender diagnostic: ${mode}`,
    'if ( state.firstRay ) {',
    `  vec3 grDiagN = normalize( ${normalExpr} );`,
    '  vec3 grDiagC = clamp( grDiagN * 0.5 + 0.5, 0.0, 1.0 );',
    '  grDiagC = mix( grDiagC / 12.92, pow( ( grDiagC + 0.055 ) / 1.055, vec3( 2.4 ) ), step( vec3( 0.04045 ), grDiagC ) );',
    '  gl_FragColor = vec4( grDiagC, 1.0 );',
    '  break;',
    '}',
    PATH_TRACE_DIAG_NORMAL_MARKER,
  ].join('\n');
  material.fragmentShader = source.replace(PATH_TRACE_DIAG_NORMAL_MARKER, patch);
  material.customProgramCacheKey = () => `${PATH_TRACE_SHADER_CACHE_KEY}|diag-${mode}`;
}

function disposeSafely(resource: { dispose?: () => void } | null | undefined, label: string): void {
  if (!resource || typeof resource.dispose !== 'function') return;
  try {
    resource.dispose();
  } catch (err) {
    console.warn(`[PathTrace] disposal failed for ${label}:`, err);
  }
}

function patchPathTracerFireflyClamp(material: InternalMaterial): void {
  const source = material.fragmentShader;
  if (typeof source !== 'string' || !source.includes(PATH_TRACE_FIREFLY_MARKER)) {
    console.warn(
      '[PathTrace] 当前 three-gpu-pathtracer 的 physical material 片段与已核对的 0.0.28 不一致，跳过单采样萤火虫钳位补丁。'
    );
    return;
  }
  if (source.includes(PATH_TRACE_FIREFLY_PATCH_TAG)) return;
  const knee = PATH_TRACE_RADIANCE_SOFT_KNEE.toFixed(4);
  const span = (PATH_TRACE_RADIANCE_SOFT_MAX - PATH_TRACE_RADIANCE_SOFT_KNEE).toFixed(4);
  const patch = [
    `// ${PATH_TRACE_FIREFLY_PATCH_TAG}: 0.0.28 has no built-in firefly clamp uniform.`,
    'float grFireflyLum = max( dot( gl_FragColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ), 0.0 );',
    `if ( grFireflyLum > ${knee} ) {`,
    `  float grFireflyMapped = ${knee} + ${span} * ( 1.0 - exp( -( grFireflyLum - ${knee} ) / ${span} ) );`,
    '  gl_FragColor.rgb *= grFireflyMapped / max( grFireflyLum, 1e-6 );',
    '}',
    PATH_TRACE_FIREFLY_MARKER,
  ].join('\n');
  material.fragmentShader = source.replace(PATH_TRACE_FIREFLY_MARKER, patch);
  // Make sure a cached program compiled from an unpatched source can never be reused.
  material.customProgramCacheKey = () => PATH_TRACE_SHADER_CACHE_KEY;
}

export class PathTracingSession {
  private readonly opts: PathTracingSessionOptions;
  private readonly targetSpp: number;
  private readonly denoiseEnabled: boolean;
  private readonly diagMode: PathTraceDiagMode;
  /** Facts collected while building the proxy scene, published with the diagnostic report. */
  private diagFacts: Record<string, unknown> = {};
  private hostActive: boolean;

  private pathTracer: WebGLPathTracer | null = null;
  private worker: ViteMeshBVHWorker | null = null;
  private bakedGeometry: THREE.BufferGeometry | null = null;
  private modelMaterial: THREE.MeshPhysicalMaterial | null = null;
  private proxyScene: THREE.Scene | null = null;
  private terminatorGuardApplied = false;
  private envTexture: THREE.Texture | null = null;
  private ownsEnvTexture = false;
  private readonly protectedTextures = new Set<THREE.Texture>();

  private started = false;
  private disposed = false;
  private phase: PathTracePhase = 'building';
  private completing = false;
  private programReady = false;
  private usedFallbackEnvironment = false;
  private rafId = 0;
  private compileTickerId: number | null = null;
  private elapsedMs = 0;
  private memoryUsedBytes = 0;
  private memoryTotalBytes = 0;
  private memoryStopThresholdBytes = 0;
  private segmentStartAt: number | null = null;
  private recentSamples: Array<{ elapsed: number; samples: number }> = [];
  private disposedResources = new Set<{ dispose?: () => void }>();
  private previousCheckShaderErrors: boolean | null = null;
  private previousToneMapping: THREE.ToneMapping | null = null;
  private hdrCopyTarget: THREE.WebGLRenderTarget | null = null;
  private denoisePipeline: PathTraceDenoisePipeline | null = null;
  private finalSamples = 0;
  private finalCompletedSpp = 0;
  private denoiseWaitResolve: (() => void) | null = null;
  private denoiseRafId = 0;
  private denoiseFallbackTimer = 0;

  private readonly onContextLost = (event: Event) => {
    event.preventDefault();
    if (this.phase === 'complete') return;
    this.fail(new Error('WebGL2 上下文丢失（光追渲染上下文丢失）'));
  };

  constructor(options: PathTracingSessionOptions) {
    this.opts = options;
    this.targetSpp = Math.max(1, Math.floor(options.targetSpp));
    this.hostActive = options.hostActive;
    this.diagMode = options.diagMode ?? getPathTraceDiagMode();
    // raw_no_denoise bypasses the à-trous stage; the two normal-visualisation modes must also
    // bypass it (a denoiser would filter the encoded normals).
    this.denoiseEnabled =
      options.denoise !== false &&
      this.diagMode !== 'raw_no_denoise' &&
      this.diagMode !== 'normal_shading' &&
      this.diagMode !== 'normal_geo';
  }

  public start(): void {
    if (this.started || this.disposed) return;
    this.started = true;
    void this.run();
  }

  public stopAndViewCurrent(): void {
    if (this.disposed || this.completing || this.phase !== 'sampling') return;
    const tracer = this.pathTracer;
    if (!tracer) return;
    if (!tracer || tracer.samples < 1 - 1e-6) return;
    this.finishSampling(true);
  }

  public setHostActive(active: boolean): void {
    if (this.disposed) return;
    this.hostActive = active;
    if (!active) {
      if (this.phase === 'sampling' && !this.completing && this.segmentStartAt !== null) {
        this.elapsedMs += Math.max(0, performance.now() - this.segmentStartAt);
        this.segmentStartAt = null;
        this.cancelScheduled();
        this.emitProgress('sampling', false);
      }
      return;
    }
    if (this.phase === 'sampling' && !this.completing && this.segmentStartAt === null) {
      this.segmentStartAt = performance.now();
      this.emitProgress('sampling', false);
      if (this.programReady) this.scheduleNextStep();
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.cancelScheduled();
    this.cancelDenoiseYield();
    this.stopCompileTicker();
    this.segmentStartAt = null;
    if (this.previousCheckShaderErrors !== null) {
      this.opts.renderer.debug.checkShaderErrors = this.previousCheckShaderErrors;
      this.previousCheckShaderErrors = null;
    }
    this.opts.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLost);

    // Free the BVH/accumulation buffers first, then the denoise-only targets. This mirrors the
    // staged release used between sampling and post-processing so the 5K working set never holds
    // the path tracer and the ping-pong pipeline at the same time.
    this.releasePathTracerResources();
    this.disposeDenoiseResources();
    this.releaseProxyResources();
    if (this.ownsEnvTexture) {
      this.disposeTextureIfOwned(this.envTexture);
    }
    this.envTexture = null;
    this.protectedTextures.clear();
    if (this.previousToneMapping !== null) {
      this.opts.renderer.toneMapping = this.previousToneMapping;
      this.previousToneMapping = null;
    }
  }

  /** Immediately disposes the path tracer, BVH attributes, workers and internal accumulation targets. */
  private releasePathTracerResources(): void {
    const tracer = this.pathTracer;
    this.pathTracer = null;
    const internal = tracer as unknown as InternalPathTracer | null;
    if (tracer) {
      try {
        tracer.dispose();
      } catch (err) {
        console.warn('[PathTrace] WebGLPathTracer.dispose failed:', err);
      }
      const renderers = [internal?._pathTracer, internal?._lowResPathTracer];
      for (const renderer of renderers) {
        if (!renderer) continue;
        try {
          renderer.dispose?.();
        } catch (err) {
          console.warn('[PathTrace] path tracing render target disposal failed:', err);
        }
      }

      const materials = new Set<InternalMaterial>();
      for (const renderer of renderers) {
        if (renderer?.material) materials.add(renderer.material);
        if (renderer?._blendQuad?.material) materials.add(renderer._blendQuad.material);
      }
      for (const material of materials) {
        const uniforms = material.uniforms;
        if (uniforms) {
          for (const uniform of Object.values(uniforms)) {
            this.disposeUniformValue(uniform?.value);
          }
          const lightsUniform = uniforms.lights?.value as { tex?: THREE.Texture } | undefined;
          if (lightsUniform?.tex) this.disposeTextureIfOwned(lightsUniform.tex);
        }
        disposeSafely(material, 'path-tracing material');
      }

      try {
        internal?._generator?.geometry?.dispose();
        internal?._generator?.staticGeometryGenerator?._intermediateGeometry?.forEach((geo) => geo.dispose());
      } catch (err) {
        console.warn('[PathTrace] BVH staging geometry disposal failed:', err);
      }
      this.disposeTextureIfOwned(internal?._internalBackground);
      this.disposeTextureIfOwned(internal?._colorBackground);
    }

    if (this.worker) {
      try {
        this.worker.dispose();
      } catch (err) {
        console.warn('[PathTrace] BVH worker disposal failed:', err);
      }
      this.worker = null;
    }
    this.programReady = false;
  }

  /** Disposes the baked geometry / proxy scene after the aligned G-buffers have been rendered. */
  private releaseProxyResources(): void {
    const proxyScene = this.proxyScene;
    if (proxyScene) {
      proxyScene.environment = null;
      proxyScene.background = null;
      proxyScene.clear();
    }
    this.proxyScene = null;
    disposeSafely(this.bakedGeometry, 'baked model geometry');
    this.bakedGeometry = null;
    disposeSafely(this.modelMaterial, 'path-tracing filament material');
    this.modelMaterial = null;
  }

  private disposeHdrCopy(): void {
    const copy = this.hdrCopyTarget;
    this.hdrCopyTarget = null;
    if (copy) disposeSafely(copy, 'path-tracing linear HDR copy');
  }

  private disposeDenoiseResources(): void {
    this.disposeHdrCopy();
    const pipeline = this.denoisePipeline;
    this.denoisePipeline = null;
    if (pipeline) {
      try {
        pipeline.dispose();
      } catch (err) {
        console.warn('[PathTrace] denoise pipeline disposal failed:', err);
      }
    }
  }

  private async run(): Promise<void> {
    try {
      this.opts.sourceScene.updateMatrixWorld(true);
      const modelPlan = analyzeInstancedModel(this.opts.modelGroup);
      const memory = estimatePathTraceMemory(
        modelPlan.totalVertices,
        modelPlan.totalIndices,
        this.opts.width,
        this.opts.height
      );
      this.memoryUsedBytes = memory.usedBytes;
      this.memoryTotalBytes = memory.totalBytes;
      this.memoryStopThresholdBytes = memory.stopThresholdBytes;
      this.emitProgress('building', false);
      if (memory.overLimit && !this.opts.allowMemoryOverLimit) {
        throw new Error(
          `光追内存即将达到上限：预计峰值占用 ${formatPathTraceBytes(memory.usedBytes)}，` +
            `为当前可用内存总量 ${formatPathTraceBytes(memory.totalBytes)} 的 ${(memory.ratio * 100).toFixed(1)}%` +
            `（强制停止阈值 ${Math.round(PATH_TRACE_MEMORY_STOP_RATIO * 100)}%）。` +
            '已停止并释放临时资源；请关闭“显示全部结构”、减少装配物体数量，或降低输出分辨率后重试。'
        );
      }

      const env = await this.opts.resolveEnvironment();
      if (this.disposed) return;
      // Let the modal paint the memory comparison before allocating/expanding the baked buffers.
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      if (this.disposed) return;
      this.usedFallbackEnvironment = env.isFallback || !env.texture;
      await this.buildProxyScene(env, modelPlan);
      if (this.disposed) return;

      this.emitProgress('building', false);
      // Some ANGLE backends spend tens of seconds inside gl.getProgramInfoLog for the very
      // large path tracing shader, even after KHR_parallel_shader_compile reports completion.
      // Suppress Three's diagnostic-only info-log fetch while the program is first used so the
      // render loop and the cancel button stay responsive, then restore the user's setting.
      this.previousCheckShaderErrors = this.opts.renderer.debug.checkShaderErrors;
      this.opts.renderer.debug.checkShaderErrors = false;
      const tracer = new WebGLPathTracer(this.opts.renderer);
      this.pathTracer = tracer;
      this.opts.renderer.domElement.addEventListener('webglcontextlost', this.onContextLost, false);

      tracer.renderDelay = 0;
      // minSamples = 0 + fadeDuration = 0 lets every completed tile be presented immediately.
      tracer.minSamples = 0;
      tracer.fadeDuration = 0;
      tracer.dynamicLowRes = false;
      tracer.rasterizeScene = false;
      tracer.renderToCanvas = true;
      tracer.synchronizeRenderSize = true;
      tracer.renderScale = 1;
      const diagOpaqueOneBounce = this.diagMode === 'opaque_1bounce';
      // opaque_1bounce: direct light (NEE: area light + HDR) only, no indirect GI, no transmissive hops.
      tracer.bounces = diagOpaqueOneBounce ? 1 : PATH_TRACE_BOUNCES;
      tracer.transmissiveBounces = diagOpaqueOneBounce ? 0 : PATH_TRACE_TRANSMISSIVE_BOUNCES;
      tracer.filterGlossyFactor = PATH_TRACE_FILTER_GLOSSY;
      tracer.multipleImportanceSampling = true;
      const tileGrid = choosePathTraceTiles(this.opts.width, this.opts.height);
      tracer.tiles.set(tileGrid.x, tileGrid.y);

      const internal = tracer as unknown as InternalPathTracer;
      if (internal._generator) {
        // uv2 is unused by our materials. Keeping tangent (zero-filled below) is required by
        // WebGLPathTracer's attributesArray.updateFrom() call and avoids an unnecessary pass.
        internal._generator.attributes = ['position', 'normal', 'color', 'tangent', 'uv'];
      }
      // The final path-traced image (and its progressive preview) share one output transform:
      // linear HDR -> THREE.AgXToneMapping -> sRGB. The raster workflow keeps its Neutral stack;
      // the previous tone mapping is restored when this session is disposed.
      const diagNormalMode =
        this.diagMode === 'normal_shading' || this.diagMode === 'normal_geo' ? this.diagMode : null;
      this.previousToneMapping = this.opts.renderer.toneMapping;
      // Normal visualisation must reach the canvas as exact N*0.5+0.5: no tone mapping there.
      this.opts.renderer.toneMapping = diagNormalMode
        ? THREE.NoToneMapping
        : THREE.AgXToneMapping;
      // 0.0.28 has no firefly-clamp API: patch the pinned physical material before first compile.
      if (internal._pathTracer?.material) {
        this.terminatorGuardApplied = patchPathTracerTerminatorGuard(internal._pathTracer.material);
        patchPathTracerFireflyClamp(internal._pathTracer.material);
        if (diagNormalMode) {
          patchPathTracerDiagnosticNormals(internal._pathTracer.material, diagNormalMode);
        }
      }
      this.publishDiagReport(tracer);

      this.worker = new ViteMeshBVHWorker();
      tracer.setBVHWorker(
        this.worker as unknown as Parameters<WebGLPathTracer['setBVHWorker']>[0]
      );

      await tracer.setSceneAsync(this.proxyScene!, this.opts.camera);
      if (this.disposed) return;

      // Align the compile-time defines with the first real sample *before* any program is
      // built. Without this, PhysicalPathTracingMaterial.onBeforeRender() triggers three
      // sequential recompilations on the first sample (DOF/background/fog), which makes an
      // already large ANGLE shader program even slower to compile. Setting the final defines
      // directly keeps the material version untouched, so we compile exactly once here.
      const pathTracerMaterial = internal._pathTracer?.material;
      if (pathTracerMaterial?.defines) {
        pathTracerMaterial.defines.FEATURE_DOF = 0;
        pathTracerMaterial.defines.FEATURE_FOG = 0;
        pathTracerMaterial.defines.FEATURE_BACKGROUND_MAP = pathTracerMaterial.uniforms?.backgroundMap?.value
          ? 1
          : 0;
      }
      // From the user's perspective shader compilation is already part of "sampling":
      // BVH construction is complete and the first pixels are being prepared.
      this.phase = 'sampling';
      if (this.hostActive) this.segmentStartAt = performance.now();
      this.emitProgress('sampling', false);

      const fullScreenMesh = internal._pathTracer?._fsQuad?._mesh;
      if (fullScreenMesh) {
        // Start the parallel shader link now while the progress UI/× remain available.
        this.startCompileTicker();
        await (this.opts.renderer.compileAsync as unknown as (scene: THREE.Object3D) => Promise<void>).call(
          this.opts.renderer,
          fullScreenMesh
        );
        this.stopCompileTicker();
        if (this.disposed) return;
      }

      this.programReady = true;
      if (this.hostActive) {
        if (this.segmentStartAt === null) {
          this.segmentStartAt = performance.now();
          this.emitProgress('sampling', false);
        }
        this.scheduleNextStep();
      }
    } catch (err) {
      if (!this.disposed) this.fail(err);
    }
  }

  /** Publishes (console + window.GRenderDiag.lastPathTraceDiagReport) the effective parameters of this run. */
  private publishDiagReport(tracer: WebGLPathTracer): void {
    if (this.diagMode === 'off') return;
    const mat = this.modelMaterial;
    publishPathTraceDiagReport({
      mode: this.diagMode,
      timestamp: new Date().toISOString(),
      outputSize: `${this.opts.width}x${this.opts.height}`,
      targetSpp: this.targetSpp,
      denoiseApplied: this.denoiseEnabled,
      toneMapping: this.opts.renderer.toneMapping === THREE.NoToneMapping ? 'None' : 'AgX',
      bounces: tracer.bounces,
      transmissiveBounces: tracer.transmissiveBounces,
      filterGlossyFactor: tracer.filterGlossyFactor,
      material: mat
        ? {
            flatShading: mat.flatShading,
            roughness: mat.roughness,
            metalness: mat.metalness,
            ior: mat.ior,
            specularIntensity: mat.specularIntensity,
            specularColor: `#${mat.specularColor.getHexString()}`,
            clearcoat: mat.clearcoat,
            sheen: mat.sheen,
            transmission: mat.transmission,
            thickness: mat.thickness,
            envMapIntensity_ignoredByPT: mat.envMapIntensity,
          }
        : null,
      shadingNormalGuard: {
        applied: this.terminatorGuardApplied,
        maxDeviationDeg: PATH_TRACE_TERMINATOR_GUARD_MAX_DEG,
        source: 'world-space bisector vertex normals + per-fragment 30° clamp toward faceNormal',
      },
      normalGuide: {
        denoise: this.denoiseEnabled,
        space: 'world',
        source: 'rasterized interpolated vertex normals (flatShading=false), linear view depth',
        screenSpaceDerivatives: false,
      },
      ...this.diagFacts,
    });
  }

  private async buildProxyScene(
    env: PathTraceEnvironment,
    modelPlan: InstancedModelPlan
  ): Promise<void> {
    const { modelGroup, sourceScene } = this.opts;
    sourceScene.updateMatrixWorld(true);
    modelGroup.updateMatrixWorld(true);

    let envTexture = env.texture;
    if (envTexture) {
      this.protectedTextures.add(envTexture);
      this.ownsEnvTexture = false;
    } else {
      const fallback = new GradientEquirectTexture(64);
      fallback.topColor.set('#e7ebf3');
      fallback.bottomColor.set('#4e5666');
      fallback.exponent = 1.3;
      fallback.update();
      fallback.mapping = THREE.EquirectangularReflectionMapping;
      envTexture = fallback;
      this.ownsEnvTexture = true;
    }
    this.envTexture = envTexture;

    const proxyScene = new THREE.Scene();
    proxyScene.name = 'GRenderPathTraceProxyScene';
    proxyScene.environment = envTexture;
    proxyScene.environmentIntensity = sourceScene.environmentIntensity;
    const diagKeyOnly = this.diagMode === 'key_light_only';
    if (diagKeyOnly) {
      // key_light_only: HDR dimmed to 10%; only the strongest directional light remains below.
      proxyScene.environmentIntensity =
        sourceScene.environmentIntensity * PATH_TRACE_DIAG_KEY_ONLY_ENV_SCALE;
    }
    proxyScene.environmentRotation.copy(sourceScene.environmentRotation);
    // Transparent cutout render: no HDRI/dark background and no tabletop are path traced.
    // The HDR map is still used as an environment light for the model itself.
    proxyScene.background = null;

    const baked = await bakeInstancedModel(modelPlan, () => this.disposed);
    if (this.disposed) return;
    this.bakedGeometry = baked.geometry;
    baked.geometry.computeBoundingBox();
    const sourceBox =
      baked.geometry.boundingBox ??
      new THREE.Box3(new THREE.Vector3(-0.5, -0.5, -0.5), new THREE.Vector3(0.5, 0.5, 0.5));
    const modelSize = sourceBox.getSize(new THREE.Vector3());
    const modelCenter = sourceBox.getCenter(new THREE.Vector3());
    const sourceCenterMm = modelCenter.clone();
    const maxExtent = Math.max(modelSize.x, modelSize.y, modelSize.z);
    // Normalize the path-tracing world so the largest model dimension is 8 units, AND move the
    // bounding-box centre to (0,0,0). three-gpu-pathtracer's stepRayOrigin() offsets every ray
    // by (max|p| + 1) * 1e-4 units: with the print's bottom left on y=0 (the raster/scene
    // convention) the far top corner has max|p| ~= 8; centring the box caps it at 4 (= half of
    // the 8-unit largest extent) for every corner, cutting the far-corner bias by ~44% without
    // touching the library. This lowers V-groove self-intersection noise.
    const normalizeScale = maxExtent > 1e-6 ? 8 / maxExtent : 1;
    {
      // p' = (p - centre) * s is a similarity transform: one consistent frame for the baked
      // geometry, the proxy camera and the area lights. The camera orientation is unchanged.
      const positionAttr = baked.geometry.getAttribute('position') as THREE.BufferAttribute;
      const positionArray = positionAttr.array as Float32Array;
      for (let i = 0; i < positionArray.length; i += 3) {
        positionArray[i] = (positionArray[i] - modelCenter.x) * normalizeScale;
        positionArray[i + 1] = (positionArray[i + 1] - modelCenter.y) * normalizeScale;
        positionArray[i + 2] = (positionArray[i + 2] - modelCenter.z) * normalizeScale;
      }
      positionAttr.needsUpdate = true;
      baked.geometry.computeBoundingBox();
      baked.geometry.computeBoundingSphere();
      this.opts.camera.position.sub(modelCenter).multiplyScalar(normalizeScale);
      // Keep the proxy camera's depth range identical to the source (raster) camera in world
      // units under the homothety. Without scaling near/far, zooming very close would clip the
      // model against an effectively 1/normalizeScale-times-farther near plane in the path
      // tracer and the aligned G-buffer.
      this.opts.camera.near *= normalizeScale;
      this.opts.camera.far *= normalizeScale;
      this.opts.camera.updateProjectionMatrix();
      this.opts.camera.updateMatrixWorld(true);
    }
    this.modelMaterial = createPathTracingModelMaterial(findFilamentMaterial(modelGroup));
    if (this.diagMode === 'opaque_1bounce') {
      // Pure opaque medium: no transmission / volume attenuation of any kind (TD colour mixing is
      // already baked into the vertex colours; the PT material itself is opaque by construction,
      // this makes it explicit and guarantees it for the test).
      this.modelMaterial.transmission = 0;
      this.modelMaterial.thickness = 0;
      this.modelMaterial.attenuationDistance = Infinity;
      this.modelMaterial.transparent = false;
      this.modelMaterial.opacity = 1;
    } else if (diagKeyOnly) {
      // Make sure the surface GGX dielectric specular lobe is fully enabled for this test.
      this.modelMaterial.specularIntensity = 1;
      this.modelMaterial.specularColor.set(0xffffff);
    }
    {
      // Ray-bias evidence for the diagnostic report: stepRayOrigin() offsets every secondary ray
      // by (max|p| + 1) * 1e-4 PT units along the face normal (three-gpu-pathtracer 0.0.28).
      const bb = baked.geometry.boundingBox;
      const maxAbs = bb
        ? Math.max(
            Math.abs(bb.min.x), Math.abs(bb.min.y), Math.abs(bb.min.z),
            Math.abs(bb.max.x), Math.abs(bb.max.y), Math.abs(bb.max.z)
          )
        : 8;
      const unitsPerMm = normalizeScale; // original geometry is in mm
      this.diagFacts.ptUnitsPerMm = unitsPerMm;
      this.diagFacts.rayOffsetMmNearOrigin = 1e-4 / unitsPerMm;
      this.diagFacts.rayOffsetMmAtBBoxFarCorner = ((maxAbs + 1) * 1e-4) / unitsPerMm;
      this.diagFacts.rayOffsetMmAtBBoxCenter = 1e-4 / unitsPerMm;
      this.diagFacts.maxAbsProxyCoordinate = maxAbs;
      this.diagFacts.modelExtentMm = maxExtent;
      this.diagFacts.modelCenterSourceMm = [sourceCenterMm.x, sourceCenterMm.y, sourceCenterMm.z];
      const proxyBox = baked.geometry.boundingBox;
      this.diagFacts.proxyBoundsCenter =
        proxyBox !== null
          ? [
              (proxyBox.min.x + proxyBox.max.x) * 0.5,
              (proxyBox.min.y + proxyBox.max.y) * 0.5,
              (proxyBox.min.z + proxyBox.max.z) * 0.5,
            ]
          : null;
      this.diagFacts.beadTemplate =
        '12-sided aspect-aware superellipse profile (p=2.6, ref aspect 3.2), 24 verts / 24 tris per bead; ' +
        'world-space bisector vertex normals, flatShading=false';
      this.diagFacts.beadTemplateStats = {
        sides: modelPlan.template.profileSides,
        verticesPerBead: modelPlan.template.vertexCount,
        trianglesPerBead: modelPlan.template.indexCount / 3,
        baselineVerticesPerBead: 12,
        baselineTrianglesPerBead: 12,
      };
    }
    const modelProxy = new THREE.Mesh(baked.geometry, this.modelMaterial);
    modelProxy.name = 'GRenderPathTraceBakedModel';
    modelProxy.matrixAutoUpdate = false;
    proxyScene.add(modelProxy);

    // Copy only real directional lights that are active in the current lighting mode.
    // HemisphereLight is not supported by the WebGL path tracer; the HDR environment
    // supplies the ambient/IBL contribution instead.
    //
    // 0.0.28 treats DirectionalLight as a zero-size hard emitter. Convert each one into an
    // equivalent circular area light (same direction/colour, tiny angular radius) so narrow
    // creases and shadow terminators get a soft penumbra instead of a razor-edge delta light.
    // Irradiance is matched analytically: L * (pi * R^2) / d^2 = intensity.
    const angularRadius = THREE.MathUtils.degToRad(PATH_TRACE_DIRECT_LIGHT_ANGULAR_RADIUS_DEG);
    const tanAngular = Math.max(1e-4, Math.tan(angularRadius));
    const radianceGain = 1 / (Math.PI * tanAngular * tanAngular);
    const lightUp = new THREE.Vector3(0, 1, 0);
    const diagLights: Array<{ name: string; intensity: number }> = [];
    let diagKeyLightRef: THREE.DirectionalLight | null = null;
    if (diagKeyOnly) {
      for (const child of sourceScene.children) {
        const d = child as THREE.DirectionalLight;
        if (!d.isDirectionalLight || !d.visible) continue;
        if (!diagKeyLightRef || d.intensity > diagKeyLightRef.intensity) diagKeyLightRef = d;
      }
      if (!diagKeyLightRef) {
        console.warn('[PathTraceDiag] key_light_only: 场景中没有可见的方向光，画面将只剩 10% HDR。');
      }
    }
    for (const child of sourceScene.children) {
      if (!(child as THREE.DirectionalLight).isDirectionalLight || !child.visible) continue;
      const src = child as THREE.DirectionalLight;
      if (diagKeyOnly && src !== diagKeyLightRef) continue;
      diagLights.push({ name: src.name || '(unnamed)', intensity: src.intensity });
      const worldPos = new THREE.Vector3();
      const targetPos = new THREE.Vector3();
      src.getWorldPosition(worldPos);
      src.target.getWorldPosition(targetPos);
      // Same similarity as the baked geometry / camera: translate to the bbox centre, then
      // scale. The radius below is derived from the transformed distance, so the emitter's
      // angular size (and irradiance) is preserved exactly.
      worldPos.sub(modelCenter).multiplyScalar(normalizeScale);
      targetPos.sub(modelCenter).multiplyScalar(normalizeScale);
      const lightDistance = worldPos.distanceTo(targetPos);
      if (!(lightDistance > 1e-6)) continue;
      const radius = lightDistance * tanAngular;
      const softLight = new THREE.RectAreaLight(
        src.color.clone(),
        src.intensity * radianceGain,
        radius * 2,
        radius * 2
      );
      softLight.name = `GRenderPathTraceSoftDirectional_${src.name || 'light'}`;
      softLight.position.copy(worldPos);
      softLight.quaternion.setFromRotationMatrix(
        new THREE.Matrix4().lookAt(worldPos, targetPos, lightUp)
      );
      // three-gpu-pathtracer 0.0.28 reads this custom flag to sample/intergrate the disk as a
      // circular emitter (LightsInfoUniformStruct: RECT_AREA_LIGHT vs CIRC_AREA_LIGHT).
      (softLight as THREE.RectAreaLight & { isCircular?: boolean }).isCircular = true;
      softLight.updateMatrixWorld(true);
      proxyScene.add(softLight);
    }

    proxyScene.updateMatrixWorld(true);
    this.proxyScene = proxyScene;
    this.diagFacts.sourceEnvironmentIntensity = sourceScene.environmentIntensity;
    this.diagFacts.proxyEnvironmentIntensity = proxyScene.environmentIntensity;
    this.diagFacts.hdriPreset = this.opts.settings.hdriPreset;
    this.diagFacts.usedFallbackEnvironment = this.usedFallbackEnvironment;
    this.diagFacts.areaLights = diagLights;
  }

  private scheduleNextStep(): void {
    if (
      this.disposed ||
      this.phase !== 'sampling' ||
      this.completing ||
      !this.hostActive ||
      this.segmentStartAt === null ||
      this.rafId !== 0
    ) {
      return;
    }
    this.rafId = requestAnimationFrame(this.onAnimationFrame);
  }

  private cancelScheduled(): void {
    if (this.rafId !== 0) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private startCompileTicker(): void {
    if (this.compileTickerId !== null) return;
    this.compileTickerId = window.setInterval(() => {
      if (this.disposed || this.programReady || this.phase !== 'sampling') {
        this.stopCompileTicker();
        return;
      }
      this.emitProgress('sampling', false);
    }, 250);
  }

  private stopCompileTicker(): void {
    if (this.compileTickerId !== null) {
      window.clearInterval(this.compileTickerId);
      this.compileTickerId = null;
    }
  }

  private readonly onAnimationFrame = () => {
    this.rafId = 0;
    const tracer = this.pathTracer;
    if (
      this.disposed ||
      this.phase !== 'sampling' ||
      this.completing ||
      !this.hostActive ||
      this.segmentStartAt === null ||
      !tracer
    ) {
      return;
    }

    try {
      tracer.renderSample();
      if (this.disposed) return;
      const samples = tracer.samples;
      if (samples > 0 && this.previousCheckShaderErrors !== null) {
        this.opts.renderer.debug.checkShaderErrors = this.previousCheckShaderErrors;
        this.previousCheckShaderErrors = null;
      }
      const now = performance.now();
      const elapsed = this.currentElapsed(now);
      this.recentSamples.push({ elapsed, samples });
      while (
        this.recentSamples.length > 32 ||
        (this.recentSamples.length > 2 &&
          this.recentSamples[0].elapsed < elapsed - 4000)
      ) {
        this.recentSamples.shift();
      }

      if (samples >= this.targetSpp - 1e-6) {
        // Copy the freshly completed final tile into the modal presentation canvas before
        // announcing completion; otherwise the static export would be missing the last tile.
        this.emitProgress('sampling', true);
        this.finishSampling(false);
        return;
      }

      this.emitProgress('sampling', samples > 0);
      this.scheduleNextStep();
    } catch (err) {
      if (!this.disposed) this.fail(err);
    }
  };

  private currentElapsed(now = performance.now()): number {
    return (
      this.elapsedMs +
      (this.segmentStartAt !== null ? Math.max(0, now - this.segmentStartAt) : 0)
    );
  }

  private estimateRemainingMs(samples: number): number | null {
    if (this.recentSamples.length < 3) return null;
    const first = this.recentSamples[0];
    const last = this.recentSamples[this.recentSamples.length - 1];
    const span = last.elapsed - first.elapsed;
    if (span < 100) return null;
    const deltaSamples = last.samples - first.samples;
    if (deltaSamples <= 0) return null;
    const remaining = Math.max(0, this.targetSpp - samples);
    return (remaining / deltaSamples) * span;
  }

  private emitProgress(phase: PathTracePhase, frameReady: boolean): void {
    if (this.disposed) return;
    const tracer = this.pathTracer;
    const rawSamples = phase === 'sampling' && tracer ? tracer.samples : 0;
    const samples = Math.min(this.targetSpp, Math.max(0, rawSamples));
    const completedSpp = Math.min(this.targetSpp, Math.floor(samples + 1e-6));
    const elapsedMs = this.currentElapsed();
    const paused = phase === 'sampling' && this.segmentStartAt === null;
    const remainingMs =
      phase === 'sampling'
        ? this.estimateRemainingMs(samples)
        : 0;
    this.opts.onProgress({
      phase,
      samples,
      completedSpp,
      targetSpp: this.targetSpp,
      elapsedMs,
      remainingMs,
      paused,
      usedFallbackEnvironment: this.usedFallbackEnvironment,
      frameReady,
      memoryUsedBytes: this.memoryUsedBytes,
      memoryTotalBytes: this.memoryTotalBytes,
      memoryStopThresholdBytes: this.memoryStopThresholdBytes,
    });
  }

  private finishSampling(earlyStop: boolean): void {
    if (this.disposed || this.completing || this.phase !== 'sampling' || !this.pathTracer) return;
    const rawSamples = this.pathTracer.samples;
    if (earlyStop && rawSamples < 1 - 1e-6) return;

    this.cancelScheduled();
    this.stopCompileTicker();
    if (this.segmentStartAt !== null) {
      this.elapsedMs += Math.max(0, performance.now() - this.segmentStartAt);
      this.segmentStartAt = null;
    }
    this.completing = true;
    this.finalSamples = earlyStop ? rawSamples : this.targetSpp;
    this.finalCompletedSpp = earlyStop
      ? Math.max(1, Math.min(this.targetSpp, Math.floor(rawSamples + 1e-6)))
      : this.targetSpp;
    const info: PathTraceFinishInfo = {
      completedSpp: this.finalCompletedSpp,
      targetSpp: this.targetSpp,
      elapsedMs: this.elapsedMs,
      usedFallbackEnvironment: this.usedFallbackEnvironment,
      earlyStop,
    };
    // Sampling is over. The final linear HDR frame is copied out, the BVH / path tracer targets
    // are released, then the denoise pipeline runs before anything is handed to the viewer.
    this.phase = 'denoising';
    if (this.denoiseEnabled) this.emitFinalPhase('denoising', false);
    void this.runPostProcess(info).catch((err) => {
      if (this.disposed) return;
      this.disposeDenoiseResources();
      this.fail(err);
    });
  }

  private emitFinalPhase(
    phase: 'denoising' | 'presenting' | 'complete',
    frameReady: boolean
  ): void {
    if (this.disposed) return;
    this.opts.onProgress({
      phase,
      samples: this.finalSamples,
      completedSpp: this.finalCompletedSpp,
      targetSpp: this.targetSpp,
      elapsedMs: this.elapsedMs,
      remainingMs: 0,
      paused: false,
      usedFallbackEnvironment: this.usedFallbackEnvironment,
      frameReady,
      memoryUsedBytes: this.memoryUsedBytes,
      memoryTotalBytes: this.memoryTotalBytes,
      memoryStopThresholdBytes: this.memoryStopThresholdBytes,
    });
  }

  private async runPostProcess(info: PathTraceFinishInfo): Promise<void> {
    const tracer = this.pathTracer;
    if (!tracer) throw new Error('光追结果缓冲已丢失，无法生成最终画面。');
    // Keep only one linear HalfFloat copy of the final accumulation; the Float targets below
    // are released immediately afterwards (5K peak management).
    const hdrCopy = copyLinearHdrToHalfFloat(
      this.opts.renderer,
      tracer.target.texture,
      this.opts.width,
      this.opts.height
    );
    this.hdrCopyTarget = hdrCopy;
    if (this.disposed) return;
    this.releasePathTracerResources();
    if (this.disposed) return;

    const pipeline = new PathTraceDenoisePipeline(
      this.opts.renderer,
      this.opts.width,
      this.opts.height
    );
    this.denoisePipeline = pipeline;

    if (!this.denoiseEnabled) {
      // Comparison path: identical AgX + sRGB output transform without the wavelet stage.
      pipeline.presentRaw(hdrCopy.texture);
      this.emitFinalPhase('presenting', true);
      this.disposeDenoiseResources();
      if (this.disposed) return;
      this.completeAfterPost(info);
      return;
    }

    if (!this.bakedGeometry) throw new Error('光追烘焙几何已释放，无法渲染同视角 G-Buffer。');
    // Two short raster passes at the exact proxy camera / output size (no MSAA, no jitter).
    pipeline.renderGBuffers(this.bakedGeometry, this.opts.camera);
    if (this.disposed) return;
    this.releaseProxyResources();
    if (this.disposed) return;

    pipeline.beginDemodulation(hdrCopy.texture);
    this.disposeHdrCopy();
    if (this.disposed) return;
    pipeline.allocatePingB();

    const passCount = pipeline.passCount;
    for (let pass = 0; pass < passCount; pass++) {
      if (this.disposed) return;
      pipeline.runAtrousPass(pass);
      if (pass < passCount - 1) {
        await this.yieldToBrowser();
        if (this.disposed) return;
      }
    }
    if (this.disposed) return;
    pipeline.presentComposite();
    // Hand the newly presented AgX/sRGB frame to the 2D presentation canvas BEFORE releasing all
    // denoise targets (the WebGL canvas has preserveDrawingBuffer=false).
    this.emitFinalPhase('denoising', true);
    this.disposeDenoiseResources();
    if (this.disposed) return;
    this.completeAfterPost(info);
  }

  private completeAfterPost(info: PathTraceFinishInfo): void {
    if (this.disposed) return;
    this.phase = 'complete';
    this.completing = true;
    this.emitFinalPhase('complete', false);
    this.opts.onFinished?.(info);
  }

  /** Yields one animation frame between à-trous rounds (timeout-backed for hidden tabs). */
  private yieldToBrowser(): Promise<void> {
    return new Promise<void>((resolve) => {
      if (this.disposed) {
        resolve();
        return;
      }
      this.denoiseWaitResolve = resolve;
      this.denoiseRafId = requestAnimationFrame(() => this.finishDenoiseYield());
      this.denoiseFallbackTimer = window.setTimeout(() => this.finishDenoiseYield(), 250);
    });
  }

  private finishDenoiseYield(): void {
    if (this.denoiseRafId !== 0) {
      cancelAnimationFrame(this.denoiseRafId);
      this.denoiseRafId = 0;
    }
    if (this.denoiseFallbackTimer !== 0) {
      window.clearTimeout(this.denoiseFallbackTimer);
      this.denoiseFallbackTimer = 0;
    }
    const resolve = this.denoiseWaitResolve;
    this.denoiseWaitResolve = null;
    resolve?.();
  }

  private cancelDenoiseYield(): void {
    this.finishDenoiseYield();
  }

  private fail(err: unknown): void {
    if (this.disposed) return;
    this.cancelScheduled();
    this.phase = 'error';
    this.completing = true;
    if (this.segmentStartAt !== null) {
      this.elapsedMs += Math.max(0, performance.now() - this.segmentStartAt);
      this.segmentStartAt = null;
    }
    const error = err instanceof Error ? err : new Error(String(err));
    try {
      this.opts.onError(error);
    } catch (callbackErr) {
      console.error('[PathTrace] onError callback failed:', callbackErr);
    }
  }

  private disposeTextureIfOwned(texture: THREE.Texture | null | undefined): void {
    if (!texture || this.protectedTextures.has(texture) || this.disposedResources.has(texture)) return;
    this.disposedResources.add(texture);
    disposeSafely(texture, 'path-tracing texture');
  }

  private disposeUniformValue(value: unknown): void {
    if (!value || typeof value !== 'object' || this.disposedResources.has(value as { dispose?: () => void })) {
      return;
    }
    const candidate = value as {
      isTexture?: boolean;
      dispose?: () => void;
    };
    if (candidate.isTexture) {
      this.disposeTextureIfOwned(value as THREE.Texture);
      return;
    }
    if (typeof candidate.dispose === 'function') {
      this.disposedResources.add(candidate);
      disposeSafely(candidate, 'path-tracing uniform resource');
    }
  }
}
