import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

/**
 * Linear-HDR, albedo-demodulated, normal/depth/mask-guided à-trous wavelet denoiser.
 *
 * Everything up to the final present runs on the path tracer's linear float radiance:
 *   HDR radiance (linear, Half/Float) + G-buffer  ->  irradiance = radiance / albedo
 *   -> ping-pong 5x5 à-trous rounds (step 1,2,4,8 [,16 above 2K]) with 4 edge-stopping terms
 *   -> finalLinear = irradiance * albedo  ->  AgX tone mapping + sRGB encode -> canvas.
 *
 * The G-buffer is rasterized from the exact baked path-tracing geometry with the exact same
 * (already scaled) proxy camera and output size, without MSAA / jitter. Albedo is the linear
 * vertex color the path tracer actually shades with; region mask lives in albedo.a
 * (0 = background, 1 = model, 0.5 = optional ground if a proxy ever includes one). The normal /
 * linear-view-depth guide interpolates the SAME smooth world-space vertex normals that the path
 * tracer's BSDF shades with (flatShading=false), rather than deriving a per-triangle plane normal
 * from dFdx/dFdy of the view position. The guide is therefore continuous across each bead, so the
 * denoiser no longer treats a legitimate curved shading gradient as noise and flattens it.
 * (The path tracer's sub-pixel jitter is stochastic; the guide is deliberately a deterministic
 * centre-sampled raster at the identical camera/projection/resolution, the standard low-variance
 * guide for a multi-sample accumulation.)
 */

/** Albedo floor used by the demodulation division (spec: max(albedo, 0.04)). */
export const PATH_TRACE_ALBEDO_FLOOR = 0.04;
/** Soft clamp of single-pixel radiance before demodulation and before accumulation. */
export const PATH_TRACE_RADIANCE_SOFT_KNEE = 8.0;
export const PATH_TRACE_RADIANCE_SOFT_MAX = 24.0;

export const PATH_TRACE_REGION_BACKGROUND = 0.0;
export const PATH_TRACE_REGION_GROUND = 0.5;
export const PATH_TRACE_REGION_MODEL = 1.0;

export const PATH_TRACE_ATROUS_STEPS: readonly number[] = [1, 2, 4, 8, 16];
/**
 * Normal / luminance tuning for the smooth-normal guide:
 * - The normal gate is an angular soft edge stop on the interpolated world normal. Because the
 *   guide is now smooth, a close-up bead only changes ~0.3°/px there (gate ≈ 1, so it never
 *   flattens the gradient), while a thin far-view layer changes 20°+/px and MUST be averaged to
 *   remove noise. Keeping the old cosine power 24 on a smooth-normal guide over-weights that
 *   sub-pixel curvature: at 25-30° between neighbouring pixels (common on the 0.08 mm ring at
 *   1024px) cos^24 is only 0.09-0.03, so far-view grain survived. Power 8 keeps the gate gentle
 *   (≈0.89 at 10°, 0.46 at 25°) while still cutting silhouettes and steep creases (≈0.12 at 40°,
 *   0.03 at 50°). Highlight preservation is handled by the luminance stops below.
 * - The luminance stop is the primary guard for the highlight ridge / shading roll-off. The lit
 *   stop keeps the already verified sharpness 2.2 / cutoff 0.9 (a 60-90% contrast is rejected,
 *   low-contrast noise keeps the full 5x5 footprint); the shadow-adaptive widening below adds the
 *   dark-groove cleanup without loosening the lit bead surface.
 * - Steps [1,2,4,8,16] and the pass count are unchanged: they were tuned for noise energy and
 *   blotch suppression; the detail protection comes from the normal/luminance stops.
 */
export const PATH_TRACE_ATROUS_NORMAL_POWER = 8.0;
export const PATH_TRACE_ATROUS_DEPTH_SIGMA = 0.02;
export const PATH_TRACE_ATROUS_LUM_SHARPNESS = 2.2;
export const PATH_TRACE_ATROUS_LUM_CUTOFF = 0.9;
export const PATH_TRACE_ATROUS_LUM_FLOOR = 0.015;
/**
 * Shadow/groove tolerance: in dark, heavily occluded V-grooves the indirect-light relative
 * variance is far higher than on a lit bead face, so the same relative luminance stop would
 * reject nearly every neighbour and leave dark grain behind. Below the knee the luminance stop
 * widens to the shadow settings; above it the strict highlight-preserving stop above applies.
 * Normal / depth / albedo / mask gates are unaffected, so the groove's geometry stays crisp.
 */
export const PATH_TRACE_ATROUS_SHADOW_LUM_SHARPNESS = 1.0;
export const PATH_TRACE_ATROUS_SHADOW_LUM_CUTOFF = 2.0;
export const PATH_TRACE_ATROUS_SHADOW_KNEE_START = 0.1;
export const PATH_TRACE_ATROUS_SHADOW_KNEE_END = 0.45;
export const PATH_TRACE_ATROUS_MASK_TOLERANCE = 0.25;
/** Relative RGB difference over which the extra albedo-consistency gate closes (specular guard). */
export const PATH_TRACE_ATROUS_ALBEDO_EDGE_START = 0.08;
export const PATH_TRACE_ATROUS_ALBEDO_EDGE_END = 0.24;

/** Above 2K (i.e. 4K / 5K) add the 5th à-trous round at step 16. */
export function getPathTraceAtrousPassCount(width: number, height: number): number {
  return Math.max(width, height) > 2048 ? 5 : 4;
}

const FULLSCREEN_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;

const LUMA = 'vec3( 0.2126, 0.7152, 0.0722 )';

function glslFloat(value: number): string {
  const s = String(value);
  return s.includes('.') || s.includes('e') || s.includes('E') ? s : `${s}.0`;
}

/** Soft-knee luminance compression; below the knee the value is bit-exact. */
const SOFT_CLAMP_GLSL = /* glsl */ `
float grSanitize( float v ) {
  return ( v > 0.0 ) ? min( v, 65504.0 ) : 0.0;
}
vec3 grSanitize3( vec3 v ) {
  return vec3( grSanitize( v.r ), grSanitize( v.g ), grSanitize( v.b ) );
}
vec3 grSoftClampRadiance( vec3 radiance ) {
  radiance = grSanitize3( radiance );
  float lum = dot( radiance, ${LUMA} );
  if ( lum > ${glslFloat(PATH_TRACE_RADIANCE_SOFT_KNEE)} ) {
    float knee = ${glslFloat(PATH_TRACE_RADIANCE_SOFT_KNEE)};
    float span = ${glslFloat(PATH_TRACE_RADIANCE_SOFT_MAX - PATH_TRACE_RADIANCE_SOFT_KNEE)};
    float mapped = knee + span * ( 1.0 - exp( -( lum - knee ) / span ) );
    radiance *= mapped / max( lum, 1e-6 );
  }
  return radiance;
}
`;

const DEMODULATE_FRAGMENT = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tHdr;
uniform sampler2D tAlbedo;
${SOFT_CLAMP_GLSL}
void main() {
  vec4 hdr = texture2D( tHdr, vUv );
  vec4 alb = texelFetch( tAlbedo, ivec2( gl_FragCoord.xy ), 0 );
  float coverage = clamp( hdr.a, 0.0, 1.0 );
  vec3 radiance = grSoftClampRadiance( hdr.rgb );
  if ( alb.a < ${glslFloat(PATH_TRACE_ATROUS_MASK_TOLERANCE)} ) {
    // Pure background (or partial-coverage silhouette whose G-buffer centre is background):
    // pass the linear value through untouched. It never participates in demodulation.
    gl_FragColor = vec4( radiance, coverage );
    return;
  }
  // Albedo demodulation in linear HDR: pure irradiance. Floor 0.04 prevents dark-filament blowup.
  vec3 irradiance = radiance / max( alb.rgb, vec3( ${glslFloat(PATH_TRACE_ALBEDO_FLOOR)} ) );
  gl_FragColor = vec4( irradiance, coverage );
}
`;

const ATROUS_FRAGMENT = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tInput;
uniform sampler2D tAlbedo;
uniform sampler2D tGuide;
uniform ivec2 uResolution;
uniform int uStep;
float grLuminance( vec3 c ) { return dot( c, ${LUMA} ); }

void main() {
  ivec2 centerPx = ivec2( gl_FragCoord.xy );
  ivec2 maxPx = uResolution - ivec2( 1 );
  vec4 center = texelFetch( tInput, centerPx, 0 );
  vec4 centerAlb = texelFetch( tAlbedo, centerPx, 0 );
  vec4 centerGuide = texelFetch( tGuide, centerPx, 0 );
  // Background is not filtered and never mixed with foreground.
  if ( centerAlb.a < ${glslFloat(PATH_TRACE_ATROUS_MASK_TOLERANCE)} ) {
    gl_FragColor = center;
    return;
  }
  vec3 centerNormal = normalize( centerGuide.rgb );
  if ( dot( centerGuide.rgb, centerGuide.rgb ) < 1e-8 ) {
    // No valid smooth-normal guide at this texel (degenerate G-buffer): do not risk NaN weights.
    gl_FragColor = center;
    return;
  }
  float centerDepth = max( centerGuide.a, 1e-4 );
  float centerLum = grLuminance( center.rgb );

  // 5x5 separable B3-spline kernel ( [1,4,6,4,1]/16 outer product ).
  const float k1[5] = float[5]( 1.0 / 16.0, 4.0 / 16.0, 6.0 / 16.0, 4.0 / 16.0, 1.0 / 16.0 );

  vec3 sumRGB = vec3( 0.0 );
  float sumW = 0.0;
  for ( int j = -2; j <= 2; j++ ) {
    for ( int i = -2; i <= 2; i++ ) {
      ivec2 sp = centerPx + ivec2( i, j ) * uStep;
      if ( sp.x < 0 || sp.y < 0 || sp.x > maxPx.x || sp.y > maxPx.y ) continue;

      vec4 sAlb = texelFetch( tAlbedo, sp, 0 );
      // 1) region-mask equality: model / ground / background never bleed into each other.
      if ( abs( sAlb.a - centerAlb.a ) > ${glslFloat(PATH_TRACE_ATROUS_MASK_TOLERANCE)} ) continue;
      // Extra colour-consistency gate (on top of the four required terms): real PLA also has a
      // wavelength-independent specular lobe, which is not scaled by the diffuse albedo. Without
      // this gate, demodulated irradiance from different filament colours would mix across a
      // 0.08mm colour stripe and desaturate it. Different-color texels never blend; the untouched
      // per-pixel albedo is re-applied after filtering, so stripe edges stay 1:1 sharp.
      float albedoDelta = max(
        max( abs( centerAlb.r - sAlb.r ), abs( centerAlb.g - sAlb.g ) ),
        abs( centerAlb.b - sAlb.b )
      ) / max(
        max( max( centerAlb.r, centerAlb.g ), max( centerAlb.b, sAlb.r ) ),
        max( max( sAlb.g, sAlb.b ), 1e-4 )
      );
      float wa = 1.0 - smoothstep( ${glslFloat(PATH_TRACE_ATROUS_ALBEDO_EDGE_START)}, ${glslFloat(PATH_TRACE_ATROUS_ALBEDO_EDGE_END)}, albedoDelta );
      if ( wa < 1e-4 ) continue;

      vec4 guide = texelFetch( tGuide, sp, 0 );
      if ( dot( guide.rgb, guide.rgb ) < 1e-8 ) continue;
      // 2) normal stopping: the same smooth world-space vertex normals the path tracer shades
      // with. Gentle curvature passes close up, steep curvature / seams cut off at large steps.
      float nd = clamp( dot( centerNormal, normalize( guide.rgb ) ), 0.0, 1.0 );
      float wn = pow( nd, ${glslFloat(PATH_TRACE_ATROUS_NORMAL_POWER)} );
      if ( wn < 1e-4 ) continue;

      // 3) linear-depth stopping: relative depth jumps (bangs, chin, cloth folds) cut off.
      float sampleDepth = max( guide.a, 1e-4 );
      float dz = abs( sampleDepth - centerDepth ) / max( centerDepth, sampleDepth );
      float wz = exp( -dz / ${glslFloat(PATH_TRACE_ATROUS_DEPTH_SIGMA)} );
      if ( wz < 1e-4 ) continue;

      vec4 sampleValue = texelFetch( tInput, sp, 0 );
      float sampleLum = grLuminance( sampleValue.rgb );
      // 4) relaxed luminance/chroma stopping: cleans dark Monte-Carlo grain, keeps shadow shape.
      float lumPeak = max( centerLum, sampleLum );
      float dl = abs( centerLum - sampleLum ) / max( lumPeak, ${glslFloat(PATH_TRACE_ATROUS_LUM_FLOOR)} );
      // Dark V-grooves: high relative indirect-light variance -> wider tolerance (clean grain).
      // Lit bead faces / highlight ridge: strict tolerance (preserve the smooth shading roll-off).
      float shadowMix = 1.0 - smoothstep( ${glslFloat(PATH_TRACE_ATROUS_SHADOW_KNEE_START)}, ${glslFloat(PATH_TRACE_ATROUS_SHADOW_KNEE_END)}, lumPeak );
      float lumSharpness = mix( ${glslFloat(PATH_TRACE_ATROUS_LUM_SHARPNESS)}, ${glslFloat(PATH_TRACE_ATROUS_SHADOW_LUM_SHARPNESS)}, shadowMix );
      float lumCutoff = mix( ${glslFloat(PATH_TRACE_ATROUS_LUM_CUTOFF)}, ${glslFloat(PATH_TRACE_ATROUS_SHADOW_LUM_CUTOFF)}, shadowMix );
      float wl = exp( -dl * lumSharpness );
      wl *= 1.0 - smoothstep( lumCutoff * 0.6, lumCutoff, dl );

      float w = k1[ i + 2 ] * k1[ j + 2 ] * wn * wz * max( wl, 0.0 ) * wa;
      sumRGB += sampleValue.rgb * w;
      sumW += w;
    }
  }
  vec3 result = sumW > 1e-8 ? sumRGB / sumW : center.rgb;
  gl_FragColor = vec4( result, center.a );
}
`;

const COMPOSITE_FRAGMENT = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tIrradiance;
uniform sampler2D tAlbedo;
${SOFT_CLAMP_GLSL}
void main() {
  vec4 denoised = texture2D( tIrradiance, vUv );
  vec4 alb = texelFetch( tAlbedo, ivec2( gl_FragCoord.xy ), 0 );
  float coverage = clamp( denoised.a, 0.0, 1.0 );
  vec3 linearColor = grSanitize3( denoised.rgb );
  if ( alb.a >= ${glslFloat(PATH_TRACE_ATROUS_MASK_TOLERANCE)} ) {
    // Re-modulation with the untouched, pixel-exact albedo keeps every color stripe edge sharp.
    linearColor *= max( alb.rgb, vec3( 0.0 ) );
  }
  // Background pixels keep their original linear value; foreground pixels carry coverage alpha
  // for premultiplied-alpha presentation of the cutout silhouette.
  gl_FragColor = vec4( linearColor, coverage );
  gl_FragColor.rgb = grSanitize3( gl_FragColor.rgb );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb *= coverage;
}
`;

const PRESENT_RAW_FRAGMENT = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tHdr;
${SOFT_CLAMP_GLSL}
void main() {
  vec4 hdr = texture2D( tHdr, vUv );
  float coverage = clamp( hdr.a, 0.0, 1.0 );
  // NOTE: tonemapping_fragment / colorspace_fragment operate on gl_FragColor, so the linear
  // colour must be written there before including them.
  gl_FragColor = vec4( grSanitize3( hdr.rgb ), coverage );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb *= coverage;
}
`;

const COPY_HDR_FRAGMENT = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tSource;
float grSanitize( float v ) { return ( v > 0.0 ) ? min( v, 65504.0 ) : 0.0; }
void main() {
  vec4 c = texture2D( tSource, vUv );
  gl_FragColor = vec4(
    grSanitize( c.r ), grSanitize( c.g ), grSanitize( c.b ),
    clamp( ( c.a > 0.0 ) ? c.a : 0.0, 0.0, 1.0 )
  );
}
`;

function createHalfFloatTarget(name: string, depthBuffer: boolean): THREE.WebGLRenderTarget {
  const target = new THREE.WebGLRenderTarget(1, 1, {
    format: THREE.RGBAFormat,
    type: THREE.HalfFloatType,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    depthBuffer,
    stencilBuffer: false,
    generateMipmaps: false,
  });
  target.texture.name = name;
  target.texture.colorSpace = THREE.NoColorSpace;
  return target;
}

export class PathTraceDenoisePipeline {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly width: number;
  private readonly height: number;
  private readonly quad: FullScreenQuad;
  private readonly materials: THREE.ShaderMaterial[] = [];

  private albedoTarget: THREE.WebGLRenderTarget | null = null;
  private guideTarget: THREE.WebGLRenderTarget | null = null;
  private pingA: THREE.WebGLRenderTarget | null = null;
  private pingB: THREE.WebGLRenderTarget | null = null;
  private current: THREE.WebGLRenderTarget | null = null;
  private demodMaterial: THREE.ShaderMaterial | null = null;
  private atrousMaterial: THREE.ShaderMaterial | null = null;
  private compositeMaterial: THREE.ShaderMaterial | null = null;
  private presentRawMaterial: THREE.ShaderMaterial | null = null;
  private gbufferScene: THREE.Scene | null = null;
  private disposed = false;

  public readonly passCount: number;

  constructor(renderer: THREE.WebGLRenderer, width: number, height: number) {
    this.renderer = renderer;
    this.width = Math.max(1, Math.floor(width));
    this.height = Math.max(1, Math.floor(height));
    this.passCount = getPathTraceAtrousPassCount(this.width, this.height);
    this.quad = new FullScreenQuad(new THREE.MeshBasicMaterial());
  }

  /** Creates and renders the aligned albedo + normal/linear-depth G-buffers (no MSAA / jitter). */
  public renderGBuffers(geometry: THREE.BufferGeometry, camera: THREE.Camera): void {
    this.assertAlive();
    if (this.albedoTarget || this.guideTarget) {
      throw new Error('PathTraceDenoisePipeline G-buffers already rendered.');
    }
    const albedoTarget = createHalfFloatTarget('GRenderPathTraceAlbedo', true);
    const guideTarget = createHalfFloatTarget('GRenderPathTraceGuide', true);
    albedoTarget.setSize(this.width, this.height);
    guideTarget.setSize(this.width, this.height);
    this.albedoTarget = albedoTarget;
    this.guideTarget = guideTarget;

    const albedoMaterial = this.registerMaterial(
      new THREE.ShaderMaterial({
        name: 'GRenderPathTraceAlbedoMaterial',
        uniforms: {},
        vertexShader: /* glsl */ `
          varying vec4 vAlbedoColor;
          void main() {
            // vertexColors = true injects "attribute vec4 color" (USE_COLOR_ALPHA) for the
            // baked path-tracing geometry; its RGB is the exact linear albedo the PT shades.
            vAlbedoColor = color;
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec4 vAlbedoColor;
          void main() {
            gl_FragColor = vec4( clamp( vAlbedoColor.rgb, 0.0, 1.0 ), 1.0 );
          }
        `,
        vertexColors: true,
        toneMapped: false,
        depthTest: true,
        depthWrite: true,
        // The path tracer shades both sides of a hit. Match it for back-facing hits (e.g. a
        // camera zoomed inside a hollow print) so the denoise mask never drops those pixels.
        side: THREE.DoubleSide,
        blending: THREE.NoBlending,
      })
    );
    const guideMaterial = this.registerMaterial(
      new THREE.ShaderMaterial({
        name: 'GRenderPathTraceGuideMaterial',
        uniforms: {},
        vertexShader: /* glsl */ `
          varying vec3 vWorldNormal;
          varying float vLinearDepth;
          void main() {
            vec4 viewPosition = viewMatrix * modelMatrix * vec4( position, 1.0 );
            // The baked geometry is already in world space (identity model matrix), so this is
            // the same smoothly interpolated vertex normal the path tracer samples per hit.
            // flatShading stays false: do NOT replace this with a face normal or derivatives.
            // Inverse-transpose keeps the guide correct even if the mesh transform ever changes
            // (it is identity today because the geometry is baked in world space).
            vWorldNormal = normalize( transpose( inverse( mat3( modelMatrix ) ) ) * normal );
            vLinearDepth = max( -viewPosition.z, 0.0 );
            gl_Position = projectionMatrix * viewPosition;
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vWorldNormal;
          varying float vLinearDepth;
          void main() {
            vec3 n = normalize( vWorldNormal );
            // Match the path tracer's DoubleSide hit orientation: on back-facing hits it shades
            // with the interpolated normal flipped toward the ray origin.
            if ( !gl_FrontFacing ) n = -n;
            gl_FragColor = vec4( n, vLinearDepth );
          }
        `,
        // ShaderMaterial has no flatShading switch: smoothness is explicit above, because the
        // fragment shader consumes the interpolated vWorldNormal varying (never face normals or
        // screen-space derivatives).
        toneMapped: false,
        depthTest: true,
        depthWrite: true,
        side: THREE.DoubleSide,
        blending: THREE.NoBlending,
      })
    );
    const scene = new THREE.Scene();
    scene.name = 'GRenderPathTraceGBufferScene';
    const mesh = new THREE.Mesh(geometry, albedoMaterial);
    mesh.name = 'GRenderPathTraceGBufferMesh';
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    scene.add(mesh);
    scene.updateMatrixWorld(true);
    this.gbufferScene = scene;

    this.renderGBufferPass(scene, camera, albedoTarget);
    mesh.material = guideMaterial;
    this.renderGBufferPass(scene, camera, guideTarget);
  }

  /**
   * Demodulates the copied linear HDR into the first ping-pong target. Call allocatePingB()
   * after releasing the HDR copy to keep the high-resolution peak allocation staged.
   */
  public beginDemodulation(hdrTexture: THREE.Texture): void {
    this.assertAlive();
    if (!this.albedoTarget) throw new Error('G-buffers must be rendered before demodulation.');
    if (this.pingA || this.pingB) throw new Error('Demodulation already started.');
    const pingA = createHalfFloatTarget('GRenderPathTraceIrradianceA', false);
    pingA.setSize(this.width, this.height);
    this.pingA = pingA;
    this.current = pingA;

    this.demodMaterial = this.registerMaterial(
      new THREE.ShaderMaterial({
        name: 'GRenderPathTraceDemodulateMaterial',
        uniforms: {
          tHdr: { value: hdrTexture },
          tAlbedo: { value: this.albedoTarget.texture },
        },
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: DEMODULATE_FRAGMENT,
        toneMapped: false,
        depthTest: false,
        depthWrite: false,
        blending: THREE.NoBlending,
      })
    );
    this.drawToTarget(this.demodMaterial, pingA);
  }

  public allocatePingB(): void {
    this.assertAlive();
    if (!this.pingA || this.pingB) return;
    const pingB = createHalfFloatTarget('GRenderPathTraceIrradianceB', false);
    pingB.setSize(this.width, this.height);
    this.pingB = pingB;

    this.atrousMaterial = this.registerMaterial(
      new THREE.ShaderMaterial({
        name: 'GRenderPathTraceAtrousMaterial',
        uniforms: {
          tInput: { value: null },
          tAlbedo: { value: this.albedoTarget!.texture },
          tGuide: { value: this.guideTarget!.texture },
          uResolution: { value: new THREE.Vector2(this.width, this.height) },
          uStep: { value: 1 },
        },
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: ATROUS_FRAGMENT,
        toneMapped: false,
        depthTest: false,
        depthWrite: false,
        blending: THREE.NoBlending,
      })
    );
  }

  /** Runs one ping-pong à-trous round (index 0 -> step 1, 1 -> step 2, ...). */
  public runAtrousPass(passIndex: number): void {
    this.assertAlive();
    if (!this.pingA || !this.pingB || !this.atrousMaterial || !this.current) {
      throw new Error('À-trous pipeline is not initialised.');
    }
    if (passIndex < 0 || passIndex >= PATH_TRACE_ATROUS_STEPS.length) {
      throw new Error(`Invalid à-trous pass index ${passIndex}.`);
    }
    const writeTarget = this.current === this.pingA ? this.pingB : this.pingA;
    this.atrousMaterial.uniforms.tInput.value = this.current.texture;
    this.atrousMaterial.uniforms.uStep.value = PATH_TRACE_ATROUS_STEPS[passIndex];
    this.drawToTarget(this.atrousMaterial, writeTarget);
    this.current = writeTarget;
  }

  /** Final remodulation + AgX tone mapping + sRGB encode, rendered straight to the canvas. */
  public presentComposite(): void {
    this.assertAlive();
    if (!this.current || !this.albedoTarget) throw new Error('No denoised result available.');
    this.compositeMaterial = this.registerMaterial(
      new THREE.ShaderMaterial({
        name: 'GRenderPathTraceCompositeMaterial',
        uniforms: {
          tIrradiance: { value: this.current.texture },
          tAlbedo: { value: this.albedoTarget.texture },
        },
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: COMPOSITE_FRAGMENT,
        toneMapped: true,
        depthTest: false,
        depthWrite: false,
        blending: THREE.NoBlending,
      })
    );
    this.drawToCanvas(this.compositeMaterial);
  }

  /** Denoise-disabled comparison path: present the copied linear HDR with the same AgX stack. */
  public presentRaw(hdrTexture: THREE.Texture): void {
    this.assertAlive();
    this.presentRawMaterial = this.registerMaterial(
      new THREE.ShaderMaterial({
        name: 'GRenderPathTracePresentRawMaterial',
        uniforms: { tHdr: { value: hdrTexture } },
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: PRESENT_RAW_FRAGMENT,
        toneMapped: true,
        depthTest: false,
        depthWrite: false,
        blending: THREE.NoBlending,
      })
    );
    this.drawToCanvas(this.presentRawMaterial);
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.disposeTarget(this.pingA);
    this.disposeTarget(this.pingB);
    this.disposeTarget(this.albedoTarget);
    this.disposeTarget(this.guideTarget);
    this.pingA = null;
    this.pingB = null;
    this.current = null;
    this.albedoTarget = null;
    this.guideTarget = null;
    for (const material of this.materials) {
      try {
        material.dispose();
      } catch (err) {
        console.warn('[PathTrace] denoise material disposal failed:', err);
      }
    }
    this.materials.length = 0;
    if (this.gbufferScene) {
      this.gbufferScene.clear();
      this.gbufferScene = null;
    }
    // Do NOT dispose the FullScreenQuad: three shares its plane geometry module-wide and
    // other passes (including the path tracer's presentation quad) use the same geometry.
  }

  private registerMaterial<T extends THREE.ShaderMaterial>(material: T): T {
    this.materials.push(material);
    return material;
  }

  private renderGBufferPass(
    scene: THREE.Scene,
    camera: THREE.Camera,
    target: THREE.WebGLRenderTarget
  ): void {
    const renderer = this.renderer;
    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    const prevScissorTest = renderer.getScissorTest();
    const prevClearColor = new THREE.Color();
    renderer.getClearColor(prevClearColor);
    const prevClearAlpha = renderer.getClearAlpha();
    try {
      renderer.setScissorTest(false);
      renderer.setRenderTarget(target);
      renderer.setClearColor(0x000000, 0);
      renderer.autoClear = true;
      renderer.render(scene, camera);
    } finally {
      renderer.autoClear = prevAutoClear;
      renderer.setClearColor(prevClearColor, prevClearAlpha);
      renderer.setScissorTest(prevScissorTest);
      renderer.setRenderTarget(prevTarget);
    }
  }

  private drawToTarget(material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget): void {
    this.quad.material = material;
    this.drawFullscreen(material, target);
  }

  private drawToCanvas(material: THREE.ShaderMaterial): void {
    this.quad.material = material;
    this.drawFullscreen(material, null);
  }

  private drawFullscreen(
    material: THREE.ShaderMaterial,
    target: THREE.WebGLRenderTarget | null
  ): void {
    const renderer = this.renderer;
    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    const prevScissorTest = renderer.getScissorTest();
    const prevClearColor = new THREE.Color();
    renderer.getClearColor(prevClearColor);
    const prevClearAlpha = renderer.getClearAlpha();
    try {
      renderer.setScissorTest(false);
      renderer.setRenderTarget(target);
      renderer.setClearColor(0x000000, 0);
      renderer.autoClear = true;
      this.quad.material = material;
      this.quad.render(renderer);
    } finally {
      renderer.autoClear = prevAutoClear;
      renderer.setClearColor(prevClearColor, prevClearAlpha);
      renderer.setScissorTest(prevScissorTest);
      renderer.setRenderTarget(prevTarget);
    }
  }

  private disposeTarget(target: THREE.WebGLRenderTarget | null): void {
    if (!target) return;
    try {
      target.dispose();
    } catch (err) {
      console.warn('[PathTrace] denoise render-target disposal failed:', err);
    }
  }

  private assertAlive(): void {
    if (this.disposed) throw new Error('PathTraceDenoisePipeline has been disposed.');
  }
}

/** Copies the path tracer's linear float accumulation target into a single HalfFloat RGBA copy. */
export function copyLinearHdrToHalfFloat(
  renderer: THREE.WebGLRenderer,
  source: THREE.Texture,
  width: number,
  height: number
): THREE.WebGLRenderTarget {
  const target = createHalfFloatTarget('GRenderPathTraceLinearHdrCopy', false);
  target.setSize(width, height);
  const material = new THREE.ShaderMaterial({
    name: 'GRenderPathTraceCopyHdrMaterial',
    uniforms: { tSource: { value: source } },
    vertexShader: FULLSCREEN_VERTEX,
    fragmentShader: COPY_HDR_FRAGMENT,
    toneMapped: false,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });
  const quad = new FullScreenQuad(material);
  const prevTarget = renderer.getRenderTarget();
  const prevAutoClear = renderer.autoClear;
  const prevScissorTest = renderer.getScissorTest();
  const prevClearColor = new THREE.Color();
  renderer.getClearColor(prevClearColor);
  const prevClearAlpha = renderer.getClearAlpha();
  try {
    renderer.setScissorTest(false);
    renderer.setRenderTarget(target);
    renderer.setClearColor(0x000000, 0);
    renderer.autoClear = true;
    quad.render(renderer);
  } finally {
    renderer.autoClear = prevAutoClear;
    renderer.setClearColor(prevClearColor, prevClearAlpha);
    renderer.setScissorTest(prevScissorTest);
    renderer.setRenderTarget(prevTarget);
    // FullScreenQuad geometry is shared module-wide; only our material is ours to dispose.
    material.dispose();
  }
  return target;
}
