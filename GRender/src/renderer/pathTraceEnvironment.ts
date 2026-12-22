import * as THREE from 'three';

/**
 * Path-tracing-only HDR environment preprocessing.
 *
 * The raster preview keeps using the sanitized source equirect through PMREM, while the path
 * tracer receives a separate, energy-controlled copy:
 *  - NaN / Infinity / negative texels are cleared;
 *  - luminance above a soft knee is compressed asymptotically (no hard cut in dark/mid tones);
 *  - tiny, extremely bright lamp texels are gently diffused into their 3x3 neighborhood while
 *    preserving the total emitted energy of each such spot. Large bright areas and the overall
 *    directional contrast are untouched.
 *
 * `EquirectHdrInfoUniform.updateFrom()` builds its marginal/conditional importance-sampling CDFs
 * from the texture assigned to the scene, so handing it this processed copy automatically keeps
 * env-map NEE + MIS in sync with the preprocessed radiance.
 */
export interface PathTraceEnvironmentStats {
  width: number;
  height: number;
  invalidTexelsCleared: number;
  overKneeTexels: number;
  softenedSpikeTexels: number;
  maxLuminanceBefore: number;
  maxLuminanceAfter: number;
  meanLuminanceBefore: number;
  meanLuminanceAfter: number;
}

export interface PathTraceEnvironmentResult {
  texture: THREE.DataTexture;
  stats: PathTraceEnvironmentStats;
}

/** Soft-knee start / asymptotic ceiling, in scene-referred linear luminance. */
export const PATH_TRACE_ENV_SOFT_KNEE_LUM = 8.0;
export const PATH_TRACE_ENV_SOFT_MAX_LUM = 24.0;
/** Isolated extreme lamp texels above this luminance are mild-diffused (energy conserving). */
export const PATH_TRACE_ENV_SPIKE_LUM = 9.0;
export const PATH_TRACE_ENV_SPIKE_CONTRAST = 1.6;
export const PATH_TRACE_ENV_SPIKE_STRENGTH = 0.65;
export const PATH_TRACE_ENV_SPIKE_PASSES = 2;

const LUMA_R = 0.2126;
const LUMA_G = 0.7152;
const LUMA_B = 0.0722;
const MAX_FINITE_RADIANCE = 65504;
const TENT_KERNEL = [1, 2, 1, 2, 4, 2, 1, 2, 1];
const TENT_KERNEL_SUM = 16;

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function softKneeLuminance(lum: number): number {
  if (!(lum > PATH_TRACE_ENV_SOFT_KNEE_LUM)) return lum;
  const knee = PATH_TRACE_ENV_SOFT_KNEE_LUM;
  const span = PATH_TRACE_ENV_SOFT_MAX_LUM - knee;
  return knee + span * (1 - Math.exp(-(lum - knee) / span));
}

function decodeTexel(
  data: ArrayLike<number>,
  index: number,
  halfFloat: boolean
): [number, number, number, number] {
  let r = data[index];
  let g = data[index + 1];
  let b = data[index + 2];
  let a = data[index + 3];
  if (halfFloat) {
    r = THREE.DataUtils.fromHalfFloat(r);
    g = THREE.DataUtils.fromHalfFloat(g);
    b = THREE.DataUtils.fromHalfFloat(b);
    a = THREE.DataUtils.fromHalfFloat(a);
  }
  return [r, g, b, a];
}

/**
 * Builds a linear, half-float equirectangular DataTexture for the path tracer from the freshly
 * loaded source texture. The source image is never modified.
 */
export function createPathTraceEnvironmentTexture(
  source: THREE.Texture
): PathTraceEnvironmentResult | null {
  const image = source.image as
    | { width?: number; height?: number; data?: ArrayLike<number> }
    | undefined;
  const width = Math.floor(image?.width ?? 0);
  const height = Math.floor(image?.height ?? 0);
  const data = image?.data;
  if (!data || width <= 0 || height <= 0 || data.length < width * height * 4) return null;

  const halfFloat = source.type === THREE.HalfFloatType;
  const pixelCount = width * height;
  const rgb = new Float32Array(pixelCount * 3);
  let invalidTexelsCleared = 0;
  let maxLuminanceBefore = 0;
  let meanSumBefore = 0;
  let overKneeTexels = 0;

  for (let i = 0; i < pixelCount; i++) {
    let [r, g, b] = decodeTexel(data, i * 4, halfFloat);
    if (
      !Number.isFinite(r) ||
      !Number.isFinite(g) ||
      !Number.isFinite(b) ||
      r < 0 ||
      g < 0 ||
      b < 0
    ) {
      invalidTexelsCleared++;
    }
    r = Number.isFinite(r) && r > 0 ? Math.min(r, MAX_FINITE_RADIANCE) : 0;
    g = Number.isFinite(g) && g > 0 ? Math.min(g, MAX_FINITE_RADIANCE) : 0;
    b = Number.isFinite(b) && b > 0 ? Math.min(b, MAX_FINITE_RADIANCE) : 0;

    const lum = r * LUMA_R + g * LUMA_G + b * LUMA_B;
    if (lum > maxLuminanceBefore) maxLuminanceBefore = lum;
    meanSumBefore += lum;

    const mapped = softKneeLuminance(lum);
    if (mapped !== lum) overKneeTexels++;
    const scale = lum > 1e-8 ? mapped / lum : 0;
    const out = i * 3;
    rgb[out] = r * scale;
    rgb[out + 1] = g * scale;
    rgb[out + 2] = b * scale;
  }

  // Energy-conserving local diffusion of tiny extreme highlights. Only pixels that are much
  // brighter than their immediate neighborhood participate, so broad windows / skies keep their
  // shape and only 1-3 px "sun" spikes are pre-softened. Horizontal wrap preserves the equirect
  // seam; vertical rows are clamped.
  let softenedSpikeTexels = 0;
  for (let pass = 0; pass < PATH_TRACE_ENV_SPIKE_PASSES; pass++) {
    let passSpikes = 0;
    const next = rgb.slice();
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const p = (y * width + x) * 3;
        const r = rgb[p];
        const g = rgb[p + 1];
        const b = rgb[p + 2];
        const lum = r * LUMA_R + g * LUMA_G + b * LUMA_B;
        if (lum < PATH_TRACE_ENV_SPIKE_LUM) continue;

        let neighborSum = 0;
        let neighborCount = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const yy = Math.min(height - 1, Math.max(0, y + dy));
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const xx = (x + dx + width) % width;
            const q = (yy * width + xx) * 3;
            neighborSum += rgb[q] * LUMA_R + rgb[q + 1] * LUMA_G + rgb[q + 2] * LUMA_B;
            neighborCount++;
          }
        }
        const neighborMean = neighborSum / Math.max(1, neighborCount);
        const contrast = lum / Math.max(neighborMean, 1e-6);
        if (contrast < PATH_TRACE_ENV_SPIKE_CONTRAST) continue;

        const strength =
          PATH_TRACE_ENV_SPIKE_STRENGTH *
          smoothstep(
            PATH_TRACE_ENV_SPIKE_CONTRAST,
            PATH_TRACE_ENV_SPIKE_CONTRAST + 1.0,
            contrast
          ) *
          smoothstep(
            PATH_TRACE_ENV_SPIKE_LUM,
            PATH_TRACE_ENV_SPIKE_LUM + 3.0,
            lum
          );
        if (!(strength > 1e-4)) continue;

        passSpikes++;
        const movedR = r * strength;
        const movedG = g * strength;
        const movedB = b * strength;
        // Remove the moved energy from the spike itself; it is redistributed below. Keeping the
        // center's tent weight on the original pixel yields a mild 3x3 pre-soften (>= ~50% peak
        // remains after the first pass) instead of deleting the lamp.
        next[p] -= movedR * (1 - TENT_KERNEL[4] / TENT_KERNEL_SUM);
        next[p + 1] -= movedG * (1 - TENT_KERNEL[4] / TENT_KERNEL_SUM);
        next[p + 2] -= movedB * (1 - TENT_KERNEL[4] / TENT_KERNEL_SUM);
        for (let dy = -1; dy <= 1; dy++) {
          const yy = Math.min(height - 1, Math.max(0, y + dy));
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const xx = (x + dx + width) % width;
            const q = (yy * width + xx) * 3;
            const k = TENT_KERNEL[(dy + 1) * 3 + (dx + 1)] / TENT_KERNEL_SUM;
            next[q] += movedR * k;
            next[q + 1] += movedG * k;
            next[q + 2] += movedB * k;
          }
        }
      }
    }
    rgb.set(next);
    if (pass === 0) softenedSpikeTexels = passSpikes;
    if (passSpikes === 0) break;
  }

  const outData = new Uint16Array(pixelCount * 4);
  let meanSumAfter = 0;
  let maxLuminanceAfter = 0;
  for (let i = 0; i < pixelCount; i++) {
    const p = i * 3;
    const r = Math.max(0, Math.min(MAX_FINITE_RADIANCE, rgb[p]));
    const g = Math.max(0, Math.min(MAX_FINITE_RADIANCE, rgb[p + 1]));
    const b = Math.max(0, Math.min(MAX_FINITE_RADIANCE, rgb[p + 2]));
    const lum = r * LUMA_R + g * LUMA_G + b * LUMA_B;
    meanSumAfter += lum;
    if (lum > maxLuminanceAfter) maxLuminanceAfter = lum;
    const o = i * 4;
    outData[o] = THREE.DataUtils.toHalfFloat(r);
    outData[o + 1] = THREE.DataUtils.toHalfFloat(g);
    outData[o + 2] = THREE.DataUtils.toHalfFloat(b);
    outData[o + 3] = THREE.DataUtils.toHalfFloat(1);
  }

  const texture = new THREE.DataTexture(
    outData,
    width,
    height,
    THREE.RGBAFormat,
    THREE.HalfFloatType
  );
  texture.name = `GRenderPathTraceEnvironment_${source.name || 'equirect'}`;
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.LinearSRGBColorSpace;
  texture.flipY = source.flipY;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  return {
    texture,
    stats: {
      width,
      height,
      invalidTexelsCleared,
      overKneeTexels,
      softenedSpikeTexels,
      maxLuminanceBefore,
      maxLuminanceAfter,
      meanLuminanceBefore: meanSumBefore / Math.max(1, pixelCount),
      meanLuminanceAfter: meanSumAfter / Math.max(1, pixelCount),
    },
  };
}
