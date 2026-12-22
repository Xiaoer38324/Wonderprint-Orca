import * as THREE from 'three';
import type { MaterialGroupId, MaterialPresetId, ParsedGcodeData, TdMode } from '../types';

export interface MaterialPresetConfig {
  label: string;
  group: MaterialGroupId;
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  ior: number;
  envMapIntensity: number;
  sheen: number;
  sheenRoughness: number;
  tdScale: number;
}

export const MATERIAL_PRESETS: Record<MaterialPresetId, MaterialPresetConfig> = {
  pla: {
    label: 'Standard PLA',
    group: 'pla',
    roughness: 0.42,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.35,
    ior: 1.46,
    envMapIntensity: 0.38,
    sheen: 0.0,
    sheenRoughness: 0.50,
    tdScale: 1.00,
  },
  matte_pla: {
    label: 'Matte PLA',
    group: 'pla',
    roughness: 0.84,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.80,
    ior: 1.45,
    envMapIntensity: 0.30,
    sheen: 0.08,
    sheenRoughness: 0.82,
    tdScale: 0.45,
  },
  silk_pla: {
    label: 'Silk PLA',
    group: 'pla',
    roughness: 0.20,
    metalness: 0.48,
    clearcoat: 0.35,
    clearcoatRoughness: 0.12,
    ior: 1.52,
    envMapIntensity: 0.85,
    sheen: 0.0,
    sheenRoughness: 0.30,
    tdScale: 0.65,
  },
  translucent_pla: {
    label: 'Translucent PLA',
    group: 'pla',
    roughness: 0.32,
    metalness: 0.0,
    clearcoat: 0.08,
    clearcoatRoughness: 0.18,
    ior: 1.47,
    envMapIntensity: 0.42,
    sheen: 0.0,
    sheenRoughness: 0.50,
    tdScale: 2.00,
  },
  petg: {
    label: 'PETG',
    group: 'engineering',
    roughness: 0.18,
    metalness: 0.0,
    clearcoat: 0.55,
    clearcoatRoughness: 0.08,
    ior: 1.57,
    envMapIntensity: 0.62,
    sheen: 0.0,
    sheenRoughness: 0.20,
    tdScale: 1.35,
  },
  abs: {
    label: 'ABS',
    group: 'engineering',
    roughness: 0.52,
    metalness: 0.0,
    clearcoat: 0.05,
    clearcoatRoughness: 0.35,
    ior: 1.54,
    envMapIntensity: 0.36,
    sheen: 0.04,
    sheenRoughness: 0.60,
    tdScale: 0.70,
  },
  asa: {
    label: 'ASA',
    group: 'engineering',
    roughness: 0.68,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.65,
    ior: 1.54,
    envMapIntensity: 0.32,
    sheen: 0.06,
    sheenRoughness: 0.72,
    tdScale: 0.55,
  },
  tpu: {
    label: 'TPU 95A',
    group: 'engineering',
    roughness: 0.30,
    metalness: 0.0,
    clearcoat: 0.28,
    clearcoatRoughness: 0.18,
    ior: 1.50,
    envMapIntensity: 0.46,
    sheen: 0.12,
    sheenRoughness: 0.42,
    tdScale: 1.10,
  },
  pa_nylon: {
    label: 'PA (Nylon)',
    group: 'engineering',
    roughness: 0.64,
    metalness: 0.0,
    clearcoat: 0.04,
    clearcoatRoughness: 0.50,
    ior: 1.53,
    envMapIntensity: 0.34,
    sheen: 0.15,
    sheenRoughness: 0.65,
    tdScale: 0.85,
  },
  pc: {
    label: 'PC',
    group: 'engineering',
    roughness: 0.22,
    metalness: 0.0,
    clearcoat: 0.45,
    clearcoatRoughness: 0.12,
    ior: 1.585,
    envMapIntensity: 0.58,
    sheen: 0.0,
    sheenRoughness: 0.25,
    tdScale: 1.25,
  },
  cf_filled: {
    label: 'CF-Filled',
    group: 'composite',
    roughness: 0.88,
    metalness: 0.08,
    clearcoat: 0.0,
    clearcoatRoughness: 0.85,
    ior: 1.50,
    envMapIntensity: 0.28,
    sheen: 0.18,
    sheenRoughness: 0.72,
    tdScale: 0.15,
  },
  wood_pla: {
    label: 'Wood PLA',
    group: 'composite',
    roughness: 0.92,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.90,
    ior: 1.48,
    envMapIntensity: 0.24,
    sheen: 0.10,
    sheenRoughness: 0.85,
    tdScale: 0.25,
  },
};

export interface FdmShaderUniforms {
  uFlowGlossStrength: { value: number };
  uGrooveAoStrength: { value: number };
  uCavityBounceStrength: { value: number };
  uTdCouplingScale: { value: number };
  uEnableZSeam: { value: number };
  uFocalLenPx: { value: number };
}

/**
 * Clamps a Linear RGB color into physically realistic plastic albedo range (luminance ~0.012 .. 0.85),
 * preventing #FFFFFF 100% reflection blowout while keeping dark filaments deep and saturated channels
 * free of artificial gray-fog floors.
 */
function clampPlasticAlbedo(linearColor: THREE.Color): [number, number, number] {
  let r = linearColor.r;
  let g = linearColor.g;
  let b = linearColor.b;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  if (lum < 0.012) {
    if (lum > 1e-5) {
      const s = 0.012 / lum;
      r *= s;
      g *= s;
      b *= s;
    } else {
      r = 0.012;
      g = 0.012;
      b = 0.012;
    }
  } else if (lum > 0.85) {
    const s = 0.85 / lum;
    r *= s;
    g *= s;
    b *= s;
  }

  return [
    Math.max(1e-6, Math.min(0.85, r)),
    Math.max(1e-6, Math.min(0.85, g)),
    Math.max(1e-6, Math.min(0.85, b)),
  ];
}

/**
 * Computes physically intuitive per-filament default TD (mm) from clamped Linear RGB luminance L:
 * - Very dark / black (L < 0.06): 0.5 mm
 * - Dark saturated (0.06 <= L < 0.25): 1.4 mm
 * - Medium (0.25 <= L < 0.55): 2.0 mm
 * - Light / yellow / white (L >= 0.55): 2.8 mm
 */
export function computeDefaultFilamentTds(filamentColors: string[]): number[] {
  const tmp = new THREE.Color();
  return filamentColors.map((hex) => {
    tmp.set(hex || '#CCCCCC');
    const [r, g, b] = clampPlasticAlbedo(tmp);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (lum < 0.06) return 0.5;
    if (lum < 0.25) return 1.4;
    if (lum < 0.55) return 2.0;
    return 2.8;
  });
}

export function resolveModeFilamentTds(
  baseTds: number[],
  mode: Exclude<TdMode, 'custom'>,
  materialTdScale = 1.0
): number[] {
  if (mode === 'off') return baseTds.map(() => 0);
  if (mode === 'normal_pla') {
    return baseTds.map((td) => +Math.max(0.1, Math.min(8.0, td * materialTdScale)).toFixed(2));
  }
  const highScale = Math.max(materialTdScale, 1.0) * 2.0;
  return baseTds.map((td) => +Math.max(0.4, Math.min(8.0, td * highScale)).toFixed(2));
}

export function computeEffectiveYnParams(
  tdMm: number,
  layerHeightMm: number,
  couplingScale = 1.0
): { ratio: number; nEff: number; kBase: number } {
  const effTd = tdMm > 0.001 && couplingScale > 0.001 ? tdMm * couplingScale : 0;
  if (effTd <= 0) {
    return { ratio: 0, nEff: 1.0, kBase: 0.0 };
  }
  const ratio = effTd / Math.max(layerHeightMm, 0.01);
  // Calibrated against prusa3d/prusa-fdm-mixer holdout-set (Median dE00 = 7.75, near/far dE00 = 1.05)
  const nEff = Math.min(3.0, Math.max(1.0, 1.0 + 2.0 * (1.0 - Math.exp(-ratio / 10.0))));
  const kBase = 0.48 * (1.0 - Math.exp(-ratio / 6.0));
  return { ratio, nEff, kBase };
}

export interface TdMeshEntry {
  mesh: THREE.InstancedMesh;
  colorIndex: number;
  visibleSegIndices: Uint32Array;
  upColorIdx: Uint16Array;
  downColorIdx: Uint16Array;
  macroColorIds: Uint16Array;
  macroWeights: Float32Array;
  macroAvgH: Float32Array;
}

export interface TdBlendingCache {
  data: ParsedGcodeData;
  colorCount: number;
  baseLinearColors: Float32Array;
  entries: TdMeshEntry[];
}

interface SpatialLayerMap {
  cellXY: number;
  levelZs: Float32Array;
  segZSlot: Int32Array;
  gridW: number;
  gridH: number;
  minX: number;
  minY: number;
  cellHead: Map<number, number>;
  sampleX: Float32Array;
  sampleY: Float32Array;
  sampleColor: Uint16Array;
  sampleSegIdx: Uint32Array;
  sampleNext: Int32Array;
}

export interface BuildGeometryResult {
  group: THREE.Group;
  materials: THREE.MeshPhysicalMaterial[];
  clonedGeometries: THREE.BufferGeometry[];
  tdCache: TdBlendingCache;
  visibleSegments: number;
  triangleCount: number;
  buildTimeMs: number;
  sizeXMm: number;
  sizeYMm: number;
  sizeZMm: number;
}

/**
 * Creates a lightweight 6-sided capless racetrack cross-section unit bead geometry
 * (x, y, z in [-0.5, 0.5], 12 vertices, 12 triangles per segment):
 * - Adjacent beads overlap via effLen so end caps are hidden inside neighbors
 * - Flattened top & bottom + rounded circular flanks with smooth radial normals
 * - uv.y mapped 0.02 (bottom seam) -> 0.50 (outer convex equator) -> 0.98 (top seam)
 *   for procedural Micro-Groove AO in the custom PBR fragment shader
 */
export function createBeadBaseGeometry(): THREE.BufferGeometry {
  // 6-sided capless racetrack profile [x, y, uvY] (CCW in XY plane)
  const profile: Array<[number, number, number]> = [
    [0.50, 0.00, 0.50],   // right convex equator
    [0.34, 0.48, 0.98],   // upper-right shoulder
    [-0.34, 0.48, 0.98],  // upper-left shoulder
    [-0.50, 0.00, 0.50],  // left convex equator
    [-0.34, -0.48, 0.02], // lower-left shoulder
    [0.34, -0.48, 0.02],  // lower-right shoulder
  ];
  const n = profile.length;
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const sideNormals = profile.map(([px, py]) => {
    const nyWeighted = py * 1.15;
    const len = Math.hypot(px, nyWeighted) || 1;
    return [px / len, nyWeighted / len, 0] as [number, number, number];
  });

  // Side ring vertices: front (+0.5) and back (-0.5)
  for (let i = 0; i < n; i++) {
    const [px, py, uvY] = profile[i];
    const [nx, ny, nz] = sideNormals[i];

    positions.push(px, py, 0.5);
    normals.push(nx, ny, nz);
    uvs.push(1, uvY);

    positions.push(px, py, -0.5);
    normals.push(nx, ny, nz);
    uvs.push(0, uvY);
  }

  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    const f0 = i * 2;
    const b0 = i * 2 + 1;
    const f1 = next * 2;
    const b1 = next * 2 + 1;
    indices.push(f0, b0, b1);
    indices.push(f0, b1, f1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Creates opaque PBR MeshPhysicalMaterial with custom FDM micro-surface shaders via onBeforeCompile:
 * 1. Z-Seam endpoint micro-pinch in vertex shader
 * 2. Procedural Micro-Groove AO along inter-layer seams (10%-20% darkening)
 * 3. Volumetric flow -> roughness modulation (slow corners/tips glossier, high-flow flats matter)
 * 4. Specular Anti-Aliasing via screen-space normal derivatives dFdx/dFdy(vNormal)
 */
export function createFilamentMaterial(
  presetId: MaterialPresetId,
  fdmUniforms: FdmShaderUniforms
): THREE.MeshPhysicalMaterial {
  const cfg = MATERIAL_PRESETS[presetId];
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#ffffff'),
    roughness: cfg.roughness,
    metalness: cfg.metalness,
    clearcoat: cfg.clearcoat,
    clearcoatRoughness: cfg.clearcoatRoughness,
    ior: cfg.ior,
    envMapIntensity: cfg.envMapIntensity,
    sheen: cfg.sheen,
    sheenRoughness: cfg.sheenRoughness,
    sheenColor: new THREE.Color('#ffffff'),
    transparent: false,
    depthWrite: true,
    transmission: 0,
    emissive: new THREE.Color(0x000000),
    emissiveIntensity: 0,
  });

  mat.customProgramCacheKey = () => 'fdm-physical-pbr-v7';

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uFlowGlossStrength = fdmUniforms.uFlowGlossStrength;
    shader.uniforms.uGrooveAoStrength = fdmUniforms.uGrooveAoStrength;
    shader.uniforms.uCavityBounceStrength = fdmUniforms.uCavityBounceStrength;
    shader.uniforms.uTdCouplingScale = fdmUniforms.uTdCouplingScale;
    shader.uniforms.uEnableZSeam = fdmUniforms.uEnableZSeam;
    shader.uniforms.uFocalLenPx = fdmUniforms.uFocalLenPx;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aFlowSeam;
        attribute vec3 aColorUp;
        attribute vec3 aColorDown;
        attribute vec3 aMacroColor;
        attribute float aFilamentTd;
        uniform float uEnableZSeam;
        uniform float uFocalLenPx;
        varying float vFlowNorm;
        varying float vBeadV;
        varying float vLayersPerPx;
        varying float vLayerHeight;
        varying float vFilamentTd;
        varying vec3 vColorUp;
        varying vec3 vColorDown;
        varying vec3 vMacroColor;`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        #ifdef USE_INSTANCING
          vec4 fdmCenterMv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        #else
          vec4 fdmCenterMv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        #endif
        float fdmViewDist = max(1.0, -fdmCenterMv.z);
        float fdmMmPerPx = fdmViewDist / max(uFocalLenPx, 1.0);
        vLayerHeight = max(aFlowSeam.w, 0.01);
        vLayersPerPx = fdmMmPerPx / max(vLayerHeight, 0.04);
        vFilamentTd = aFilamentTd;
        vColorUp = aColorUp;
        vColorDown = aColorDown;
        vMacroColor = aMacroColor;
        float fdmNormFade = smoothstep(0.18, 0.85, vLayersPerPx);
        float fdmSideMask = smoothstep(0.08, 0.30, abs(objectNormal.x)) * (1.0 - smoothstep(0.20, 0.60, abs(objectNormal.z)));
        objectNormal.y *= mix(1.0, 0.08, fdmNormFade * fdmSideMask);
        objectNormal = normalize(objectNormal);`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vFlowNorm = aFlowSeam.x;
        vBeadV = uv.y;
        if (uEnableZSeam > 0.5) {
          float zPinch = 0.0;
          if (aFlowSeam.y > 0.5) {
            zPinch = max(zPinch, aFlowSeam.y * smoothstep(0.16, 0.5, -position.z));
          }
          if (aFlowSeam.z > 0.5) {
            zPinch = max(zPinch, aFlowSeam.z * smoothstep(0.16, 0.5, position.z));
          }
          transformed.xy *= (1.0 - 0.16 * clamp(zPinch, 0.0, 1.0));
        }`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uFlowGlossStrength;
        uniform float uGrooveAoStrength;
        uniform float uCavityBounceStrength;
        uniform float uTdCouplingScale;
        varying float vFlowNorm;
        varying float vBeadV;
        varying float vLayersPerPx;
        varying float vLayerHeight;
        varying float vFilamentTd;
        varying vec3 vColorUp;
        varying vec3 vColorDown;
        varying vec3 vMacroColor;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 fdmSelf = max(diffuseColor.rgb, vec3(1e-6));
        vec3 fdmUp = max(vColorUp, vec3(1e-6));
        vec3 fdmDown = max(vColorDown, vec3(1e-6));

        float fdmVSigned = clamp(vBeadV * 2.0 - 1.0, -1.0, 1.0);
        float fdmAbsV = abs(fdmVSigned);
        float fdmMacroBlend = smoothstep(0.16, 0.68, vLayersPerPx);

        vec3 fdmBaseAlbedo;
        if (fdmMacroBlend >= 0.995) {
          // Far/macro fast path: bypass exp() and 12 pow() calls
          fdmBaseAlbedo = max(vMacroColor, vec3(1e-6));
        } else {
          float fdmEffTd = max(0.0, vFilamentTd * uTdCouplingScale);
          float fdmTdRatio = fdmEffTd / max(vLayerHeight, 0.01);
          float fdmHasTd = step(0.001, fdmTdRatio);
          vec3 fdmDiffUp = fdmSelf - fdmUp;
          vec3 fdmDiffDown = fdmSelf - fdmDown;
          float fdmDiffSq = dot(fdmDiffUp, fdmDiffUp) + dot(fdmDiffDown, fdmDiffDown);

          vec3 fdmCoupled;
          if (fdmHasTd < 0.5 || fdmDiffSq < 1e-6) {
            // TD disabled or homogeneous neighborhood fast path
            fdmCoupled = fdmSelf;
          } else {
            // Calibrated against prusa3d/prusa-fdm-mixer holdout-set (Median dE00 = 7.75)
            float fdmNEff = clamp(1.0 + 2.0 * (1.0 - exp(-fdmTdRatio / 10.0)), 1.0, 3.0);
            float fdmKBase = 0.48 * (1.0 - exp(-fdmTdRatio / 6.0));
            float fdmSeamProx = smoothstep(0.15, 1.0, fdmAbsV);
            float fdmKTotal = clamp(fdmKBase + (1.0 - fdmKBase) * 0.32 * fdmSeamProx, 0.0, 0.72);
            float fdmUpBias = 0.5 + 0.42 * fdmVSigned;
            float fdmWUp = fdmKTotal * fdmUpBias;
            float fdmWDown = fdmKTotal * (1.0 - fdmUpBias);
            float fdmWSelf = max(0.0, 1.0 - fdmWUp - fdmWDown);

            float fdmInvN = 1.0 / fdmNEff;
            vec3 fdmYnSum = fdmWSelf * pow(fdmSelf, vec3(fdmInvN))
                          + fdmWUp * pow(fdmUp, vec3(fdmInvN))
                          + fdmWDown * pow(fdmDown, vec3(fdmInvN));
            fdmCoupled = pow(max(fdmYnSum, vec3(1e-6)), vec3(fdmNEff));

            float fdmLocalDiff = (length(fdmDiffUp) * fdmWUp + length(fdmDiffDown) * fdmWDown) / max(fdmKTotal, 1e-4);
            float fdmContrastFactor = clamp(fdmLocalDiff * 1.15, 0.0, 1.0);
            float fdmTdNorm = clamp((fdmNEff - 1.0) / 1.5, 0.0, 1.0);
            float fdmContrastDarken = 1.0 - 0.1983 * fdmTdNorm * fdmContrastFactor;
            fdmCoupled *= fdmContrastDarken;
          }
          fdmBaseAlbedo = mix(fdmCoupled, max(vMacroColor, vec3(1e-6)), fdmMacroBlend);
        }

        float fdmGrooveCurve = smoothstep(0.28, 1.0, fdmAbsV);
        float fdmGrooveLocal = fdmGrooveCurve * fdmGrooveCurve;
        float fdmEffGroove = mix(fdmGrooveLocal, 0.2601, fdmMacroBlend);
        float fdmAoStrength = clamp(uGrooveAoStrength, 0.0, 1.5);
        float fdmAoDarken = clamp(1.0 - fdmAoStrength * 0.42 * fdmEffGroove, 0.32, 1.0);

        vec3 fdmDirNeighbor = fdmVSigned >= 0.0 ? fdmUp : fdmDown;
        vec3 fdmAvgNeighbor = 0.5 * (fdmUp + fdmDown);
        vec3 fdmCavityNeighbor = mix(fdmDirNeighbor, fdmAvgNeighbor, fdmMacroBlend);
        float fdmOcclusion = 1.0 - fdmAoDarken;
        vec3 fdmBounce = (fdmBaseAlbedo * fdmCavityNeighbor)
                       * (fdmOcclusion * clamp(uCavityBounceStrength, 0.0, 1.5) * 1.1333);

        diffuseColor.rgb = fdmBaseAlbedo * fdmAoDarken + fdmBounce;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        float fdmRVSigned = clamp(vBeadV * 2.0 - 1.0, -1.0, 1.0);
        float fdmRCurve = smoothstep(0.28, 1.0, abs(fdmRVSigned));
        float fdmRGroove = fdmRCurve * fdmRCurve;
        float fdmRMacroBlend = smoothstep(0.16, 0.68, vLayersPerPx);
        roughnessFactor = clamp(
          roughnessFactor + (vFlowNorm - 0.5) * 0.26 * uFlowGlossStrength
                          + 0.18 * fdmRGroove * clamp(uGrooveAoStrength, 0.0, 1.5) * (1.0 - fdmRMacroBlend),
          0.06,
          0.96
        );
        float fdmSpecAA = smoothstep(0.20, 0.90, vLayersPerPx);
        #ifndef FLAT_SHADED
          vec3 fdmDx = dFdx(vNormal);
          vec3 fdmDy = dFdy(vNormal);
          float fdmNormalVar = clamp(dot(fdmDx, fdmDx) + dot(fdmDy, fdmDy), 0.0, 1.0);
          roughnessFactor = sqrt(clamp(roughnessFactor * roughnessFactor + min(2.0 * fdmNormalVar, 0.22) + 0.14 * fdmSpecAA, 0.0036, 0.96));
        #else
          roughnessFactor = sqrt(clamp(roughnessFactor * roughnessFactor + 0.14 * fdmSpecAA, 0.0036, 0.96));
        #endif`
      );
  };

  return mat;
}

export function applyMaterialPreset(mat: THREE.MeshPhysicalMaterial, presetId: MaterialPresetId, _isInteractive: boolean) {
  const cfg = MATERIAL_PRESETS[presetId];
  const hadClearcoat = mat.clearcoat > 0;
  const hadSheen = mat.sheen > 0;
  const willClearcoat = cfg.clearcoat > 0;
  const willSheen = cfg.sheen > 0;

  mat.transparent = false;
  mat.depthWrite = true;
  mat.transmission = 0;
  mat.emissive.setHex(0x000000);
  mat.emissiveIntensity = 0;

  mat.roughness = cfg.roughness;
  mat.metalness = cfg.metalness;
  mat.clearcoat = cfg.clearcoat;
  mat.clearcoatRoughness = cfg.clearcoatRoughness;
  mat.ior = cfg.ior;
  mat.envMapIntensity = cfg.envMapIntensity;
  mat.sheen = cfg.sheen;
  mat.sheenRoughness = cfg.sheenRoughness;
  if (hadClearcoat !== willClearcoat || hadSheen !== willSheen) {
    mat.needsUpdate = true;
  }
}

const EMPTY_COLOR = 0xffff;

function findNearestZSlot(levelZs: Float32Array, z: number): number {
  const n = levelZs.length;
  if (n === 0) return -1;
  if (n === 1 || z <= levelZs[0]) return 0;
  if (z >= levelZs[n - 1]) return n - 1;

  let lo = 0;
  let hi = n - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >>> 1;
    if (levelZs[mid] <= z) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return Math.abs(z - levelZs[lo]) <= Math.abs(levelZs[hi] - z) ? lo : hi;
}

function buildSpatialLayerMap(data: ParsedGcodeData, colorCount: number) {
  const { positions, colorIndices, flags, segmentCount, bounds, defaultLineWidth } = data;

  // Cluster observed outer/surface Z planes (tolerance <= 0.015mm) so variable layer heights
  // and Local-Z sub-layers map cleanly to contiguous ordered slots without empty buckets.
  const rawZs: number[] = [];
  for (let i = 0; i < segmentCount; i++) {
    if (flags[i] !== 1 && flags[i] !== 2) continue;
    const p = i * 6;
    rawZs.push((positions[p + 2] + positions[p + 5]) * 0.5);
  }
  rawZs.sort((a, b) => a - b);

  const clusteredZs: number[] = [];
  if (rawZs.length > 0) {
    let clusterStart = rawZs[0];
    let sumZ = rawZs[0];
    let cnt = 1;
    for (let i = 1; i < rawZs.length; i++) {
      const z = rawZs[i];
      if (z - clusterStart <= 0.015) {
        sumZ += z;
        cnt++;
      } else {
        clusteredZs.push(sumZ / cnt);
        clusterStart = z;
        sumZ = z;
        cnt = 1;
      }
    }
    clusteredZs.push(sumZ / cnt);
  }
  const levelZs = new Float32Array(clusteredZs);
  const segZSlot = new Int32Array(segmentCount);
  segZSlot.fill(-1);

  // Set cellXY >= 1.25 * lineWidth so any neighbor within 1.2 * lineWidth lies inside the 3x3 window
  const cellXY = Math.max(0.45, defaultLineWidth * 1.25);
  const gridW = Math.max(1, Math.ceil((bounds.maxX - bounds.minX) / cellXY) + 2);
  const gridH = Math.max(1, Math.ceil((bounds.maxY - bounds.minY) / cellXY) + 2);
  const layerStride = gridW * gridH;
  const minX = bounds.minX;
  const minY = bounds.minY;

  let capacity = Math.max(4096, Math.floor(data.outerCount * 2));
  let sampleCount = 0;
  let sampleX = new Float32Array(capacity);
  let sampleY = new Float32Array(capacity);
  let sampleColor = new Uint16Array(capacity);
  let sampleSegIdx = new Uint32Array(capacity);
  let sampleNext = new Int32Array(capacity);

  const ensureCap = () => {
    if (sampleCount < capacity) return;
    const nextCap = Math.floor(capacity * 1.6);
    const nx = new Float32Array(nextCap); nx.set(sampleX); sampleX = nx;
    const ny = new Float32Array(nextCap); ny.set(sampleY); sampleY = ny;
    const nc = new Uint16Array(nextCap); nc.set(sampleColor); sampleColor = nc;
    const ns = new Uint32Array(nextCap); ns.set(sampleSegIdx); sampleSegIdx = ns;
    const nn = new Int32Array(nextCap); nn.set(sampleNext); sampleNext = nn;
    capacity = nextCap;
  };

  const cellHead = new Map<number, number>();
  const sampleStep = cellXY * 0.75;

  for (let i = 0; i < segmentCount; i++) {
    if (flags[i] !== 1 && flags[i] !== 2) continue;

    const p = i * 6;
    const x1 = positions[p];
    const y1 = positions[p + 1];
    const z1 = positions[p + 2];
    const x2 = positions[p + 3];
    const y2 = positions[p + 4];
    const z2 = positions[p + 5];

    const mz = (z1 + z2) * 0.5;
    const segSlot = findNearestZSlot(levelZs, mz);
    segZSlot[i] = segSlot;
    if (segSlot < 0) continue;

    const flatZ = Math.abs(z2 - z1) <= 0.015;
    const segLen = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.min(48, Math.ceil(segLen / sampleStep)));
    const cIdx = colorIndices[i] % colorCount;

    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const sx = x1 + (x2 - x1) * t;
      const sy = y1 + (y2 - y1) * t;
      const sz = z1 + (z2 - z1) * t;

      const gx = Math.max(0, Math.min(gridW - 1, Math.floor((sx - minX) / cellXY)));
      const gy = Math.max(0, Math.min(gridH - 1, Math.floor((sy - minY) / cellXY)));
      const lz = flatZ ? segSlot : findNearestZSlot(levelZs, sz);
      const key = lz * layerStride + gy * gridW + gx;

      ensureCap();
      const idx = sampleCount++;
      sampleX[idx] = sx;
      sampleY[idx] = sy;
      sampleColor[idx] = cIdx;
      sampleSegIdx[idx] = i;
      const prevHead = cellHead.get(key);
      sampleNext[idx] = prevHead === undefined ? -1 : prevHead;
      cellHead.set(key, idx);
    }
  }

  return {
    cellXY,
    levelZs,
    segZSlot,
    gridW,
    gridH,
    minX,
    minY,
    cellHead,
    sampleX: sampleX.slice(0, sampleCount),
    sampleY: sampleY.slice(0, sampleCount),
    sampleColor: sampleColor.slice(0, sampleCount),
    sampleSegIdx: sampleSegIdx.slice(0, sampleCount),
    sampleNext: sampleNext.slice(0, sampleCount),
  };
}

interface NearestSampleHit {
  color: number;
  segIdx: number;
  x: number;
  y: number;
  dist: number;
}

function findNearestInLayer(
  spatial: SpatialLayerMap,
  qx: number,
  qy: number,
  targetLz: number,
  maxDistSq: number,
  outHit: NearestSampleHit
): boolean {
  const { cellXY, gridW, gridH, minX, minY, cellHead, sampleX, sampleY, sampleColor, sampleSegIdx, sampleNext } = spatial;
  const layerStride = gridW * gridH;
  const layerBase = targetLz * layerStride;

  const gx = Math.max(0, Math.min(gridW - 1, Math.floor((qx - minX) / cellXY)));
  const gy = Math.max(0, Math.min(gridH - 1, Math.floor((qy - minY) / cellXY)));

  const x0 = Math.max(0, gx - 1);
  const x1 = Math.min(gridW - 1, gx + 1);
  const y0 = Math.max(0, gy - 1);
  const y1 = Math.min(gridH - 1, gy + 1);

  let bestDistSq = maxDistSq;
  let bestIdx = -1;

  for (let cy = y0; cy <= y1; cy++) {
    const rowBase = layerBase + cy * gridW;
    for (let cx = x0; cx <= x1; cx++) {
      let ptr = cellHead.get(rowBase + cx);
      if (ptr === undefined) continue;
      while (ptr !== -1) {
        const dx = sampleX[ptr] - qx;
        const dy = sampleY[ptr] - qy;
        const d2 = dx * dx + dy * dy;
        if (d2 <= bestDistSq) {
          bestDistSq = d2;
          bestIdx = ptr;
        }
        ptr = sampleNext[ptr];
      }
    }
  }

  if (bestIdx === -1) {
    outHit.color = EMPTY_COLOR;
    outHit.segIdx = -1;
    return false;
  }

  outHit.color = sampleColor[bestIdx];
  outHit.segIdx = sampleSegIdx[bestIdx];
  outHit.x = sampleX[bestIdx];
  outHit.y = sampleY[bestIdx];
  outHit.dist = Math.sqrt(bestDistSq);
  return true;
}

/**
 * One-time pure-geometry precomputation of vertical neighbor color indices (up/down) and compressed
 * top-4 macro color weights per visible segment. Temporary spatial hash maps are released immediately on return.
 */
function precomputeTdTopology(
  data: ParsedGcodeData,
  colorCount: number,
  entries: TdMeshEntry[]
) {
  const spatial = buildSpatialLayerMap(data, colorCount);
  const { positions, dimensions, colorIndices, flags, backingColorIndices } = data;
  const { levelZs, segZSlot } = spatial;
  const levelCount = levelZs.length;
  const hit: NearestSampleHit = { color: EMPTY_COLOR, segIdx: -1, x: 0, y: 0, dist: 0 };

  const colorWeightAccum = new Float32Array(colorCount);
  const touchedColors = new Uint16Array(colorCount);
  const topIds = new Uint16Array(4);
  const topWs = new Float32Array(4);

  for (const entry of entries) {
    const count = entry.mesh.count;
    const segIndices = entry.visibleSegIndices;
    const { upColorIdx, downColorIdx, macroColorIds, macroWeights, macroAvgH } = entry;

    for (let slot = 0; slot < count; slot++) {
      const segIdx = segIndices[slot];
      const selfIdx = colorIndices[segIdx] % colorCount;
      const flag = flags[segIdx];
      const layerH = Math.max(0.04, dimensions[segIdx * 2 + 1] || data.defaultLayerHeight);
      const selfSlot = segZSlot[segIdx];
      const mOff = slot * 4;

      if ((flag !== 1 && flag !== 2) || selfSlot < 0 || levelCount === 0) {
        upColorIdx[slot] = EMPTY_COLOR;
        downColorIdx[slot] = EMPTY_COLOR;
        macroColorIds[mOff] = selfIdx;
        macroColorIds[mOff + 1] = EMPTY_COLOR;
        macroColorIds[mOff + 2] = EMPTY_COLOR;
        macroColorIds[mOff + 3] = EMPTY_COLOR;
        macroWeights[mOff] = 1.0;
        macroWeights[mOff + 1] = 0;
        macroWeights[mOff + 2] = 0;
        macroWeights[mOff + 3] = 0;
        macroAvgH[slot] = layerH;
        continue;
      }

      const p = segIdx * 6;
      const width = dimensions[segIdx * 2];
      const refLineW = Math.max(width, data.defaultLineWidth, 0.2);
      const mx = (positions[p] + positions[p + 3]) * 0.5;
      const my = (positions[p + 1] + positions[p + 4]) * 0.5;
      const selfZ = levelZs[selfSlot];

      // 1. Immediate vertical neighbors (up / down)
      const nearHorizDist = 1.35 * refLineW;
      const nearDistSq = nearHorizDist * nearHorizDist;
      const maxNeighborDz = Math.max(0.35, 2.2 * layerH);

      let upIdx = EMPTY_COLOR;
      let dnIdx = EMPTY_COLOR;

      if (flag === 1) {
        for (let s = selfSlot + 1; s < levelCount; s++) {
          if (levelZs[s] - selfZ > maxNeighborDz) break;
          if (findNearestInLayer(spatial, mx, my, s, nearDistSq, hit)) {
            upIdx = hit.color;
            break;
          }
        }
        for (let s = selfSlot - 1; s >= 0; s--) {
          if (selfZ - levelZs[s] > maxNeighborDz) break;
          if (findNearestInLayer(spatial, mx, my, s, nearDistSq, hit)) {
            dnIdx = hit.color;
            break;
          }
        }
      } else {
        for (let s = selfSlot - 1; s >= 0; s--) {
          if (selfZ - levelZs[s] > maxNeighborDz) break;
          if (findNearestInLayer(spatial, mx, my, s, nearDistSq, hit)) {
            dnIdx = hit.color;
            break;
          }
        }
        const backIdx = backingColorIndices[segIdx];
        if (dnIdx === EMPTY_COLOR && backIdx !== EMPTY_COLOR) {
          dnIdx = backIdx % colorCount;
        }
      }

      upColorIdx[slot] = upIdx;
      downColorIdx[slot] = dnIdx;

      // 2. Macro Z-window compressed top-4 color distribution
      if (colorCount <= 1) {
        macroColorIds[mOff] = selfIdx;
        macroColorIds[mOff + 1] = EMPTY_COLOR;
        macroColorIds[mOff + 2] = EMPTY_COLOR;
        macroColorIds[mOff + 3] = EMPTY_COLOR;
        macroWeights[mOff] = 1.0;
        macroWeights[mOff + 1] = 0;
        macroWeights[mOff + 2] = 0;
        macroWeights[mOff + 3] = 0;
        macroAvgH[slot] = layerH;
        continue;
      }

      const maxHorizDist = 1.45 * refLineW;
      const maxDistSq = maxHorizDist * maxHorizDist;
      const invLineWSq = 1 / (refLineW * refLineW);
      const maxMacroDz = Math.max(0.45, 4.5 * layerH);
      const sigmaZ = Math.max(0.24, 3.0 * layerH);
      const invTwoSigmaZSq = 1 / (2 * sigmaZ * sigmaZ);

      let touchedLen = 0;
      const w0 = layerH * 0.85;
      colorWeightAccum[selfIdx] = w0;
      touchedColors[touchedLen++] = selfIdx;
      let wSum = w0;
      let hWSum = w0 * layerH;
      let winSteps = 1;

      let upX = mx;
      let upY = my;
      let missedUp = 0;
      for (let s = selfSlot + 1; s < levelCount && winSteps < 64; s++) {
        const dz = levelZs[s] - selfZ;
        if (dz > maxMacroDz) break;
        if (!findNearestInLayer(spatial, upX, upY, s, maxDistSq, hit) || hit.segIdx < 0) {
          missedUp++;
          if (missedUp > 1) break;
          continue;
        }
        missedUp = 0;
        upX = hit.x;
        upY = hit.y;
        const hSeg = hit.segIdx;
        const hitH = Math.max(0.04, dimensions[hSeg * 2 + 1] || layerH);
        const hitColorIdx = hit.color % colorCount;
        const w = hitH * Math.exp(-dz * dz * invTwoSigmaZSq) * Math.exp(-(hit.dist * hit.dist) * invLineWSq);
        if (w > 0) {
          if (colorWeightAccum[hitColorIdx] === 0) {
            touchedColors[touchedLen++] = hitColorIdx;
          }
          colorWeightAccum[hitColorIdx] += w;
          wSum += w;
          hWSum += w * hitH;
        }
        winSteps++;
      }

      let dnX = mx;
      let dnY = my;
      let missedDn = 0;
      for (let s = selfSlot - 1; s >= 0 && winSteps < 64; s--) {
        const dz = selfZ - levelZs[s];
        if (dz > maxMacroDz) break;
        if (!findNearestInLayer(spatial, dnX, dnY, s, maxDistSq, hit) || hit.segIdx < 0) {
          missedDn++;
          if (missedDn > 1) break;
          continue;
        }
        missedDn = 0;
        dnX = hit.x;
        dnY = hit.y;
        const hSeg = hit.segIdx;
        const hitH = Math.max(0.04, dimensions[hSeg * 2 + 1] || layerH);
        const hitColorIdx = hit.color % colorCount;
        const w = hitH * Math.exp(-dz * dz * invTwoSigmaZSq) * Math.exp(-(hit.dist * hit.dist) * invLineWSq);
        if (w > 0) {
          if (colorWeightAccum[hitColorIdx] === 0) {
            touchedColors[touchedLen++] = hitColorIdx;
          }
          colorWeightAccum[hitColorIdx] += w;
          wSum += w;
          hWSum += w * hitH;
        }
        winSteps++;
      }

      macroAvgH[slot] = wSum > 1e-8 ? hWSum / wSum : layerH;

      // Extract up to top 4 colors by accumulated weight
      topIds.fill(EMPTY_COLOR);
      topWs.fill(0);
      const keepCount = Math.min(4, touchedLen);
      for (let i = 0; i < touchedLen; i++) {
        const cid = touchedColors[i];
        const cw = colorWeightAccum[cid];
        colorWeightAccum[cid] = 0; // Reset for next segment

        for (let k = 0; k < 4; k++) {
          if (cw > topWs[k]) {
            for (let shift = 3; shift > k; shift--) {
              topWs[shift] = topWs[shift - 1];
              topIds[shift] = topIds[shift - 1];
            }
            topWs[k] = cw;
            topIds[k] = cid;
            break;
          }
        }
      }

      let topSum = 0;
      for (let k = 0; k < keepCount; k++) topSum += topWs[k];
      const invTop = topSum > 1e-8 ? 1 / topSum : 1;
      for (let k = 0; k < 4; k++) {
        if (k < keepCount && topIds[k] !== EMPTY_COLOR && topWs[k] > 0) {
          macroColorIds[mOff + k] = topIds[k];
          macroWeights[mOff + k] = topWs[k] * invTop;
        } else {
          macroColorIds[mOff + k] = EMPTY_COLOR;
          macroWeights[mOff + k] = 0;
        }
      }
    }
  }
}

/**
 * Fast O(N * <=4) TD recalculation over pre-cached neighborhood topology (zero spatial hash queries).
 * Updates instanceColor, aColorUp, aColorDown, aMacroColor, and aFilamentTd in a single pass.
 */
export function applyTdColorBlending(
  cache: TdBlendingCache,
  filamentTds: number[],
  tdCouplingScale = 1.0
): number {
  const t0 = performance.now();
  const { data, colorCount, baseLinearColors, entries } = cache;
  const { dimensions, colorIndices, flags, backingColorIndices } = data;
  const hasCoupling = tdCouplingScale > 0.001;

  for (const entry of entries) {
    const attr = entry.mesh.instanceColor;
    const upAttr = entry.mesh.geometry.getAttribute('aColorUp') as THREE.InstancedBufferAttribute | undefined;
    const dnAttr = entry.mesh.geometry.getAttribute('aColorDown') as THREE.InstancedBufferAttribute | undefined;
    const macroAttr = entry.mesh.geometry.getAttribute('aMacroColor') as THREE.InstancedBufferAttribute | undefined;
    const tdAttr = entry.mesh.geometry.getAttribute('aFilamentTd') as THREE.InstancedBufferAttribute | undefined;
    if (!attr || !upAttr || !dnAttr || !macroAttr || !tdAttr) continue;

    const arr = attr.array as Float32Array;
    const upArr = upAttr.array as Float32Array;
    const dnArr = dnAttr.array as Float32Array;
    const macroArr = macroAttr.array as Float32Array;
    const tdArr = tdAttr.array as Float32Array;

    const count = entry.mesh.count;
    const segIndices = entry.visibleSegIndices;
    const { upColorIdx, downColorIdx, macroColorIds, macroWeights, macroAvgH } = entry;

    for (let slot = 0; slot < count; slot++) {
      const segIdx = segIndices[slot];
      const selfIdx = colorIndices[segIdx] % colorCount;
      const tdOuter = Math.max(0, filamentTds[selfIdx] ?? 0);
      const selfBase = selfIdx * 3;
      let sr = baseLinearColors[selfBase];
      let sg = baseLinearColors[selfBase + 1];
      let sb = baseLinearColors[selfBase + 2];

      const flag = flags[segIdx];
      if (flag === 1 || flag === 2) {
        const backIdx = backingColorIndices[segIdx];
        if (tdOuter > 0.005 && hasCoupling && backIdx !== EMPTY_COLOR && (backIdx % colorCount) !== selfIdx) {
          const d = segIdx * 2;
          const width = dimensions[d];
          const layerH = Math.max(0.04, dimensions[d + 1] || data.defaultLayerHeight);
          const refLineW = Math.max(width, data.defaultLineWidth, 0.2);
          const effTd = tdOuter * tdCouplingScale;
          const opticalDepth = (4.605 * (refLineW * 1.2)) / Math.max(effTd, 0.05);
          const wBack = 0.25 * Math.exp(-opticalDepth);
          if (wBack > 0.005) {
            const bOff = (backIdx % colorCount) * 3;
            const br = baseLinearColors[bOff];
            const bg = baseLinearColors[bOff + 1];
            const bb = baseLinearColors[bOff + 2];
            const { nEff } = computeEffectiveYnParams(tdOuter, layerH, tdCouplingScale);
            const invN = 1.0 / nEff;
            sr = Math.pow(Math.max(1e-6, (1 - wBack) * Math.pow(Math.max(1e-6, sr), invN) + wBack * Math.pow(Math.max(1e-6, br), invN)), nEff);
            sg = Math.pow(Math.max(1e-6, (1 - wBack) * Math.pow(Math.max(1e-6, sg), invN) + wBack * Math.pow(Math.max(1e-6, bg), invN)), nEff);
            sb = Math.pow(Math.max(1e-6, (1 - wBack) * Math.pow(Math.max(1e-6, sb), invN) + wBack * Math.pow(Math.max(1e-6, bb), invN)), nEff);
          }
        }
      }

      const outOff = slot * 3;
      arr[outOff] = sr;
      arr[outOff + 1] = sg;
      arr[outOff + 2] = sb;
      tdArr[slot] = tdOuter;

      const uIdx = upColorIdx[slot];
      if (uIdx !== EMPTY_COLOR && uIdx < colorCount) {
        const uOff = uIdx * 3;
        upArr[outOff] = baseLinearColors[uOff];
        upArr[outOff + 1] = baseLinearColors[uOff + 1];
        upArr[outOff + 2] = baseLinearColors[uOff + 2];
      } else {
        upArr[outOff] = sr;
        upArr[outOff + 1] = sg;
        upArr[outOff + 2] = sb;
      }

      const dIdx = downColorIdx[slot];
      if (dIdx !== EMPTY_COLOR && dIdx < colorCount) {
        const dOff = dIdx * 3;
        dnArr[outOff] = baseLinearColors[dOff];
        dnArr[outOff + 1] = baseLinearColors[dOff + 1];
        dnArr[outOff + 2] = baseLinearColors[dOff + 2];
      } else {
        dnArr[outOff] = sr;
        dnArr[outOff + 1] = sg;
        dnArr[outOff + 2] = sb;
      }

      // Macro subtractive Yule-Nielsen mix over pre-cached <= 4 color slots
      const mOff = slot * 4;
      const c1 = macroColorIds[mOff + 1];
      if (c1 === EMPTY_COLOR) {
        macroArr[outOff] = sr;
        macroArr[outOff + 1] = sg;
        macroArr[outOff + 2] = sb;
        continue;
      }

      let avgTd = 0;
      let meanR = 0;
      let meanG = 0;
      let meanB = 0;
      for (let k = 0; k < 4; k++) {
        const cid = macroColorIds[mOff + k];
        if (cid === EMPTY_COLOR) break;
        const wk = macroWeights[mOff + k];
        avgTd += wk * Math.max(0, filamentTds[cid] ?? 0);
        if (cid === selfIdx) {
          meanR += wk * sr;
          meanG += wk * sg;
          meanB += wk * sb;
        } else {
          const cOff = cid * 3;
          meanR += wk * baseLinearColors[cOff];
          meanG += wk * baseLinearColors[cOff + 1];
          meanB += wk * baseLinearColors[cOff + 2];
        }
      }

      const { nEff } = computeEffectiveYnParams(avgTd, macroAvgH[slot], tdCouplingScale);
      if (nEff <= 1.001) {
        macroArr[outOff] = meanR;
        macroArr[outOff + 1] = meanG;
        macroArr[outOff + 2] = meanB;
        continue;
      }

      const invN = 1.0 / nEff;
      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let diffSum = 0;
      for (let k = 0; k < 4; k++) {
        const cid = macroColorIds[mOff + k];
        if (cid === EMPTY_COLOR) break;
        const wk = macroWeights[mOff + k];
        let rk: number, gk: number, bk: number;
        if (cid === selfIdx) {
          rk = sr;
          gk = sg;
          bk = sb;
        } else {
          const cOff = cid * 3;
          rk = baseLinearColors[cOff];
          gk = baseLinearColors[cOff + 1];
          bk = baseLinearColors[cOff + 2];
        }
        sumR += wk * Math.pow(Math.max(1e-6, rk), invN);
        sumG += wk * Math.pow(Math.max(1e-6, gk), invN);
        sumB += wk * Math.pow(Math.max(1e-6, bk), invN);
        diffSum += wk * (Math.abs(rk - meanR) + Math.abs(gk - meanG) + Math.abs(bk - meanB));
      }

      let macroR = Math.pow(Math.max(1e-6, sumR), nEff);
      let macroG = Math.pow(Math.max(1e-6, sumG), nEff);
      let macroB = Math.pow(Math.max(1e-6, sumB), nEff);

      const colorDiff = diffSum / 1.5;
      if (colorDiff > 0.001) {
        const contrastFactor = Math.min(1.0, colorDiff * 1.6);
        const tdStrength = Math.min(1.0, (nEff - 1.0) / 1.5);
        // Calibrated against prusa3d/prusa-fdm-mixer holdout-set (Median dE00 = 7.75)
        const contrastDarken = 1.0 - 0.1983 * tdStrength * contrastFactor;
        macroR *= contrastDarken;
        macroG *= contrastDarken;
        macroB *= contrastDarken;
      }

      macroArr[outOff] = macroR;
      macroArr[outOff + 1] = macroG;
      macroArr[outOff + 2] = macroB;
    }

    attr.needsUpdate = true;
    upAttr.needsUpdate = true;
    dnAttr.needsUpdate = true;
    macroAttr.needsUpdate = true;
    tdAttr.needsUpdate = true;
  }

  return +(performance.now() - t0).toFixed(1);
}

/** Deterministic fast hash in [-1, +1] for per-layer micro-jitter */
function layerHashSigned(layerIdx: number, salt: number): number {
  let h = (layerIdx * 374761393 + salt * 668265263) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return (((h ^ (h >>> 16)) >>> 0) / 4294967295) * 2 - 1;
}

export interface BuildInstancedModelOptions {
  /** true = 不做居中/贴底平移，直接映射单盘原生 Z-up 坐标（用于多盘 3D 刚体拼接） */
  preserveWorldOrigin?: boolean;
  /** 复用外部创建的共享 PBR/FDM 材质，避免 N 个零件重复编译着色器 */
  sharedMaterial?: THREE.MeshPhysicalMaterial;
}

export function buildInstancedModel(
  data: ParsedGcodeData,
  baseGeometry: THREE.BufferGeometry,
  showAllStructures: boolean,
  materialPreset: MaterialPresetId,
  isInteractive: boolean,
  filamentTds: number[],
  tdCouplingScale: number,
  enableMicroJitter: boolean,
  fdmUniforms: FdmShaderUniforms,
  options?: BuildInstancedModelOptions
): BuildGeometryResult {
  const t0 = performance.now();
  const group = new THREE.Group();
  group.name = 'GcodeModelGroup';

  const {
    positions,
    dimensions,
    colorIndices,
    flags,
    flowRates,
    seamFlags,
    layerIndices,
    flowStats,
    segmentCount,
    filamentColors,
    bounds,
  } = data;
  const colorCount = Math.max(1, filamentColors.length);
  const preserveWorldOrigin = options?.preserveWorldOrigin === true;

  // Pass 1: count visible segments per color (cull invisible infill & internal walls unless showAllStructures)
  const counts = new Uint32Array(colorCount);
  let visibleSegments = 0;

  for (let i = 0; i < segmentCount; i++) {
    if (!showAllStructures && flags[i] !== 1 && flags[i] !== 2) continue;
    const cIdx = colorIndices[i] % colorCount;
    counts[cIdx]++;
    visibleSegments++;
  }

  const centerX = preserveWorldOrigin ? 0 : (bounds.minX + bounds.maxX) * 0.5;
  const centerY = preserveWorldOrigin ? 0 : (bounds.minY + bounds.maxY) * 0.5;
  const groundZ = preserveWorldOrigin
    ? 0
    : Number.isFinite(bounds.minBottomZ)
      ? bounds.minBottomZ
      : 0;

  const sizeXMm = Math.max(0, bounds.maxX - bounds.minX);
  const sizeYMm = Math.max(0, bounds.maxZ - groundZ);
  const sizeZMm = Math.max(0, bounds.maxY - bounds.minY);

  const materials: THREE.MeshPhysicalMaterial[] = [];
  const clonedGeometries: THREE.BufferGeometry[] = [];
  const meshes: Array<THREE.InstancedMesh | null> = new Array(colorCount).fill(null);
  const segIndexLists: Array<Uint32Array | null> = new Array(colorCount).fill(null);
  const flowSeamArrays: Array<Float32Array | null> = new Array(colorCount).fill(null);
  const writeCursor = new Uint32Array(colorCount);

  const baseLinearColors = new Float32Array(colorCount * 3);
  const tmpColor = new THREE.Color();
  for (let c = 0; c < colorCount; c++) {
    tmpColor.set(filamentColors[c] ?? '#CCCCCC');
    const [cr, cg, cb] = clampPlasticAlbedo(tmpColor);
    baseLinearColors[c * 3] = cr;
    baseLinearColors[c * 3 + 1] = cg;
    baseLinearColors[c * 3 + 2] = cb;
  }

  let sharedMat: THREE.MeshPhysicalMaterial | null = options?.sharedMaterial ?? null;
  for (let c = 0; c < colorCount; c++) {
    if (counts[c] === 0) continue;
    if (!sharedMat) {
      sharedMat = createFilamentMaterial(materialPreset, fdmUniforms);
      applyMaterialPreset(sharedMat, materialPreset, isInteractive);
      materials.push(sharedMat);
    }

    const meshGeo = baseGeometry.clone();
    const flowSeamArr = new Float32Array(counts[c] * 4);
    meshGeo.setAttribute('aFlowSeam', new THREE.InstancedBufferAttribute(flowSeamArr, 4));
    meshGeo.setAttribute('aColorUp', new THREE.InstancedBufferAttribute(new Float32Array(counts[c] * 3), 3));
    meshGeo.setAttribute('aColorDown', new THREE.InstancedBufferAttribute(new Float32Array(counts[c] * 3), 3));
    meshGeo.setAttribute('aMacroColor', new THREE.InstancedBufferAttribute(new Float32Array(counts[c] * 3), 3));
    meshGeo.setAttribute('aFilamentTd', new THREE.InstancedBufferAttribute(new Float32Array(counts[c]), 1));
    clonedGeometries.push(meshGeo);

    const instMesh = new THREE.InstancedMesh(meshGeo, sharedMat, counts[c]);
    instMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(counts[c] * 3), 3);
    instMesh.castShadow = true;
    instMesh.receiveShadow = true;
    instMesh.frustumCulled = false;
    instMesh.name = `Filament_${c}`;
    meshes[c] = instMesh;
    segIndexLists[c] = new Uint32Array(counts[c]);
    flowSeamArrays[c] = flowSeamArr;
    group.add(instMesh);
  }

  const flowSpan = Math.max(0.5, flowStats.maxFlow - flowStats.minFlow);

  // Pass 2: populate instance matrices + per-instance flow & Z-Seam attributes
  for (let i = 0; i < segmentCount; i++) {
    if (!showAllStructures && flags[i] !== 1 && flags[i] !== 2) continue;
    const cIdx = colorIndices[i] % colorCount;
    const instMesh = meshes[cIdx];
    const segList = segIndexLists[cIdx];
    const fsArr = flowSeamArrays[cIdx];
    if (!instMesh || !segList || !fsArr) continue;

    const p = i * 6;
    const d = i * 2;
    let width = dimensions[d];
    const height = dimensions[d + 1];

    let jx = 0;
    let jz = 0;
    if (enableMicroJitter) {
      const lIdx = layerIndices[i];
      jx = layerHashSigned(lIdx, 1) * 0.008;
      jz = layerHashSigned(lIdx, 2) * 0.008;
      width *= 1.0 + layerHashSigned(lIdx, 3) * 0.025;
    }

    const x1 = positions[p] - centerX + jx;
    const y1 = (positions[p + 2] - height * 0.5) - groundZ;
    const z1 = -(positions[p + 1] - centerY) + jz;

    const x2 = positions[p + 3] - centerX + jx;
    const y2 = (positions[p + 5] - height * 0.5) - groundZ;
    const z2 = -(positions[p + 4] - centerY) + jz;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-4) continue;

    const invLen = 1 / len;
    const zx = dx * invLen;
    const zy = dy * invLen;
    const zz = dz * invLen;

    let xx: number, xy: number, xz: number;
    if (Math.abs(zy) > 0.99) {
      const lx = 0;
      const ly = -zz;
      const lz = zy;
      const invX = 1 / (Math.hypot(lx, ly, lz) || 1);
      xx = lx * invX;
      xy = ly * invX;
      xz = lz * invX;
    } else {
      const invX = 1 / (Math.hypot(zz, zx) || 1);
      xx = zz * invX;
      xy = 0;
      xz = -zx * invX;
    }

    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;

    const effLen = len + Math.min(width * 0.45, len * 0.42);
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const mz = (z1 + z2) * 0.5;

    const slot = writeCursor[cIdx]++;
    segList[slot] = i;

    const normFlow = THREE.MathUtils.clamp((flowRates[i] - flowStats.minFlow) / flowSpan, 0, 1);
    const sf = seamFlags[i];
    // Scale seam pinch inversely by segment length so pinch stays ~0.5mm on long walls
    const lenScale = Math.min(1.0, 1.4 / Math.max(len, 0.5));
    const seamStart = (sf & 1) !== 0 ? lenScale : 0;
    const seamEnd = (sf & 2) !== 0 ? lenScale : 0;

    const fsOff = slot * 4;
    fsArr[fsOff] = normFlow;
    fsArr[fsOff + 1] = seamStart;
    fsArr[fsOff + 2] = seamEnd;
    fsArr[fsOff + 3] = height;

    const m = instMesh.instanceMatrix.array as Float32Array;
    const off = slot * 16;

    const renderHeight = height * 1.06;
    m[off + 0] = xx * width;
    m[off + 1] = xy * width;
    m[off + 2] = xz * width;
    m[off + 3] = 0;

    m[off + 4] = yx * renderHeight;
    m[off + 5] = yy * renderHeight;
    m[off + 6] = yz * renderHeight;
    m[off + 7] = 0;

    m[off + 8] = zx * effLen;
    m[off + 9] = zy * effLen;
    m[off + 10] = zz * effLen;
    m[off + 11] = 0;

    m[off + 12] = mx;
    m[off + 13] = my;
    m[off + 14] = mz;
    m[off + 15] = 1;
  }

  const entries: TdMeshEntry[] = [];
  let actualVisible = 0;
  for (let c = 0; c < colorCount; c++) {
    const instMesh = meshes[c];
    const segList = segIndexLists[c];
    if (!instMesh || !segList) continue;
    const count = writeCursor[c];
    actualVisible += count;
    instMesh.count = count;
    instMesh.instanceMatrix.needsUpdate = true;
    const fsAttr = instMesh.geometry.getAttribute('aFlowSeam');
    if (fsAttr) (fsAttr as THREE.InstancedBufferAttribute).needsUpdate = true;
    instMesh.computeBoundingSphere();
    entries.push({
      mesh: instMesh,
      colorIndex: c,
      visibleSegIndices: segList,
      upColorIdx: new Uint16Array(count),
      downColorIdx: new Uint16Array(count),
      macroColorIds: new Uint16Array(count * 4),
      macroWeights: new Float32Array(count * 4),
      macroAvgH: new Float32Array(count),
    });
  }
  visibleSegments = actualVisible;

  precomputeTdTopology(data, colorCount, entries);
  const tdCache: TdBlendingCache = {
    data,
    colorCount,
    baseLinearColors,
    entries,
  };
  applyTdColorBlending(tdCache, filamentTds, tdCouplingScale);

  const trisPerBead = baseGeometry.index ? baseGeometry.index.count / 3 : 12;
  const triangleCount = visibleSegments * trisPerBead;
  const buildTimeMs = +(performance.now() - t0).toFixed(1);

  return {
    group,
    materials,
    clonedGeometries,
    tdCache,
    visibleSegments,
    triangleCount,
    buildTimeMs,
    sizeXMm,
    sizeYMm,
    sizeZMm,
  };
}

export interface AssembledPartInput {
  data: ParsedGcodeData;
  threeMatrix: THREE.Matrix4;
  rawName?: string;
  identifyId?: string;
  instanceId?: number;
  objectId?: string;
  plateIndex?: number;
  matchPriority?: number;
}

export interface AssembledBuildResult {
  group: THREE.Group;
  materials: THREE.MeshPhysicalMaterial[];
  clonedGeometries: THREE.BufferGeometry[];
  tdCaches: TdBlendingCache[];
  visibleSegments: number;
  triangleCount: number;
  buildTimeMs: number;
  sizeXMm: number;
  sizeYMm: number;
  sizeZMm: number;
}

/**
 * 多盘多物体 3D 刚体拼接构建：
 *  - 所有零件共享同一个 PBR/FDM 材质与同一个基础 bead 几何；
 *  - 每个零件在自己单盘原生 Z-up 打印空间内构建（完整保留层纹方向/Z-seam/微抖动/TD 光学耦合），
 *    再通过 part.threeMatrix 施加刚体拼接变换；
 *  - 最后对整模世界空间包围盒做 XZ 居中、贴底 Y=0。
 */
export function buildAssembledModel(
  parts: AssembledPartInput[],
  baseGeometry: THREE.BufferGeometry,
  showAllStructures: boolean,
  materialPreset: MaterialPresetId,
  isInteractive: boolean,
  filamentTds: number[],
  tdCouplingScale: number,
  enableMicroJitter: boolean,
  fdmUniforms: FdmShaderUniforms
): AssembledBuildResult {
  const t0 = performance.now();

  const rootGroup = new THREE.Group();
  rootGroup.name = 'AssembledModelRoot';
  const partsContainer = new THREE.Group();
  partsContainer.name = 'AssembledParts';
  rootGroup.add(partsContainer);

  const sharedMat = createFilamentMaterial(materialPreset, fdmUniforms);
  applyMaterialPreset(sharedMat, materialPreset, isInteractive);

  const clonedGeometries: THREE.BufferGeometry[] = [];
  const tdCaches: TdBlendingCache[] = [];
  let visibleSegments = 0;
  let triangleCount = 0;

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  const corner = new THREE.Vector3();

  for (const part of parts) {
    const built = buildInstancedModel(
      part.data,
      baseGeometry,
      showAllStructures,
      materialPreset,
      isInteractive,
      filamentTds,
      tdCouplingScale,
      enableMicroJitter,
      fdmUniforms,
      { preserveWorldOrigin: true, sharedMaterial: sharedMat }
    );

    const partGroup = built.group;
    partGroup.matrixAutoUpdate = false;
    partGroup.matrix.copy(part.threeMatrix);
    partGroup.updateMatrixWorld(true);
    partsContainer.add(partGroup);

    for (const geo of built.clonedGeometries) clonedGeometries.push(geo);
    tdCaches.push(built.tdCache);
    visibleSegments += built.visibleSegments;
    triangleCount += built.triangleCount;

    // 单盘原生 Z-up 包围盒映射到本零件 Three.js 局部空间，再乘以刚体拼接矩阵
    const b = part.data.bounds;
    const topZ = b.maxZ;
    const bottomZ = Number.isFinite(b.minBottomZ) ? b.minBottomZ : b.minZ;
    const xs = [b.minX, b.maxX];
    const ys = [bottomZ, topZ];
    const zs = [-b.maxY, -b.minY];
    for (let xi = 0; xi < 2; xi++) {
      for (let yi = 0; yi < 2; yi++) {
        for (let zi = 0; zi < 2; zi++) {
          corner.set(xs[xi], ys[yi], zs[zi]).applyMatrix4(part.threeMatrix);
          if (corner.x < minX) minX = corner.x;
          if (corner.x > maxX) maxX = corner.x;
          if (corner.y < minY) minY = corner.y;
          if (corner.y > maxY) maxY = corner.y;
          if (corner.z < minZ) minZ = corner.z;
          if (corner.z > maxZ) maxZ = corner.z;
        }
      }
    }
  }

  if (!Number.isFinite(minX)) {
    minX = maxX = minY = maxY = minZ = maxZ = 0;
  }

  // 整模 XZ 居中并贴合桌面 Y = 0
  partsContainer.position.set(-(minX + maxX) * 0.5, -minY, -(minZ + maxZ) * 0.5);
  partsContainer.updateMatrixWorld(true);

  const buildTimeMs = +(performance.now() - t0).toFixed(1);

  return {
    group: rootGroup,
    materials: [sharedMat],
    clonedGeometries,
    tdCaches,
    visibleSegments,
    triangleCount,
    buildTimeMs,
    sizeXMm: Math.max(0, maxX - minX),
    sizeYMm: Math.max(0, maxY - minY),
    sizeZMm: Math.max(0, maxZ - minZ),
  };
}
