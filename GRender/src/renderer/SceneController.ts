import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  applyMaterialPreset,
  applyTdColorBlending,
  buildAssembledModel,
  buildInstancedModel,
  createBeadBaseGeometry,
  type AssembledPartInput,
  type FdmShaderUniforms,
  type TdBlendingCache,
} from './GeometryBuilder';
import {
  PathTracingSession,
  predictPathTraceCost,
  type PathTraceCostEstimate,
  type PathTraceEnvironment,
  type PathTraceFinishInfo,
  type PathTraceProgress,
} from './PathTracingSession';
import { createPathTraceEnvironmentTexture } from './pathTraceEnvironment';
import type {
  HdriPresetId,
  ParsedGcodeData,
  RenderResult,
  RenderSettings,
  ViewingDistancePreset,
  ViewingTelemetry,
  ViewportStats,
} from '../types';

const HDRI_URLS: Record<HdriPresetId, string> = {
  studio: './hdri/studio.hdr',
  daylight: './hdri/daylight.hdr',
  warm: './hdri/warm.hdr',
};

const DISTANCE_MM_MAP: Record<Exclude<ViewingDistancePreset, 'free'>, number> = {
  '30cm': 300,
  '50cm': 500,
  '1m': 1000,
};

interface TightViewFrame {
  fullWidth: number;
  fullHeight: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
}

// Tight model-only renders: 1920 px on the long side. Raster keeps 2× supersampling up to the
// internal 3840 limit; path tracing accumulates anti-aliased samples directly at output size.
const TIGHT_RENDER_LONG_SIDE = 1920;
const TIGHT_RENDER_PADDING_RATIO = 0.012;

function createTabletopTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, 20, size * 0.5, size * 0.5, size * 0.5);
  grad.addColorStop(0.0, '#3d434f');
  grad.addColorStop(0.55, '#2a2f38');
  grad.addColorStop(1.0, '#191d24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = ((i * 2654435761) & 255) / 255 - 0.5;
    const delta = Math.round(n * 4);
    d[i] = Math.max(0, Math.min(255, d[i] + delta));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + delta));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + delta));
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class SceneController {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private pmrem: THREE.PMREMGenerator;
  private hdrLoader = new HDRLoader();

  private baseBeadGeo: THREE.BufferGeometry;
  private modelGroup: THREE.Group | null = null;
  private modelMaterials: THREE.MeshPhysicalMaterial[] = [];
  private clonedGeometries: THREE.BufferGeometry[] = [];
  private tdCaches: TdBlendingCache[] = [];

  private fdmUniforms: FdmShaderUniforms;

  private tabletopMesh: THREE.Mesh;
  private tabletopMat: THREE.MeshStandardMaterial;
  private gridHelper: THREE.GridHelper;

  private interactiveHemi: THREE.HemisphereLight;
  private interactiveDir: THREE.DirectionalLight;

  private keyLight: THREE.DirectionalLight;
  private fillLight: THREE.DirectionalLight;

  private roomEnvTex: THREE.Texture | null = null;
  private hdriCache = new Map<HdriPresetId, THREE.Texture>();
  private hdriEquirectCache = new Map<HdriPresetId, THREE.Texture>();
  private hdriPathTraceCache = new Map<HdriPresetId, THREE.DataTexture>();
  private hdriFallbackFlags = new Map<HdriPresetId, boolean>();
  private pathTraceSession: PathTracingSession | null = null;
  private previewSuppressed = false;
  private pendingPathTraceFrame: TightViewFrame | null = null;

  private currentData: ParsedGcodeData | null = null;
  private currentAssemblyParts: AssembledPartInput[] | null = null;
  private settings: RenderSettings;
  private modelBounds = { sizeX: 40, sizeY: 40, sizeZ: 40, radius: 35 };
  private buildStats = { visibleSegments: 0, triangleCount: 0, buildTimeMs: 0 };
  private lastFrameMs = 0;

  private rafId = 0;
  private active = true;
  private disposed = false;
  private needsRender = true;
  private isInRenderFrame = false;
  private basePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  private dprRestoreTimer: number | null = null;
  private isInteractiveDpr = false;
  private prevCamPos = new THREE.Vector3();
  private prevCamQuat = new THREE.Quaternion();
  private resizeObserver: ResizeObserver;
  private onStatsUpdate?: (stats: ViewportStats) => void;
  private onCameraChange?: (quat: THREE.Quaternion) => void;
  private hdriLoadToken = 0;
  private camAnim: {
    startTime: number;
    durationMs: number;
    startDir: THREE.Vector3;
    rotAxis: THREE.Vector3;
    rotAngle: number;
    dist: number;
  } | null = null;
  private cancelCameraAnimation = () => {
    this.camAnim = null;
  };
  private onControlsStart = () => {
    this.cancelCameraAnimation();
    this.enterInteractiveDpr();
  };
  private onControlsEnd = () => {
    this.scheduleRestoreDpr();
  };
  private onControlsChange = () => {
    if (!this.isInRenderFrame) {
      this.requestRender();
    }
  };
  private onCanvasWheel = () => {
    this.enterInteractiveDpr();
    this.scheduleRestoreDpr();
  };

  constructor(
    container: HTMLElement,
    initialSettings: RenderSettings,
    onStatsUpdate?: (stats: ViewportStats) => void
  ) {
    this.container = container;
    this.settings = { ...initialSettings };
    this.onStatsUpdate = onStatsUpdate;

    this.fdmUniforms = {
      uFlowGlossStrength: { value: initialSettings.flowGlossStrength },
      uGrooveAoStrength: { value: initialSettings.grooveAoStrength },
      uCavityBounceStrength: { value: initialSettings.cavityBounceStrength },
      uTdCouplingScale: { value: initialSettings.tdCouplingScale },
      uEnableZSeam: { value: initialSettings.enableZSeam ? 1.0 : 0.0 },
      uFocalLenPx: { value: 900.0 },
    };

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    this.renderer.setPixelRatio(this.basePixelRatio);
    this.renderer.setSize(container.clientWidth || 1280, container.clientHeight || 720, false);
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = initialSettings.exposure;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    // Three.js r186+ removed PCFSoftShadowMap; use PCFShadowMap
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    // Cache shadow map until model, light, or lighting mode actually changes
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;

    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#101319');

    const aspect = (container.clientWidth || 1280) / Math.max(1, container.clientHeight || 720);
    this.camera = new THREE.PerspectiveCamera(38, aspect, 0.5, 4000);
    this.camera.position.set(78, 64, 88);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 8;
    this.controls.maxDistance = 2000;
    this.controls.minPolarAngle = 0.015;
    this.controls.maxPolarAngle = Math.PI - 0.015;
    this.controls.target.set(0, 20, 0);
    this.controls.addEventListener('start', this.onControlsStart);
    this.controls.addEventListener('end', this.onControlsEnd);
    this.controls.addEventListener('change', this.onControlsChange);
    this.renderer.domElement.addEventListener('wheel', this.onCanvasWheel, { passive: true });
    this.controls.update();

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();

    this.baseBeadGeo = createBeadBaseGeometry();

    const tableGeo = new THREE.CircleGeometry(650, 72);
    tableGeo.rotateX(-Math.PI / 2);
    const tableTex = createTabletopTexture();
    this.tabletopMat = new THREE.MeshStandardMaterial({
      map: tableTex,
      roughness: 0.9,
      metalness: 0.04,
      envMapIntensity: 0.32,
    });
    this.tabletopMesh = new THREE.Mesh(tableGeo, this.tabletopMat);
    this.tabletopMesh.position.y = -0.02;
    this.tabletopMesh.receiveShadow = true;
    this.scene.add(this.tabletopMesh);

    this.gridHelper = new THREE.GridHelper(260, 26, '#3b4454', '#232833');
    this.gridHelper.position.y = 0.0;
    this.scene.add(this.gridHelper);

    this.interactiveHemi = new THREE.HemisphereLight('#ececec', '#262626', 0.16);
    this.interactiveDir = new THREE.DirectionalLight('#ffffff', 1.2);
    this.interactiveDir.position.set(85, 130, 75);
    this.scene.add(this.interactiveHemi, this.interactiveDir);

    this.keyLight = new THREE.DirectionalLight('#ffffff', 1.85);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.radius = 2.0;
    this.keyLight.shadow.bias = -0.0003;
    this.keyLight.shadow.normalBias = 0.025;
    this.scene.add(this.keyLight, this.keyLight.target);

    this.fillLight = new THREE.DirectionalLight('#ffffff', 0.12);
    this.fillLight.position.set(-70, 50, -60);
    this.scene.add(this.fillLight);

    const roomEnv = new RoomEnvironment();
    this.roomEnvTex = this.pmrem.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();

    this.applyLightingMode();
    this.updateKeyLightTransform();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    this.invalidateShadowMap();
  }

  private clearDprRestoreTimer() {
    if (this.dprRestoreTimer !== null) {
      window.clearTimeout(this.dprRestoreTimer);
      this.dprRestoreTimer = null;
    }
  }

  private setRendererDpr(dpr: number) {
    const w = this.container.clientWidth || 1280;
    const h = this.container.clientHeight || 720;
    if (Math.abs(this.renderer.getPixelRatio() - dpr) > 0.01) {
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(w, h, false);
    }
  }

  private enterInteractiveDpr() {
    if (this.disposed) return;
    this.clearDprRestoreTimer();
    const targetDpr =
      this.lastFrameMs > 32
        ? Math.min(0.75, this.basePixelRatio)
        : Math.min(1.0, this.basePixelRatio);
    this.isInteractiveDpr = targetDpr < this.basePixelRatio - 0.01;
    this.setRendererDpr(targetDpr);
    this.requestRender();
  }

  private scheduleRestoreDpr() {
    if (this.disposed) return;
    this.clearDprRestoreTimer();
    this.dprRestoreTimer = window.setTimeout(() => {
      this.dprRestoreTimer = null;
      if (this.disposed) return;
      this.isInteractiveDpr = false;
      this.setRendererDpr(this.basePixelRatio);
      this.requestRender();
    }, 120);
  }

  private requestRender() {
    if (this.disposed) return;
    this.needsRender = true;
    if (this.active && !this.previewSuppressed && this.rafId === 0) {
      this.rafId = requestAnimationFrame(this.renderFrame);
    }
  }

  private invalidateShadowMap() {
    this.renderer.shadowMap.needsUpdate = true;
    this.requestRender();
  }

  private handleResize() {
    if (this.previewSuppressed) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w <= 0 || h <= 0) return;
    this.basePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    if (!this.isInteractiveDpr) {
      this.renderer.setPixelRatio(this.basePixelRatio);
    }
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    if (this.settings.viewingDistance !== 'free') {
      this.applyViewingDistance(false);
    } else {
      this.camera.updateProjectionMatrix();
    }
    this.requestRender();
  }

  private updateFocalLengthUniform(effectiveHeightPx: number) {
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    this.fdmUniforms.uFocalLenPx.value = Math.max(1, effectiveHeightPx) / (2.0 * Math.tan(fovRad * 0.5));
  }

  public setCameraChangeListener(cb: ((quat: THREE.Quaternion) => void) | null) {
    this.onCameraChange = cb ?? undefined;
    if (this.onCameraChange && !this.disposed) {
      this.onCameraChange(this.camera.quaternion);
    }
  }

  public animateCameraToDirection(dir: THREE.Vector3, durationMs = 250) {
    if (this.disposed) return;
    const target = this.controls.target;
    const offset = this.camera.position.clone().sub(target);
    const dist = Math.max(8, offset.length());
    const startDir = offset.lengthSq() > 1e-8 ? offset.normalize() : new THREE.Vector3(0, 0, 1);

    const endDir = dir.clone();
    if (endDir.lengthSq() < 1e-8) {
      endDir.set(0, 0, 1);
    } else {
      endDir.normalize();
    }
    // Slight nudge away from exact Y poles to prevent OrbitControls gimbal singularity
    if (Math.abs(endDir.y) > 0.999) {
      endDir.z += 0.002;
      endDir.normalize();
    }

    const dot = THREE.MathUtils.clamp(startDir.dot(endDir), -1, 1);
    if (dot > 0.9999) {
      this.camAnim = null;
      this.camera.position.copy(target).addScaledVector(endDir, dist);
      this.camera.lookAt(target);
      this.controls.update();
      this.onCameraChange?.(this.camera.quaternion);
      this.requestRender();
      return;
    }

    const rotAxis = new THREE.Vector3().crossVectors(startDir, endDir);
    if (rotAxis.lengthSq() < 1e-6) {
      // 180° opposite side: sweep horizontally around Y so orientation stays upright
      rotAxis.set(0, 1, 0);
    } else {
      rotAxis.normalize();
    }
    const rotAngle = Math.acos(dot);

    this.camAnim = {
      startTime: performance.now(),
      durationMs: Math.max(120, durationMs),
      startDir,
      rotAxis,
      rotAngle,
      dist,
    };
    this.requestRender();
  }

  private stepCameraAnimation(now: number): boolean {
    if (!this.camAnim) return false;
    const { startTime, durationMs, startDir, rotAxis, rotAngle, dist } = this.camAnim;
    const rawT = Math.min(1, Math.max(0, (now - startTime) / durationMs));
    const eased = 1 - Math.pow(1 - rawT, 3);
    const curDir = startDir.clone().applyAxisAngle(rotAxis, rotAngle * eased).normalize();
    this.camera.position.copy(this.controls.target).addScaledVector(curDir, dist);
    this.camera.lookAt(this.controls.target);

    if (rawT >= 1) {
      this.camAnim = null;
      this.controls.update();
      return false;
    }
    return true;
  }

  private renderFrame = () => {
    this.rafId = 0;
    if (this.disposed || !this.active || this.previewSuppressed) return;

    this.isInRenderFrame = true;
    const t0 = performance.now();
    let animating = false;
    let cameraMoved = false;

    try {
      this.prevCamPos.copy(this.camera.position);
      this.prevCamQuat.copy(this.camera.quaternion);

      animating = this.stepCameraAnimation(t0);
      if (!animating) {
        this.controls.update();
      }

      const posDeltaSq = this.camera.position.distanceToSquared(this.prevCamPos);
      const quatDot = Math.abs(this.camera.quaternion.dot(this.prevCamQuat));
      cameraMoved = posDeltaSq > 1e-12 || 1 - quatDot > 1e-12;

      if (this.needsRender || animating || cameraMoved) {
        this.needsRender = false;
        this.onCameraChange?.(this.camera.quaternion);
        this.updateFocalLengthUniform((this.container.clientHeight || 720) * this.renderer.getPixelRatio());
        this.renderer.render(this.scene, this.camera);
        this.lastFrameMs = +(performance.now() - t0).toFixed(2);
      }
    } finally {
      this.isInRenderFrame = false;
    }

    if (this.needsRender || animating || cameraMoved) {
      this.rafId = requestAnimationFrame(this.renderFrame);
    }
  };

  public setActive(active: boolean) {
    if (this.disposed) return;
    this.active = active;
    if (!active) {
      if (this.rafId !== 0) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else if (!this.previewSuppressed) {
      this.handleResize();
      this.requestRender();
    }
  }

  public clearModel() {
    this.disposeCurrentModel();
    this.currentData = null;
    this.currentAssemblyParts = null;
    this.modelBounds = { sizeX: 40, sizeY: 40, sizeZ: 40, radius: 35 };
    this.buildStats = { visibleSegments: 0, triangleCount: 0, buildTimeMs: 0 };
    this.tabletopMesh.scale.set(1, 1, 1);
    this.updateKeyLightTransform();
    this.resetCamera();
    this.invalidateShadowMap();
  }

  public setParsedData(data: ParsedGcodeData) {
    this.currentAssemblyParts = null;
    this.currentData = data;
    this.rebuildModel(true);
  }

  public setAssembledData(parts: AssembledPartInput[]) {
    this.currentData = null;
    this.currentAssemblyParts = parts;
    this.rebuildAssembledModel(true);
  }

  public updateSettings(next: Partial<RenderSettings>) {
    const prev = this.settings;
    this.settings = { ...this.settings, ...next };

    this.fdmUniforms.uFlowGlossStrength.value = this.settings.flowGlossStrength;
    this.fdmUniforms.uGrooveAoStrength.value = this.settings.grooveAoStrength;
    this.fdmUniforms.uCavityBounceStrength.value = this.settings.cavityBounceStrength;
    this.fdmUniforms.uTdCouplingScale.value = this.settings.tdCouplingScale;
    this.fdmUniforms.uEnableZSeam.value = this.settings.enableZSeam ? 1.0 : 0.0;
    this.renderer.toneMappingExposure = this.settings.exposure;

    const needRebuild =
      prev.showAllStructures !== this.settings.showAllStructures ||
      prev.enableMicroJitter !== this.settings.enableMicroJitter;
    const tdChanged =
      prev.tdMode !== this.settings.tdMode ||
      prev.filamentTds !== this.settings.filamentTds ||
      prev.tdCouplingScale !== this.settings.tdCouplingScale;
    const materialChanged =
      prev.materialPreset !== this.settings.materialPreset ||
      prev.liveRealisticPreview !== this.settings.liveRealisticPreview;
    const hdriChanged =
      prev.hdriPreset !== this.settings.hdriPreset ||
      prev.hdriRotationDeg !== this.settings.hdriRotationDeg ||
      prev.showHdriBackground !== this.settings.showHdriBackground ||
      prev.liveRealisticPreview !== this.settings.liveRealisticPreview;
    const lightChanged =
      prev.keyLightAzimuthDeg !== this.settings.keyLightAzimuthDeg ||
      prev.keyLightElevationDeg !== this.settings.keyLightElevationDeg ||
      prev.hdriPreset !== this.settings.hdriPreset;
    const viewingChanged =
      prev.viewingDistance !== this.settings.viewingDistance ||
      prev.ppi !== this.settings.ppi;

    if (needRebuild && (this.currentData || this.currentAssemblyParts)) {
      if (this.currentAssemblyParts) {
        this.rebuildAssembledModel(false);
      } else {
        this.rebuildModel(false);
      }
    } else {
      if (tdChanged) {
        for (const cache of this.tdCaches) {
          applyTdColorBlending(cache, this.settings.filamentTds, this.settings.tdCouplingScale);
        }
      }
      if (materialChanged) {
        const isInteractive = !this.settings.liveRealisticPreview;
        for (const mat of this.modelMaterials) {
          applyMaterialPreset(mat, this.settings.materialPreset, isInteractive);
        }
      }
    }

    if (hdriChanged) {
      void this.applyLightingMode();
    }
    if (lightChanged) {
      this.updateKeyLightTransform();
    }
    if (viewingChanged) {
      this.applyViewingDistance(true);
    }

    this.requestRender();
    this.emitStats();
  }

  private disposeCurrentModel() {
    if (this.modelGroup) {
      this.scene.remove(this.modelGroup);
      for (const mat of this.modelMaterials) {
        mat.dispose();
      }
      for (const geo of this.clonedGeometries) {
        geo.dispose();
      }
      this.modelGroup.traverse((obj) => {
        if (obj instanceof THREE.InstancedMesh) {
          obj.dispose();
        }
      });
    }
    this.modelGroup = null;
    this.modelMaterials = [];
    this.clonedGeometries = [];
    this.tdCaches = [];
    this.currentAssemblyParts = null;
  }

  private rebuildModel(fitCamera: boolean) {
    if (!this.currentData) return;
    this.disposeCurrentModel();

    const isInteractive = !this.settings.liveRealisticPreview;
    const built = buildInstancedModel(
      this.currentData,
      this.baseBeadGeo,
      this.settings.showAllStructures,
      this.settings.materialPreset,
      isInteractive,
      this.settings.filamentTds,
      this.settings.tdCouplingScale,
      this.settings.enableMicroJitter,
      this.fdmUniforms
    );

    this.modelGroup = built.group;
    this.modelMaterials = built.materials;
    this.clonedGeometries = built.clonedGeometries;
    this.tdCaches = [built.tdCache];
    this.scene.add(this.modelGroup);

    const radius = Math.max(
      12,
      Math.hypot(built.sizeXMm * 0.5, built.sizeYMm * 0.5, built.sizeZMm * 0.5)
    );
    this.modelBounds = {
      sizeX: built.sizeXMm,
      sizeY: built.sizeYMm,
      sizeZ: built.sizeZMm,
      radius,
    };
    this.buildStats = {
      visibleSegments: built.visibleSegments,
      triangleCount: built.triangleCount,
      buildTimeMs: built.buildTimeMs,
    };

    const tableScale = Math.max(1, radius / 45);
    this.tabletopMesh.scale.set(tableScale, 1, tableScale);
    this.updateKeyLightTransform();

    if (fitCamera) {
      this.resetCamera();
    } else if (this.settings.viewingDistance !== 'free') {
      this.applyViewingDistance(false);
    }

    this.invalidateShadowMap();
    this.emitStats();
  }

  private rebuildAssembledModel(fitCamera: boolean) {
    const parts = this.currentAssemblyParts;
    if (!parts || parts.length === 0) return;
    this.disposeCurrentModel();
    // disposeCurrentModel 会清空 currentAssemblyParts，重建后恢复引用
    this.currentAssemblyParts = parts;

    const isInteractive = !this.settings.liveRealisticPreview;
    const built = buildAssembledModel(
      parts,
      this.baseBeadGeo,
      this.settings.showAllStructures,
      this.settings.materialPreset,
      isInteractive,
      this.settings.filamentTds,
      this.settings.tdCouplingScale,
      this.settings.enableMicroJitter,
      this.fdmUniforms
    );

    this.modelGroup = built.group;
    this.modelMaterials = built.materials;
    this.clonedGeometries = built.clonedGeometries;
    this.tdCaches = built.tdCaches;
    this.scene.add(this.modelGroup);

    const radius = Math.max(
      12,
      Math.hypot(built.sizeXMm * 0.5, built.sizeYMm * 0.5, built.sizeZMm * 0.5)
    );
    this.modelBounds = {
      sizeX: built.sizeXMm,
      sizeY: built.sizeYMm,
      sizeZ: built.sizeZMm,
      radius,
    };
    this.buildStats = {
      visibleSegments: built.visibleSegments,
      triangleCount: built.triangleCount,
      buildTimeMs: built.buildTimeMs,
    };

    const tableScale = Math.max(1, radius / 45);
    this.tabletopMesh.scale.set(tableScale, 1, tableScale);
    this.updateKeyLightTransform();

    if (fitCamera) {
      this.resetCamera();
    } else if (this.settings.viewingDistance !== 'free') {
      this.applyViewingDistance(false);
    }

    this.invalidateShadowMap();
    this.emitStats();
  }

  public resetCamera() {
    this.camAnim = null;
    const centerY = this.modelBounds.sizeY * 0.5;
    this.controls.target.set(0, centerY, 0);

    if (this.settings.viewingDistance === 'free') {
      this.camera.fov = 38;
      this.camera.updateProjectionMatrix();
      const dist = Math.max(55, this.modelBounds.radius * 2.55);
      const dir = new THREE.Vector3(0.68, 0.44, 0.78).normalize();
      this.camera.position.copy(this.controls.target).addScaledVector(dir, dist);
      this.controls.enableZoom = true;
    } else {
      const dir = new THREE.Vector3(0.68, 0.42, 0.78).normalize();
      this.camera.position.copy(this.controls.target).addScaledVector(dir, 300);
      this.applyViewingDistance(true);
    }
    this.controls.update();
    this.onCameraChange?.(this.camera.quaternion);
    this.requestRender();
    this.emitStats();
  }

  private computeViewingTelemetry(): ViewingTelemetry {
    const hPx = Math.max(200, this.container.clientHeight || 720);
    const ppi = Math.max(60, Math.min(400, this.settings.ppi || 110));
    const screenHeightMm = hPx * (25.4 / ppi);

    if (this.settings.viewingDistance === 'free') {
      const dist = this.camera.position.distanceTo(this.controls.target);
      const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
      const frustumH = 2 * dist * Math.tan(fovRad * 0.5);
      const coverage = Math.min(100, (this.modelBounds.sizeY / Math.max(1, frustumH)) * 100);
      return {
        preset: 'free',
        distanceMm: Math.round(dist),
        fovDeg: +this.camera.fov.toFixed(1),
        screenHeightMm: +screenHeightMm.toFixed(0),
        apparentCoveragePct: +coverage.toFixed(1),
      };
    }

    const eyeToMonitorMm = 500;
    const fovRad = 2 * Math.atan(screenHeightMm / (2 * eyeToMonitorMm));
    const fovDeg = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(fovRad), 8, 80);
    const distanceMm = DISTANCE_MM_MAP[this.settings.viewingDistance];
    const frustumH = 2 * distanceMm * Math.tan(THREE.MathUtils.degToRad(fovDeg) * 0.5);
    const coverage = Math.min(100, (this.modelBounds.sizeY / Math.max(1, frustumH)) * 100);

    return {
      preset: this.settings.viewingDistance,
      distanceMm,
      fovDeg: +fovDeg.toFixed(1),
      screenHeightMm: +screenHeightMm.toFixed(0),
      apparentCoveragePct: +coverage.toFixed(1),
    };
  }

  private applyViewingDistance(snapDistance: boolean) {
    const tel = this.computeViewingTelemetry();
    if (this.settings.viewingDistance === 'free') {
      this.camera.fov = 38;
      this.camera.updateProjectionMatrix();
      this.controls.enableZoom = true;
      this.controls.update();
      return;
    }

    this.camera.fov = tel.fovDeg;
    this.camera.updateProjectionMatrix();
    this.controls.enableZoom = false;

    if (snapDistance) {
      const target = this.controls.target;
      const dir = this.camera.position.clone().sub(target);
      if (dir.lengthSq() < 1e-4) dir.set(0.68, 0.42, 0.78);
      dir.normalize();
      this.camera.position.copy(target).addScaledVector(dir, tel.distanceMm);
      this.controls.update();
    }
  }

  private updateKeyLightTransform(forcePhotorealistic?: boolean) {
    const r = Math.max(24, this.modelBounds.radius);
    const centerY = this.modelBounds.sizeY * 0.5;
    const az = THREE.MathUtils.degToRad(this.settings.keyLightAzimuthDeg);
    const el = THREE.MathUtils.degToRad(
      THREE.MathUtils.clamp(this.settings.keyLightElevationDeg, 8, 80)
    );

    const lightDist = r * 3.4;
    const cosEl = Math.cos(el);
    const lx = Math.cos(az) * cosEl * lightDist;
    const ly = Math.sin(el) * lightDist + centerY;
    const lz = Math.sin(az) * cosEl * lightDist;

    this.keyLight.position.set(lx, ly, lz);
    this.keyLight.target.position.set(0, centerY, 0);
    this.keyLight.target.updateMatrixWorld();

    const frustumHalf = r * 1.65;
    const cam = this.keyLight.shadow.camera;
    cam.left = -frustumHalf;
    cam.right = frustumHalf;
    cam.top = frustumHalf;
    cam.bottom = -frustumHalf;
    cam.near = Math.max(1, lightDist - r * 2.6);
    cam.far = lightDist + r * 3.0;
    cam.updateProjectionMatrix();

    const maxDim = Math.max(this.modelBounds.sizeX, this.modelBounds.sizeY, this.modelBounds.sizeZ);
    const layerH =
      this.currentData?.defaultLayerHeight ??
      this.currentAssemblyParts?.[0]?.data.defaultLayerHeight ??
      0.2;
    this.keyLight.shadow.bias = -0.0003;
    this.keyLight.shadow.normalBias = THREE.MathUtils.clamp(
      Math.max(layerH * 0.22, maxDim * 0.0003),
      0.015,
      0.055
    );
    this.keyLight.shadow.radius = 2.0;

    const isPhoto = forcePhotorealistic ?? this.settings.liveRealisticPreview;
    if (this.settings.hdriPreset === 'studio') {
      this.keyLight.color.set('#ffffff');
      this.keyLight.intensity = isPhoto ? 1.85 : 1.85;
      this.fillLight.intensity = 0.12;
    } else if (this.settings.hdriPreset === 'daylight') {
      this.keyLight.color.set('#fff7e8');
      this.keyLight.intensity = isPhoto ? 2.00 : 1.85;
      this.fillLight.intensity = isPhoto ? 0.14 : 0.12;
    } else {
      this.keyLight.color.set('#ffd9a8');
      this.keyLight.intensity = isPhoto ? 1.90 : 1.85;
      this.fillLight.intensity = 0.12;
    }
    this.invalidateShadowMap();
  }

  private async ensureHdriLoaded(preset: HdriPresetId): Promise<{ texture: THREE.Texture; isFallback: boolean }> {
    const cached = this.hdriCache.get(preset);
    if (cached) {
      return { texture: cached, isFallback: this.hdriFallbackFlags.get(preset) ?? false };
    }

    try {
      const equirect = await this.hdrLoader.loadAsync(HDRI_URLS[preset]);
      // Path-tracing-only copy: build it from the freshly decoded (still un-clamped) equirect so
      // the soft-knee + local lamp diffusion can see the real peaks. The raster PMREM pipeline
      // below keeps its existing sanitize/hard-clamp behaviour untouched.
      try {
        const processed = createPathTraceEnvironmentTexture(equirect);
        if (processed) {
          this.hdriPathTraceCache.get(preset)?.dispose();
          this.hdriPathTraceCache.set(preset, processed.texture);
          console.info(
            `[PathTrace] HDR "${preset}" preprocessed: soft-knee texels=${processed.stats.overKneeTexels}, ` +
              `isolated lamp texels diffused=${processed.stats.softenedSpikeTexels}, ` +
              `maxLum ${processed.stats.maxLuminanceBefore.toFixed(1)} -> ${processed.stats.maxLuminanceAfter.toFixed(1)}, ` +
              `meanLum ${processed.stats.meanLuminanceBefore.toFixed(4)} -> ${processed.stats.meanLuminanceAfter.toFixed(4)}` +
              (processed.stats.invalidTexelsCleared > 0
                ? `, invalid texels cleared=${processed.stats.invalidTexelsCleared}`
                : '')
          );
        }
      } catch (preprocessErr) {
        console.warn(
          '[PathTrace] HDR environment preprocessing failed; using sanitized equirect:',
          preprocessErr
        );
      }
      {
        // Sanitize the HDR before both PMREM and path-tracing importance sampling: non-finite
        // texels become 0, negative values become 0 and extreme singular spikes are clamped.
        const image = equirect.image as { data?: Uint16Array | Float32Array };
        const data = image?.data as Uint16Array | Float32Array | undefined;
        if (data) {
          const half = equirect.type === THREE.HalfFloatType;
          const MAX_HDR_CHANNEL = 50;
          for (let i = 0; i < data.length; i += 4) {
            for (let c = 0; c < 3; c++) {
              let v = data[i + c];
              if (half) v = THREE.DataUtils.fromHalfFloat(v);
              if (!Number.isFinite(v) || v < 0) v = 0;
              else if (v > MAX_HDR_CHANNEL) v = MAX_HDR_CHANNEL;
              data[i + c] = half ? THREE.DataUtils.toHalfFloat(v) : v;
            }
            let alpha = data[i + 3];
            if (half) alpha = THREE.DataUtils.fromHalfFloat(alpha);
            if (!Number.isFinite(alpha)) alpha = 1;
            alpha = Math.min(1, Math.max(0, alpha));
            data[i + 3] = half ? THREE.DataUtils.toHalfFloat(alpha) : alpha;
          }
          equirect.needsUpdate = true;
        }
      }
      equirect.mapping = THREE.EquirectangularReflectionMapping;
      // Keep the raw linear equirect map for the WebGL path tracer. Its environment
      // importance sampler expects equirect raster data, not the PMREM CubeUV texture.
      this.hdriEquirectCache.set(preset, equirect);
      const pmremTex = this.pmrem.fromEquirectangular(equirect).texture;
      this.hdriCache.set(preset, pmremTex);
      this.hdriFallbackFlags.set(preset, false);
      return { texture: pmremTex, isFallback: false };
    } catch (err) {
      console.warn(`HDRI load failed for "${preset}", falling back to RoomEnvironment:`, err);
      const fallback = this.roomEnvTex!;
      this.hdriCache.set(preset, fallback);
      this.hdriFallbackFlags.set(preset, true);
      return { texture: fallback, isFallback: true };
    }
  }

  private async applyLightingMode(forcePhotorealistic?: boolean): Promise<boolean> {
    const photo = forcePhotorealistic ?? this.settings.liveRealisticPreview;
    const token = ++this.hdriLoadToken;

    if (!photo) {
      this.interactiveHemi.visible = true;
      this.interactiveHemi.intensity = 0.16;
      this.interactiveDir.visible = false;
      this.keyLight.visible = true;
      this.fillLight.visible = true;
      this.gridHelper.visible = true;

      this.scene.environment = this.roomEnvTex;
      this.scene.environmentIntensity = 0.24;
      this.scene.background = new THREE.Color('#101319');
      this.scene.backgroundBlurriness = 0;
      this.tabletopMat.envMapIntensity = 0.25;
      this.renderer.toneMappingExposure = this.settings.exposure;

      this.updateKeyLightTransform(false);
      for (const mat of this.modelMaterials) {
        applyMaterialPreset(mat, this.settings.materialPreset, true);
      }
      this.invalidateShadowMap();
      return false;
    }

    const { texture, isFallback } = await this.ensureHdriLoaded(this.settings.hdriPreset);
    if (token !== this.hdriLoadToken && forcePhotorealistic === undefined) {
      return isFallback;
    }

    this.interactiveHemi.visible = false;
    this.interactiveDir.visible = false;
    this.keyLight.visible = true;
    this.fillLight.visible = true;
    this.gridHelper.visible = false;

    const rotRad = THREE.MathUtils.degToRad(this.settings.hdriRotationDeg);
    this.scene.environment = texture;
    this.scene.environmentRotation.set(0, rotRad, 0);
    this.scene.environmentIntensity = isFallback ? 0.52 * 0.75 : 0.52;

    if (this.settings.showHdriBackground && !isFallback) {
      this.scene.background = texture;
      this.scene.backgroundRotation.set(0, rotRad, 0);
      this.scene.backgroundBlurriness = 0.38;
      this.scene.backgroundIntensity = 0.72;
    } else {
      this.scene.background = new THREE.Color(this.settings.hdriPreset === 'warm' ? '#14110f' : '#0f1218');
      this.scene.backgroundBlurriness = 0;
    }

    this.tabletopMat.envMapIntensity = 0.28;
    this.renderer.toneMappingExposure = this.settings.exposure;

    this.updateKeyLightTransform(true);
    for (const mat of this.modelMaterials) {
      applyMaterialPreset(mat, this.settings.materialPreset, false);
    }

    this.invalidateShadowMap();
    this.emitStats();
    return isFallback;
  }

  /**
   * Projects every visible InstancedMesh instance into the current camera view and returns the
   * tight screen-space crop around the model itself (no tabletop, grid or empty viewport margin).
   * The same camera orientation/FOV is preserved via a view-offset sub-frustum, so output pixels
   * are concentrated on the printed object instead of background.
   */
  private computeTightViewFrame(targetLongSide: number): TightViewFrame {
    if (!this.modelGroup) throw new Error('当前没有可渲染的模型，请先加载 G-code。');
    const viewW = Math.max(1, this.container.clientWidth || 1280);
    const viewH = Math.max(1, this.container.clientHeight || 720);
    this.scene.updateMatrixWorld(true);
    const camera = this.camera;
    camera.clearViewOffset();
    camera.aspect = viewW / viewH;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);

    const viewProjection = new THREE.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse
    );
    const worldInstance = new THREE.Matrix4();
    const mvp = new THREE.Matrix4();
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let found = false;

    this.modelGroup.traverseVisible((obj) => {
      if (!(obj instanceof THREE.InstancedMesh) || obj.count <= 0) return;
      const geometry = obj.geometry;
      if (!geometry.boundingBox) geometry.computeBoundingBox();
      const box = geometry.boundingBox;
      if (!box) return;
      const instances = obj.instanceMatrix.array as Float32Array;
      const e = mvp.elements;
      for (let i = 0; i < obj.count; i++) {
        worldInstance.fromArray(instances, i * 16).premultiply(obj.matrixWorld);
        mvp.multiplyMatrices(viewProjection, worldInstance);
        for (let c = 0; c < 8; c++) {
          const x = (c & 1) !== 0 ? box.max.x : box.min.x;
          const y = (c & 2) !== 0 ? box.max.y : box.min.y;
          const z = (c & 4) !== 0 ? box.max.z : box.min.z;
          const w = e[3] * x + e[7] * y + e[11] * z + e[15];
          if (w <= 1e-5) continue;
          const nx = (e[0] * x + e[4] * y + e[8] * z + e[12]) / w;
          const ny = (e[1] * x + e[5] * y + e[9] * z + e[13]) / w;
          if (!Number.isFinite(nx) || !Number.isFinite(ny)) continue;
          if (nx < minX) minX = nx;
          if (nx > maxX) maxX = nx;
          if (ny < minY) minY = ny;
          if (ny > maxY) maxY = ny;
          found = true;
        }
      }
    });

    if (!found || !Number.isFinite(minX + minY + maxX + maxY)) {
      throw new Error('无法计算模型在当前视角下的紧框范围，请重置视角后重试。');
    }

    // The whole-model bounding-box projection is intentionally generous (it can exceed the
    // visible silhouette slightly), which keeps the established tight-crop framing when the
    // complete model is visible. But when the user zooms into a detail or pans so the model is
    // cut by the viewport, rendering the off-screen whole bbox picked up near-plane corners at
    // ±1e6 px: the computed scale collapsed and the path-traced image became blank. Distinguish
    // the two cases with an exact per-vertex projection (only needed when the bbox overflows):
    // - complete model visible -> keep the existing tight crop around the whole model;
    // - any part cut by the viewport -> crop to what is actually visible in the current viewport.
    const bboxFitsViewport = minX >= -1 && maxX <= 1 && minY >= -1 && maxY <= 1;
    let clampToViewport = false;
    if (!bboxFitsViewport) {
      let vMinX = Infinity;
      let vMinY = Infinity;
      let vMaxX = -Infinity;
      let vMaxY = -Infinity;
      let vFound = false;
      this.modelGroup.traverseVisible((obj) => {
        if (!(obj instanceof THREE.InstancedMesh) || obj.count <= 0) return;
        const position = obj.geometry.getAttribute('position') as
          | THREE.BufferAttribute
          | THREE.InterleavedBufferAttribute
          | undefined;
        if (!position) return;
        const positions = position.array as ArrayLike<number>;
        const stride = position.itemSize;
        const instances = obj.instanceMatrix.array as Float32Array;
        for (let i = 0; i < obj.count; i++) {
          worldInstance.fromArray(instances, i * 16).premultiply(obj.matrixWorld);
          mvp.multiplyMatrices(viewProjection, worldInstance);
          const m = mvp.elements;
          for (let v = 0; v < position.count; v++) {
            const base = v * stride;
            const x = positions[base];
            const y = positions[base + 1];
            const z = positions[base + 2];
            const w = m[3] * x + m[7] * y + m[11] * z + m[15];
            if (w <= 1e-5) continue;
            const nx = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
            const ny = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
            if (!Number.isFinite(nx) || !Number.isFinite(ny)) continue;
            if (nx < vMinX) vMinX = nx;
            if (nx > vMaxX) vMaxX = nx;
            if (ny < vMinY) vMinY = ny;
            if (ny > vMaxY) vMaxY = ny;
            vFound = true;
          }
        }
      });
      if (vFound) {
        const verticesFitViewport =
          vMinX >= -1 && vMaxX <= 1 && vMinY >= -1 && vMaxY <= 1;
        if (!verticesFitViewport) {
          clampToViewport = true;
          minX = vMinX;
          maxX = vMaxX;
          minY = vMinY;
          maxY = vMaxY;
        }
      } else {
        clampToViewport = true;
      }
    }

    const pxLeft = (minX * 0.5 + 0.5) * viewW;
    const pxRight = (maxX * 0.5 + 0.5) * viewW;
    const pxTop = (0.5 - maxY * 0.5) * viewH;
    const pxBottom = (0.5 - minY * 0.5) * viewH;
    let rawW = Math.max(1, pxRight - pxLeft);
    let rawH = Math.max(1, pxBottom - pxTop);
    let left: number;
    let top: number;
    let cropW: number;
    let cropH: number;
    if (clampToViewport) {
      const visLeft = Math.max(0, Math.min(viewW, pxLeft));
      const visRight = Math.max(0, Math.min(viewW, pxRight));
      const visTop = Math.max(0, Math.min(viewH, pxTop));
      const visBottom = Math.max(0, Math.min(viewH, pxBottom));
      if (!(visRight - visLeft > 0.5 && visBottom - visTop > 0.5)) {
        throw new Error('当前视角下模型不在画面内，请调整视角后再进行光追渲染。');
      }
      rawW = visRight - visLeft;
      rawH = visBottom - visTop;
      const margin = Math.max(
        3,
        Math.round(Math.max(rawW, rawH) * TIGHT_RENDER_PADDING_RATIO)
      );
      left = Math.max(0, Math.floor(visLeft - margin));
      top = Math.max(0, Math.floor(visTop - margin));
      const right = Math.min(viewW, Math.ceil(visRight + margin));
      const bottom = Math.min(viewH, Math.ceil(visBottom + margin));
      cropW = Math.max(2, right - left);
      cropH = Math.max(2, bottom - top);
    } else {
      const margin = Math.max(
        3,
        Math.round(Math.max(rawW, rawH) * TIGHT_RENDER_PADDING_RATIO)
      );
      left = Math.floor(pxLeft - margin);
      top = Math.floor(pxTop - margin);
      cropW = Math.max(2, Math.ceil(pxRight + margin) - left);
      cropH = Math.max(2, Math.ceil(pxBottom + margin) - top);
    }
    const scale = targetLongSide / Math.max(cropW, cropH);
    const width = cropW >= cropH ? targetLongSide : Math.max(2, Math.round(cropW * scale));
    const height = cropH > cropW ? targetLongSide : Math.max(2, Math.round(cropH * scale));
    return {
      fullWidth: viewW * scale,
      fullHeight: viewH * scale,
      offsetX: left * scale,
      offsetY: top * scale,
      width,
      height,
    };
  }

  private applyTightCameraFrame(camera: THREE.PerspectiveCamera, frame: TightViewFrame): void {
    camera.setViewOffset(
      frame.fullWidth,
      frame.fullHeight,
      frame.offsetX,
      frame.offsetY,
      frame.width,
      frame.height
    );
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
  }

  private captureCanvasDataUrl(
    frame: TightViewFrame,
    ssScale: number,
    withGtao = false
  ): {
    dataUrl: string;
    ssW: number;
    ssH: number;
    usedGtao: boolean;
  } {
    const outW = frame.width;
    const outH = frame.height;
    const gl = this.renderer.getContext();
    const maxTex = Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) || 6144, 6144);
    // Keep raster output up to 4K while bounding the internal supersampled workload. At 2K this
    // still gives the original 2× SSAA; at 4K it adapts to ~1.1× (already 13M output pixels).
    const maxInternalPixels = Math.max(16_000_000, outW * outH);
    const pixelBudgetScale = Math.sqrt(maxInternalPixels / Math.max(1, outW * outH));
    // Never render the internal buffer below the requested output size (1K–2K get full 2×,
    // 4K gets ~1.1×, and the 5K luxury tier renders at its native high resolution).
    const scale = Math.max(
      1,
      Math.min(ssScale, maxTex / Math.max(outW, outH), pixelBudgetScale)
    );
    const ssW = Math.max(2, Math.round(outW * scale));
    const ssH = Math.max(2, Math.round(outH * scale));

    this.renderer.setPixelRatio(1);
    this.renderer.setSize(ssW, ssH, false);
    this.updateFocalLengthUniform(outH);
    this.applyTightCameraFrame(this.camera, frame);

    const prevBackground = this.scene.background;
    const prevTableVisible = this.tabletopMesh.visible;
    const prevGridVisible = this.gridHelper.visible;
    const prevClearColor = new THREE.Color();
    this.renderer.getClearColor(prevClearColor);
    const prevClearAlpha = this.renderer.getClearAlpha();

    // Cutout render: only the model remains; tabletop, grid and scene background are excluded.
    this.scene.background = null;
    this.tabletopMesh.visible = false;
    this.gridHelper.visible = false;
    this.renderer.setClearColor(0x000000, 0);

    const outCanvas = document.createElement('canvas');
    outCanvas.width = outW;
    outCanvas.height = outH;
    const ctx = outCanvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    let usedGtao = false;
    const renderSinglePass = () => {
      if (withGtao) {
        let rt: THREE.WebGLRenderTarget | null = null;
        let composer: EffectComposer | null = null;
        let renderPass: RenderPass | null = null;
        let gtaoPass: GTAOPass | null = null;
        let outputPass: OutputPass | null = null;

        try {
          rt = new THREE.WebGLRenderTarget(ssW, ssH, {
            type: THREE.HalfFloatType,
            // High-res tight crops already have up to 2× supersampling; avoid a 4× MSAA
            // half-float buffer explosion on these much larger render targets.
            samples: ssW * ssH > 8_000_000 ? 1 : 4,
          });
          composer = new EffectComposer(this.renderer, rt);
          composer.setPixelRatio(1);
          composer.setSize(ssW, ssH);

          renderPass = new RenderPass(this.scene, this.camera);
          gtaoPass = new GTAOPass(this.scene, this.camera, ssW, ssH);
          gtaoPass.output = GTAOPass.OUTPUT.Default;
          gtaoPass.blendIntensity = 0.50;
          gtaoPass.updateGtaoMaterial({
            radius: THREE.MathUtils.clamp(this.modelBounds.radius * 0.14, 2.2, 8.5),
            distanceExponent: 1.8,
            thickness: 2.5,
            scale: 1.0,
            samples: 12,
            distanceFallOff: 0.85,
          });
          gtaoPass.updatePdMaterial({
            lumaPhi: 10,
            depthPhi: 2,
            normalPhi: 3,
            radius: 4,
          });

          outputPass = new OutputPass();
          composer.addPass(renderPass);
          composer.addPass(gtaoPass);
          composer.addPass(outputPass);
          composer.render();
          usedGtao = true;
        } catch (err) {
          console.warn('Single-frame GTAO failed, falling back to direct supersampled render:', err);
          this.renderer.setRenderTarget(null);
          this.renderer.render(this.scene, this.camera);
        } finally {
          gtaoPass?.dispose();
          outputPass?.dispose();
          renderPass?.dispose();
          composer?.dispose();
          rt?.dispose();
          this.renderer.setRenderTarget(null);
        }
      } else {
        this.renderer.render(this.scene, this.camera);
      }
    };

    try {
      this.renderer.shadowMap.needsUpdate = true;
      this.renderer.setRenderTarget(null);
      renderSinglePass();
      ctx.clearRect(0, 0, outW, outH);
      ctx.globalAlpha = 1;
      ctx.drawImage(this.renderer.domElement, 0, 0, ssW, ssH, 0, 0, outW, outH);
    } finally {
      ctx.globalAlpha = 1;
      this.scene.background = prevBackground;
      this.tabletopMesh.visible = prevTableVisible;
      this.gridHelper.visible = prevGridVisible;
      this.renderer.setClearColor(prevClearColor, prevClearAlpha);
      this.renderer.setRenderTarget(null);
      this.camera.clearViewOffset();
      const viewW = Math.max(1, this.container.clientWidth || 1280);
      const viewH = Math.max(1, this.container.clientHeight || 720);
      this.camera.aspect = viewW / viewH;
      this.camera.updateProjectionMatrix();
      this.updateFocalLengthUniform(viewH);
    }

    const dataUrl = outCanvas.toDataURL('image/png');
    outCanvas.width = 0;
    outCanvas.height = 0;
    return { dataUrl, ssW, ssH, usedGtao };
  }

  public async renderSupersampledComparison(
    targetLongSide: number = TIGHT_RENDER_LONG_SIDE
  ): Promise<RenderResult> {
    const t0 = performance.now();
    const viewW = Math.max(640, this.container.clientWidth || 1280);
    const viewH = Math.max(400, this.container.clientHeight || 720);
    this.clearDprRestoreTimer();
    this.isInteractiveDpr = false;
    const prevLivePreview = this.settings.liveRealisticPreview;

    try {
      if (this.settings.viewingDistance !== 'free') {
        this.applyViewingDistance(true);
      }
      const frame = this.computeTightViewFrame(targetLongSide);
      const outW = frame.width;
      const outH = frame.height;

      // 1. Capture the tight transparent cutout in the current preview lighting mode (1×).
      await this.applyLightingMode(prevLivePreview);
      const beforeShot = this.captureCanvasDataUrl(frame, 1, false);

      // 2. Capture a tight 2× supersampled photorealistic Neutral + optional single-frame GTAO cutout.
      const usedFallbackHdri = await this.applyLightingMode(true);
      this.updateKeyLightTransform(true);
      const afterShot = this.captureCanvasDataUrl(
        frame,
        2,
        this.settings.enableGtaoOnRender
      );

      const renderTimeMs = +(performance.now() - t0).toFixed(1);
      const viewing = this.computeViewingTelemetry();
      const tdSummary =
        this.settings.tdMode === 'off'
          ? ''
          : this.settings.filamentTds.map((v, i) => `T${i}:${v.toFixed(1)}`).join(' ');

      return {
        renderMode: 'raster',
        beforeDataUrl: beforeShot.dataUrl,
        afterDataUrl: afterShot.dataUrl,
        width: outW,
        height: outH,
        supersampleWidth: afterShot.ssW,
        supersampleHeight: afterShot.ssH,
        renderTimeMs,
        usedFallbackHdri,
        hdriPreset: this.settings.hdriPreset,
        materialPreset: this.settings.materialPreset,
        tdMode: this.settings.tdMode,
        tdSummary,
        usedGtao: afterShot.usedGtao,
        viewing,
      };
    } finally {
      this.renderer.setPixelRatio(this.basePixelRatio);
      this.renderer.setSize(viewW, viewH, false);
      this.camera.clearViewOffset();
      this.camera.aspect = viewW / viewH;
      this.camera.updateProjectionMatrix();
      this.updateFocalLengthUniform(viewH);
      await this.applyLightingMode(prevLivePreview);
      this.invalidateShadowMap();
    }
  }

  public hasRenderableModel(): boolean {
    return !this.disposed && this.modelGroup !== null;
  }

  public getViewingTelemetry(): ViewingTelemetry {
    return this.computeViewingTelemetry();
  }

  public getPathTraceCanvas(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  /**
   * Captures an opaque raster snapshot at the current camera view for split comparison, then
   * suspends the preview loop and leaves the shared WebGLRenderer sized for the path tracer.
   * No second WebGLRenderer is created.
   */
  public capturePathTracingBaseline(
    targetLongSide: number = TIGHT_RENDER_LONG_SIDE
  ): { beforeDataUrl: string; width: number; height: number } {
    if (this.disposed) throw new Error('渲染器已释放，无法开始光追渲染。');
    if (!this.modelGroup) throw new Error('当前没有可渲染的模型，请先加载 G-code。');
    if (this.pathTraceSession) throw new Error('已有光追任务正在进行，请先关闭当前光追窗口。');

    const frame = this.computeTightViewFrame(targetLongSide);
    const outW = frame.width;
    const outH = frame.height;
    const viewW = Math.max(1, this.container.clientWidth || outW);
    const viewH = Math.max(1, this.container.clientHeight || outH);

    this.clearDprRestoreTimer();
    this.isInteractiveDpr = false;
    this.previewSuppressed = true;
    if (this.rafId !== 0) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }

    try {
      if (this.renderer.getContext().isContextLost()) {
        throw new Error('WebGL2 上下文已丢失，请刷新页面或重新打开预览。');
      }
      this.renderer.setPixelRatio(1);
      this.renderer.setSize(outW, outH, false);
      this.updateFocalLengthUniform(outH);
      this.applyTightCameraFrame(this.camera, frame);
      this.renderer.setRenderTarget(null);

      const prevBackground = this.scene.background;
      const prevTableVisible = this.tabletopMesh.visible;
      const prevGridVisible = this.gridHelper.visible;
      const prevClearColor = new THREE.Color();
      this.renderer.getClearColor(prevClearColor);
      const prevClearAlpha = this.renderer.getClearAlpha();
      this.scene.background = null;
      this.tabletopMesh.visible = false;
      this.gridHelper.visible = false;
      this.renderer.setClearColor(0x000000, 0);

      let beforeDataUrl: string;
      try {
        this.renderer.shadowMap.needsUpdate = true;
        this.renderer.render(this.scene, this.camera);
        const outCanvas = document.createElement('canvas');
        outCanvas.width = outW;
        outCanvas.height = outH;
        const ctx = outCanvas.getContext('2d');
        if (!ctx) throw new Error('无法创建用于光栅对比底图的 2D 画布。');
        ctx.clearRect(0, 0, outW, outH);
        ctx.drawImage(this.renderer.domElement, 0, 0, outW, outH);
        beforeDataUrl = outCanvas.toDataURL('image/png');
        outCanvas.width = 0;
        outCanvas.height = 0;
      } finally {
        this.scene.background = prevBackground;
        this.tabletopMesh.visible = prevTableVisible;
        this.gridHelper.visible = prevGridVisible;
        this.renderer.setClearColor(prevClearColor, prevClearAlpha);
      }
      this.pendingPathTraceFrame = frame;
      return { beforeDataUrl, width: outW, height: outH };
    } catch (err) {
      this.pendingPathTraceFrame = null;
      this.resumePreviewAfterPathTracing();
      throw err;
    } finally {
      // The source camera must keep its viewport aspect for the interactive preview.
      // The path tracer gets its own cloned camera with the same tight sub-frustum.
      this.camera.clearViewOffset();
      this.camera.aspect = viewW / viewH;
      this.camera.updateProjectionMatrix();
      this.updateFocalLengthUniform(viewH);
    }
  }

  /**
   * Quick preflight before any raster baseline, geometry bake or BVH allocation. The tight
   * frame computation only projects instance bounding boxes; the estimate itself is pure math.
   */
  public predictPathTracePreflight(
    targetLongSide: number
  ): PathTraceCostEstimate & { width: number; height: number; targetLongSide: number } {
    if (this.disposed) throw new Error('渲染器已释放，无法进行光追预检。');
    if (!this.modelGroup) throw new Error('当前没有可渲染的模型，请先加载 G-code。');
    const frame = this.computeTightViewFrame(targetLongSide);
    const estimate = predictPathTraceCost(this.modelGroup, frame.width, frame.height);
    return { ...estimate, width: frame.width, height: frame.height, targetLongSide };
  }

  public createPathTracingSession(options: {
    width: number;
    height: number;
    targetSpp: number;
    hostActive: boolean;
    denoise?: boolean;
    allowMemoryOverLimit?: boolean;
    onProgress: (progress: PathTraceProgress) => void;
    onError: (error: Error) => void;
    onFinished?: (info: PathTraceFinishInfo) => void;
  }): PathTracingSession {
    if (this.disposed) throw new Error('渲染器已释放，无法开始光追渲染。');
    if (!this.modelGroup) throw new Error('当前没有可渲染的模型，请先加载 G-code。');
    if (this.pathTraceSession) throw new Error('已有光追任务正在进行。');

    this.scene.updateMatrixWorld(true);
    const frame =
      this.pendingPathTraceFrame ?? this.computeTightViewFrame(TIGHT_RENDER_LONG_SIDE);
    this.pendingPathTraceFrame = frame;
    const pathCamera = this.camera.clone() as THREE.PerspectiveCamera;
    pathCamera.clearViewOffset();
    this.applyTightCameraFrame(pathCamera, frame);

    const snapshot: RenderSettings = {
      ...this.settings,
      filamentTds: [...this.settings.filamentTds],
    };
    const session = new PathTracingSession({
      renderer: this.renderer,
      modelGroup: this.modelGroup,
      tabletopMesh: this.tabletopMesh,
      sourceScene: this.scene,
      camera: pathCamera,
      settings: snapshot,
      width: frame.width,
      height: frame.height,
      targetSpp: options.targetSpp,
      hostActive: options.hostActive,
      denoise: options.denoise,
      allowMemoryOverLimit: options.allowMemoryOverLimit,
      resolveEnvironment: () => this.resolvePathTracingEnvironment(snapshot.hdriPreset),
      onProgress: options.onProgress,
      onError: options.onError,
      onFinished: options.onFinished,
    });
    this.pathTraceSession = session;
    return session;
  }

  public releasePathTracingSession(): void {
    const session = this.pathTraceSession;
    this.pathTraceSession = null;
    this.pendingPathTraceFrame = null;
    if (session) session.dispose();
  }

  /**
   * Restores the shared renderer to the interactive preview after the path tracer has been
   * disposed or the modal has been cancelled.
   */
  public resumePreviewAfterPathTracing(): void {
    if (this.disposed) return;
    this.previewSuppressed = false;
    this.clearDprRestoreTimer();
    this.isInteractiveDpr = false;
    this.renderer.setPixelRatio(this.basePixelRatio);
    this.handleResize();
    this.updateFocalLengthUniform(
      (this.container.clientHeight || 720) * this.renderer.getPixelRatio()
    );
    this.renderer.setRenderTarget(null);
    this.renderer.shadowMap.needsUpdate = true;
    this.requestRender();
    this.emitStats();
  }

  private async resolvePathTracingEnvironment(preset: HdriPresetId): Promise<PathTraceEnvironment> {
    try {
      await this.ensureHdriLoaded(preset);
    } catch (err) {
      console.warn('[PathTrace] HDR environment load failed:', err);
    }
    // Prefer the dedicated preprocessed PT copy. EquirectHdrInfoUniform.updateFrom() is called by
    // WebGLPathTracer.updateEnvironment() with this exact texture, so the importance-sampling CDFs
    // and MIS weights follow the preprocessed radiance (never the raw/unprocessed map).
    const processed = this.hdriPathTraceCache.get(preset) ?? null;
    if (processed) return { texture: processed, isFallback: false };
    const equirect = this.hdriEquirectCache.get(preset) ?? null;
    return { texture: equirect, isFallback: equirect === null };
  }

  public emitStats() {
    if (!this.onStatsUpdate || (!this.currentData && !this.currentAssemblyParts)) return;
    let totalSegments = this.currentData?.segmentCount ?? 0;
    let parseTimeMs = this.currentData?.parseTimeMs ?? 0;
    if (!this.currentData && this.currentAssemblyParts) {
      totalSegments = 0;
      parseTimeMs = 0;
      for (const part of this.currentAssemblyParts) {
        totalSegments += part.data.segmentCount;
        parseTimeMs += part.data.parseTimeMs;
      }
      parseTimeMs = +parseTimeMs.toFixed(1);
    }
    const isFallback = this.hdriFallbackFlags.get(this.settings.hdriPreset) ?? false;
    this.onStatsUpdate({
      sizeXMm: +this.modelBounds.sizeX.toFixed(1),
      sizeYMm: +this.modelBounds.sizeY.toFixed(1),
      sizeZMm: +this.modelBounds.sizeZ.toFixed(1),
      totalSegments,
      visibleSegments: this.buildStats.visibleSegments,
      triangleCount: this.buildStats.triangleCount,
      parseTimeMs,
      buildTimeMs: this.buildStats.buildTimeMs,
      lastFrameMs: this.lastFrameMs,
      viewing: this.computeViewingTelemetry(),
      hdriFallbackActive: isFallback,
    });
  }

  public dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.active = false;
    this.previewSuppressed = false;
    this.pendingPathTraceFrame = null;
    const pathSession = this.pathTraceSession;
    this.pathTraceSession = null;
    pathSession?.dispose();
    this.clearDprRestoreTimer();
    if (this.rafId !== 0) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.resizeObserver.disconnect();
    this.controls.removeEventListener('start', this.onControlsStart);
    this.controls.removeEventListener('end', this.onControlsEnd);
    this.controls.removeEventListener('change', this.onControlsChange);
    this.renderer.domElement.removeEventListener('wheel', this.onCanvasWheel);
    this.controls.dispose();
    this.disposeCurrentModel();
    this.baseBeadGeo.dispose();
    this.tabletopMesh.geometry.dispose();
    this.tabletopMat.map?.dispose();
    this.tabletopMat.dispose();
    this.gridHelper.geometry.dispose();
    if (Array.isArray(this.gridHelper.material)) {
      for (const m of this.gridHelper.material) m.dispose();
    } else {
      this.gridHelper.material.dispose();
    }
    this.keyLight.shadow.map?.dispose();
    this.roomEnvTex?.dispose();
    for (const tex of this.hdriCache.values()) {
      if (tex !== this.roomEnvTex) tex.dispose();
    }
    for (const tex of this.hdriPathTraceCache.values()) tex.dispose();
    this.hdriPathTraceCache.clear();
    this.hdriCache.clear();
    for (const tex of this.hdriEquirectCache.values()) {
      tex.dispose();
    }
    this.hdriEquirectCache.clear();
    this.pmrem.dispose();
    this.renderer.renderLists?.dispose();
    this.renderer.dispose();
    const gl = this.renderer.getContext();
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    this.renderer.domElement.remove();
  }
}
