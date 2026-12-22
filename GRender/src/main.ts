import './style.css';
import * as THREE from 'three';
import { SceneController } from './renderer/SceneController';
import {
  PATH_TRACE_DIAG_LABELS,
  PATH_TRACE_DIAG_MODES,
  getPathTraceDiagMode,
  installPathTraceDiagnostics,
  isPathTraceDiagUiRequested,
  setPathTraceDiagMode,
  subscribePathTraceDiagMode,
  type PathTraceDiagMode,
} from './renderer/pathTraceDiagnostics';
import type {
  PathTracingSession,
  PathTraceFinishInfo,
  PathTraceProgress,
} from './renderer/PathTracingSession';
import {
  PATH_TRACE_PREFLIGHT_MEMORY_RATIO,
  formatPathTraceBytes,
  isPathTracePreflightMemoryRisk,
} from './renderer/pathTraceMemory';
import {
  VRAM_PREFLIGHT_WARN_RATIO,
  fetchVramTelemetry,
  vramPeakRatio,
  type VramTelemetry,
} from './renderer/vramTelemetry';
import {
  computeDefaultFilamentTds,
  MATERIAL_PRESETS,
  resolveModeFilamentTds,
} from './renderer/GeometryBuilder';
import { generateSampleGcode } from './sample/sampleGcode';
import {
  AssemblyError,
  normalizeAssemblyHexColor,
  resolveAssembly,
  type AssemblyPlateResolveInput,
  type ResolvedAssembly,
} from './assembly/assemblyParser';
import { resolveLocale, t, toHtmlLang, type LocaleId, type TranslationDict } from './i18n';
import type {
  AssemblyMetadataPayload,
  AssemblyPlatePayload,
  AssemblySessionConfig,
  GRenderMeta,
  HdriPresetId,
  MaterialPresetId,
  ParsedGcodeData,
  ParsedPlateObject,
  RenderResult,
  RenderSettings,
  TdMode,
  ViewingDistancePreset,
  ViewportStats,
  WorkerParseAssemblyPlateResponse,
  WorkerParseError,
  WorkerParseRequest,
  WorkerParseResponse,
} from './types';

function checkWebGL2Support(locale: LocaleId): { ok: boolean; reason?: string } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) {
      return { ok: false, reason: t(locale, 'webglErrNoContext') };
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}

function normalizeHexColor(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const s = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toUpperCase();
  if (/^#[0-9a-fA-F]{8}$/.test(s)) return s.slice(0, 7).toUpperCase();
  if (/^[0-9a-fA-F]{6}$/.test(s)) return `#${s.toUpperCase()}`;
  return null;
}

function appendCacheBuster(url: string): string {
  const u = new URL(url, window.location.href);
  u.searchParams.set('_ts', String(Date.now()));
  return u.toString();
}

function renderWebGL2ErrorScreen(root: HTMLElement, initialLocale: LocaleId, reason?: string) {
  let currentLocale = initialLocale;
  const paint = () => {
    document.documentElement.lang = toHtmlLang(currentLocale);
    document.title = t(currentLocale, 'pageTitle');
    const safeReason = reason ? reason.replace(/[<>&"]/g, '') : '';
    root.innerHTML = `
      <div class="webgl-error">
        <div class="webgl-error-card">
          <h1>${t(currentLocale, 'webglErrTitle')}</h1>
          <p>${t(currentLocale, 'webglErrDesc')}</p>
          ${safeReason ? `<p style="color:#94a3b8;font-size:12px;">${t(currentLocale, 'webglErrDetail', { reason: safeReason })}</p>` : ''}
          <ul>
            <li>${t(currentLocale, 'webglErrTipDriver')}</li>
            <li>${t(currentLocale, 'webglErrTipWin')}</li>
            <li>${t(currentLocale, 'webglErrTipLinux')}</li>
            <li>${t(currentLocale, 'webglErrTipMac')}</li>
          </ul>
        </div>
      </div>
    `;
  };
  paint();
  window.GRenderBridge = {
    load: async () => {},
    clear: () => {},
    setActive: () => {},
    setLanguage: (lang: string) => {
      currentLocale = resolveLocale(lang);
      paint();
    },
    dispose: () => {},
    beginAssemblySession: () => {},
    pushAssemblyPlate: async () => {},
    pushAssemblyMetadata: async () => {},
    commitAssemblySession: async () => {},
  };
}

const DEFAULT_SETTINGS: RenderSettings = {
  showAllStructures: false,
  materialPreset: 'pla',
  tdMode: 'normal_pla',
  filamentTds: [],
  enableMicroJitter: true,
  enableZSeam: true,
  flowGlossStrength: 0.65,
  grooveAoStrength: 0.85,
  cavityBounceStrength: 0.75,
  tdCouplingScale: 1.0,
  exposure: 0.95,
  enableGtaoOnRender: true,
  hdriPreset: 'studio',
  hdriRotationDeg: 35,
  showHdriBackground: false,
  liveRealisticPreview: true,
  keyLightAzimuthDeg: 42,
  keyLightElevationDeg: 32,
  viewingDistance: 'free',
  ppi: 110,
};

const FIXED_VIEW_LABELS: Record<Exclude<ViewingDistancePreset, 'free'>, string> = {
  '30cm': '30 cm',
  '50cm': '50 cm',
  '1m': '1 m',
};

const MATERIAL_KEY_MAP: Record<MaterialPresetId, keyof TranslationDict> = {
  pla: 'mat_pla',
  matte_pla: 'mat_matte_pla',
  silk_pla: 'mat_silk_pla',
  translucent_pla: 'mat_translucent_pla',
  petg: 'mat_petg',
  abs: 'mat_abs',
  asa: 'mat_asa',
  tpu: 'mat_tpu',
  pa_nylon: 'mat_pa_nylon',
  pc: 'mat_pc',
  cf_filled: 'mat_cf_filled',
  wood_pla: 'mat_wood_pla',
};

const MATERIAL_GROUPS: Array<{ titleKey: keyof TranslationDict; ids: MaterialPresetId[] }> = [
  { titleKey: 'matGroupPla', ids: ['pla', 'matte_pla', 'silk_pla', 'translucent_pla'] },
  { titleKey: 'matGroupEngineering', ids: ['petg', 'abs', 'asa', 'tpu', 'pa_nylon', 'pc'] },
  { titleKey: 'matGroupComposite', ids: ['cf_filled', 'wood_pla'] },
];

type SidebarTabId = 'material' | 'lighting' | 'surface' | 'view';
type ViewCubeFaceId = 'top' | 'bottom' | 'front' | 'back' | 'left' | 'right';

const VIEWCUBE_DIRS: Record<ViewCubeFaceId, [number, number, number]> = {
  top: [0, 1, 0],
  bottom: [0, -1, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
  right: [1, 0, 0],
  left: [-1, 0, 0],
};

const HDRI_KEY_MAP: Record<HdriPresetId, keyof TranslationDict> = {
  studio: 'hdri_studio',
  daylight: 'hdri_daylight',
  warm: 'hdri_warm',
};

const TD_MODE_KEY_MAP: Record<TdMode, keyof TranslationDict> = {
  off: 'tdModeOff',
  normal_pla: 'tdModeNormal',
  translucent_pla: 'tdModeTranslucent',
  custom: 'tdModeCustom',
};

interface PendingWorkerRequest {
  kind: 'single' | 'assembly';
  sessionId?: string;
  resolve: (value: unknown) => void;
  reject: (err: Error) => void;
}

interface AssemblyPlateResult {
  payload: AssemblyPlatePayload;
  objects: ParsedPlateObject[];
}

interface ActiveAssemblySession {
  config: AssemblySessionConfig;
  sessionId: string;
  totalPlates: number;
  /** beginAssemblySession 时的 loadSeq，用于 commit 防竞态校验 */
  startSeq: number;
  abortCtrl: AbortController;
  plates: Map<number, AssemblyPlateResult>;
  tasks: Set<Promise<void>>;
  inFlightPlates: Set<number>;
  workerRequestIds: Set<number>;
  modelXml: string | null;
  settingsXml: string | null;
  metadataTask: Promise<void> | null;
  cancelled: boolean;
}

function formatPathTraceClock(ms: number): string {
  const safeMs = Number.isFinite(ms) ? Math.max(0, ms) : 0;
  if (safeMs < 60_000) return `${(safeMs / 1000).toFixed(1)} s`;
  const totalSeconds = Math.round(safeMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes} 分 ${String(seconds).padStart(2, '0')} 秒`;
}

function formatPathTraceRemaining(ms: number | null): string {
  if (ms === null || !Number.isFinite(ms)) return '计算中…';
  if (ms <= 0) return '0.0 s';
  return formatPathTraceClock(ms);
}

function formatPathTraceError(err: unknown): string {
  const raw = (err instanceof Error ? err.message : String(err)).replace(/\s+/g, ' ').trim();
  if (
    raw.includes('模型过于复杂') ||
    raw.includes('没有可进行路径追踪') ||
    raw.includes('光追内存')
  ) {
    return raw;
  }
  const lower = raw.toLowerCase();
  let guidance: string;
  if (/context.*lost|上下文.*丢失/.test(lower)) {
    guidance =
      'WebGL2 渲染上下文丢失，可能是显存不足或显卡驱动超时。请关闭其他占用显卡的页面，并降低采样数或模型复杂度后重试。';
  } else if (/worker|线程未能/.test(lower)) {
    guidance =
      '光追加速结构线程未能启动或意外中止。请刷新页面后重试；若仍失败，请确认当前环境未禁用 Web Worker，并降低模型复杂度。';
  } else if (/allocation|array buffer|out of memory|内存不足|too large/.test(lower)) {
    guidance =
      '光追临时几何或显存分配失败，模型数据量可能超出当前设备承载能力。请关闭“显示全部结构”、减少装配物体或使用更轻量的模型后重试。';
  } else if (/bvh|加速结构/.test(lower)) {
    guidance =
      '光追加速结构（BVH）构建失败，可能是模型面数过多或显存不足。请降低模型复杂度后重试。';
  } else {
    guidance =
      '光追渲染无法继续，可能是显存不足、驱动超时或模型过于复杂。请降低采样数或更换更轻量的模型后重试。';
  }
  return raw ? `${guidance}（详情：${raw.slice(0, 240)}）` : guidance;
}

class App {
  private root: HTMLElement;
  private locale: LocaleId;
  private settings: RenderSettings = { ...DEFAULT_SETTINGS };
  private worker: Worker;
  private parseRequestId = 0;
  private loadSeq = 0;
  private sceneCtrl!: SceneController;
  private currentResult: RenderResult | null = null;
  private currentFilamentColors: string[] = [];
  private defaultBaseTds: number[] = [];
  private lastStats: ViewportStats | null = null;
  private currentFileName = '';
  private currentLayerCount = 0;
  private isRendering = false;
  private isLoadingModel = false;
  private hostActive = true;
  private ptEnabled = false;
  private ptSpp = 64;
  private ptDenoiseEnabled = true;
  /** Diagnostic mode captured when the current/last path-trace run started ('off' in production). */
  private ptDiagModeAtStart: PathTraceDiagMode = 'off';
  private ptDiagSelect!: HTMLSelectElement;
  private ptDiagUnsubscribe: (() => void) | null = null;
  private renderLongSide = 1920;
  private ptState: 'idle' | 'preparing' | 'sampling' | 'finishing' | 'error' = 'idle';
  private ptRunId = 0;
  private ptSession: PathTracingSession | null = null;
  private ptBaseline: { beforeDataUrl: string; width: number; height: number } | null = null;
  private ptStartSettings: RenderSettings | null = null;
  private ptTargetSpp = 32;
  private ptActualSpp = 0;
  private ptFinishElapsedMs = 0;
  private ptUsedFallbackHdri = false;
  private ptFinishTimer: number | null = null;
  private ptPreflightResolver: ((proceed: boolean) => void) | null = null;
  private ptPreflightInfo: {
    width: number;
    height: number;
    targetSpp: number;
    memoryUsedBytes: number;
    memoryTotalBytes: number;
    memoryRatio: number;
    vram: VramTelemetry | null;
    vramPeakRatio: number | null;
  } | null = null;
  private vramStatus: VramTelemetry | null = null;
  private vramPollTimer: number | null = null;
  private ptPreflightBusy = false;
  private viewerMode: 'view' | 'compare' = 'view';
  private compareSplitPct = 50;
  private viewerNatW = 1280;
  private viewerNatH = 720;
  private viewerFitZoom = 1;
  private viewerZoom = 1;
  private viewerPanX = 0;
  private viewerPanY = 0;
  private spaceKeyDown = false;
  private sidebarCollapsed = false;
  private disposed = false;
  private isEmbedded = false;
  private pendingMeta: GRenderMeta | null = null;
  private fetchAbortCtrl: AbortController | null = null;
  private windowAbortCtrl = new AbortController();
  private pendingWorkerRequests = new Map<number, PendingWorkerRequest>();
  private activeAssemblySession: ActiveAssemblySession | null = null;
  private errorToastTimer: number | null = null;

  // Scratch math objects for ViewCube synchronization
  private vcRotMat = new THREE.Matrix4();
  private vcInvQuat = new THREE.Quaternion();
  private vcVec = new THREE.Vector3();
  private lastVcQuat = new THREE.Quaternion(NaN, NaN, NaN, NaN);
  private vcTriadReady = false;
  private vcAxes: Array<{
    label: string;
    dx: number;
    dy: number;
    dz: number;
    line: SVGLineElement;
    text: SVGTextElement;
    px: number;
    py: number;
    depth: number;
  }> = [];
  private vcOriginDot: SVGCircleElement | null = null;
  private vcLastOrder = '';

  // Throttled slider state
  private tdSliderTimer: number | null = null;
  private pendingTdPatch: Partial<RenderSettings> | null = null;
  private lightSliderRaf = 0;
  private pendingLightPatch: Partial<RenderSettings> | null = null;

  // DOM refs
  private appShell!: HTMLElement;
  private filePillText!: HTMLElement;
  private swatchesEl!: HTMLElement;
  private hudEl!: HTMLElement;
  private loadingPill!: HTMLElement;
  private loadingText!: HTMLElement;
  private errorToast!: HTMLElement;
  private emptyStateEl!: HTMLElement;
  private togglePanelBtn!: HTMLButtonElement;
  private renderBtn!: HTMLButtonElement;
  private renderBtnText!: HTMLElement;
  private ptEnabledChk!: HTMLInputElement;
  private ptDenoiseChk!: HTMLInputElement;
  private ptSppSelect!: HTMLSelectElement;
  private ptResSelect!: HTMLSelectElement;
  private ptBackdrop!: HTMLElement;
  private ptPreflightBackdrop!: HTMLElement;
  private ptPreflightTitleEl!: HTMLElement;
  private ptPreflightMessageEl!: HTMLElement;
  private ptPreflightDetailEl!: HTMLElement;
  private ptPreflightContinueBtn!: HTMLButtonElement;
  private ptPreflightCancelBtn!: HTMLButtonElement;
  private ptModal!: HTMLElement;
  private ptCloseBtn!: HTMLButtonElement;
  private ptDisplayCanvas!: HTMLCanvasElement;
  private ptPlaceholder!: HTMLElement;
  private ptPlaceholderTitle!: HTMLElement;
  private ptPlaceholderDetail!: HTMLElement;
  private ptStageEl!: HTMLElement;
  private ptPausedBadge!: HTMLElement;
  private ptProgressTrack!: HTMLElement;
  private ptProgressFill!: HTMLElement;
  private ptSppVal!: HTMLElement;
  private ptMemVal!: HTMLElement;
  private ptMemPct!: HTMLElement;
  private ptMemRow!: HTMLElement;
  private ptMemTrack!: HTMLElement;
  private ptMemFill!: HTMLElement;
  private ptVramLive!: HTMLElement;
  private ptMemEstimate!: HTMLElement;
  private ptVramAdapter!: HTMLElement;
  private ptVramProgram!: HTMLElement;
  private ptVramOthers!: HTMLElement;
  private ptVramRemaining!: HTMLElement;
  private ptVramProgramFill!: HTMLElement;
  private ptVramOtherFill!: HTMLElement;
  private ptVramSub!: HTMLElement;
  private ptElapsedVal!: HTMLElement;
  private ptRemainingVal!: HTMLElement;
  private ptStopViewBtn!: HTMLButtonElement;
  private ptErrorEl!: HTMLElement;
  private fallbackWarnEl!: HTMLElement;
  private dropOverlay!: HTMLElement;
  private fileInput!: HTMLInputElement;
  private viewCubeEl!: HTMLElement;
  private vcTriadGroup!: SVGGElement;
  private modalBackdrop!: HTMLElement;
  private modalTitleEl!: HTMLElement;
  private modalMeta!: HTMLElement;
  private modeViewBtn!: HTMLButtonElement;
  private modeCompareBtn!: HTMLButtonElement;
  private compareStage!: HTMLElement;
  private compareWrap!: HTMLElement;
  private compareBeforeWrap!: HTMLElement;
  private compareBeforeImg!: HTMLImageElement;
  private compareAfterImg!: HTMLImageElement;
  private compareDivider!: HTMLElement;
  private compareLeftBadge!: HTMLElement;
  private compareRightBadge!: HTMLElement;
  private compareHintPill!: HTMLElement;
  private zoomPctText!: HTMLElement;
  private tdFilamentList!: HTMLElement;

  constructor(root: HTMLElement, initialLocale: LocaleId) {
    this.root = root;
    this.locale = initialLocale;
    const params = new URLSearchParams(window.location.search);
    // Path-trace diagnostics (default off): window.GRenderDiag + optional ?ptDiag=<mode>.
    installPathTraceDiagnostics();
    this.isEmbedded = params.get('embedded') === '1';
    const emptyParam = params.get('empty') === '1';
    const gcodeUrl = params.get('gcode');
    const metaUrl = params.get('meta');

    this.worker = new Worker(new URL('./workers/gcodeParser.worker.ts', import.meta.url), {
      type: 'module',
    });
    this.worker.onmessage = (
      ev: MessageEvent<WorkerParseResponse | WorkerParseAssemblyPlateResponse | WorkerParseError>
    ) => {
      if (this.disposed) return;
      const msg = ev.data;
      const pending = this.pendingWorkerRequests.get(msg.id);
      if (!pending) return;
      this.pendingWorkerRequests.delete(msg.id);
      if (pending.sessionId) {
        const session = this.activeAssemblySession;
        if (session && session.sessionId === pending.sessionId) {
          session.workerRequestIds.delete(msg.id);
        }
      }
      if (!msg.ok) {
        if (pending.kind === 'single') {
          this.setLoading(false);
          this.showError(this.tr('errParseFailed', { error: msg.error }));
          this.enterEmptyState();
        }
        pending.reject(new Error(msg.error));
        return;
      }
      if (pending.kind === 'assembly') {
        if ('objects' in msg) {
          pending.resolve(msg.objects);
        } else {
          pending.reject(new Error('Unexpected worker response for assembly parse'));
        }
        return;
      }
      if (!('data' in msg)) {
        pending.reject(new Error('Unexpected worker response for single parse'));
        return;
      }
      this.setLoading(false);
      this.onParsed(msg.data);
      pending.resolve(msg.data);
    };
    this.worker.onerror = (err) => {
      if (this.disposed) return;
      this.setLoading(false);
      console.error('Worker error:', err);
      const errMsg = err.message || this.tr('errWorkerFailed');
      this.showError(errMsg);
      this.cancelActiveAssembly('Worker error');
      this.rejectAllPendingWorkerRequests(new Error(errMsg));
      this.enterEmptyState();
    };

    this.buildDOM();
    this.initViewCubeTriad();
    this.bindEvents();
    this.applyLocale(this.locale);

    const viewport = this.root.querySelector<HTMLElement>('#viewport')!;
    this.sceneCtrl = new SceneController(viewport, this.settings, (stats) => {
      this.updateHud(stats);
    });
    this.sceneCtrl.setCameraChangeListener((quat) => {
      this.syncViewCube(quat);
    });

    this.registerBridge();

    if (gcodeUrl && !emptyParam) {
      this.enterEmptyState();
      void this.loadFromUrls(gcodeUrl, metaUrl ?? undefined).catch((err) => {
        console.error('Initial gcode load failed:', err);
      });
    } else if (this.isEmbedded || emptyParam) {
      this.enterEmptyState();
    } else {
      // Standalone web mode: load built-in multi-color sample model on startup
      this.loadSampleModel();
    }
  }

  private tr(key: keyof TranslationDict, vars?: Record<string, string | number>): string {
    return t(this.locale, key, vars);
  }

  private viewLabel(preset: ViewingDistancePreset): string {
    return preset === 'free' ? this.tr('view_free') : FIXED_VIEW_LABELS[preset];
  }

  private buildDOM() {
    this.root.innerHTML = `
      <div class="app-shell">
        <div id="viewport" class="viewport"></div>

        <header class="topbar">
          <div class="brand">
            <div class="brand-logo">G</div>
            <div class="brand-title">GRender</div>
            <div class="file-pill" data-i18n-title="currentModelTitle" title="">
              <div id="swatches" class="swatches"></div>
              <span id="fileNameText"></span>
            </div>
            <span id="simDisclaimer" class="sim-disclaimer" data-i18n="simDisclaimer" data-i18n-title="simDisclaimer"></span>
          </div>

          <div class="topbar-actions">
            <button id="togglePanelBtn" class="btn" type="button"></button>
            <button id="sampleBtn" class="btn" type="button" data-i18n="sampleModel"></button>
            <button id="openFileBtn" class="btn" type="button" data-i18n="openGcode"></button>
            <button id="resetCamBtn" class="btn" type="button" data-i18n="resetView"></button>
            <div class="pt-topbar-controls" id="ptTopbarControls">
              <label class="pt-toggle" for="ptEnabledChk" title="逐帧路径追踪，耗时较长，推荐独显">
                <input id="ptEnabledChk" type="checkbox" role="switch" aria-checked="false" />
                <span class="pt-toggle-track" aria-hidden="true"><span class="pt-toggle-thumb"></span></span>
                <span class="pt-toggle-text">光追</span>
              </label>
              <select id="ptResSelect" class="pt-spp-select pt-res-select" aria-label="渲染分辨率" title="输出长边分档：低 1K(1024) / 中 2K(1920) / 高 4K(3840) / 豪华 5K(5120)。分辨率越高像素越多、光追越慢，建议高/豪华档配合较低 SPP。">
                <option value="1024">低 · 1K</option>
                <option value="1920" selected>中 · 2K</option>
                <option value="3840">高 · 4K</option>
                <option value="5120">豪华 · 5K</option>
              </select>
              <select id="ptSppSelect" class="pt-spp-select" aria-label="光追采样数" title="光追采样数（SPP）">
                <option value="16">16 SPP</option>
                <option value="32">32 SPP</option>
                <option value="64" selected>64 SPP</option>
                <option value="128">128 SPP</option>
              </select>
              <label class="pt-denoise-toggle" for="ptDenoiseChk" title="保细节降噪（默认开启）：线性 HDR 下 Albedo 解调，法线 / 线性深度 / 区域掩码 / 亮度引导的 À-trous 小波，仅清洗光照噪点，不模糊 0.08mm 层纹与多色条纹。"">
                <input id="ptDenoiseChk" type="checkbox" checked />
                <span>保细节降噪</span>
              </label>
              <select id="ptDiagSelect" class="pt-spp-select pt-diag-select" aria-label="光追诊断模式" title="光追诊断（仅排查用，默认关闭）：每档只改变一个变量，用于在近景下截图对比。需在点击渲染前选择。" ${isPathTraceDiagUiRequested() ? '' : 'hidden'}>
                ${PATH_TRACE_DIAG_MODES.map((m) => `<option value="${m}">PT诊断 · ${PATH_TRACE_DIAG_LABELS[m]}</option>`).join('')}
              </select>
            </div>
            <button id="renderBtn" class="btn btn-primary topbar-render-btn" type="button" data-i18n-title="renderHint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
              <span id="renderBtnText"></span>
            </button>
            <input id="fileInput" type="file" accept=".gcode,.gco,.g,text/plain" hidden />
          </div>
        </header>

        <aside id="sidebar" class="sidebar">
          <div class="sidebar-tabs" role="tablist">
            <button class="sidebar-tab-btn active" data-tab="material" data-i18n="tabMaterial" type="button"></button>
            <button class="sidebar-tab-btn" data-tab="lighting" data-i18n="tabLighting" type="button"></button>
            <button class="sidebar-tab-btn" data-tab="surface" data-i18n="tabSurface" type="button"></button>
            <button class="sidebar-tab-btn" data-tab="view" data-i18n="tabView" type="button"></button>
          </div>

          <div class="sidebar-body">
            <div class="tab-pane active" data-tab-pane="material">
              <div class="section">
                <div class="section-title"><span data-i18n="secMaterial"></span></div>
                <div id="materialBtns" style="display:flex;flex-direction:column;gap:8px;">
                  ${MATERIAL_GROUPS.map(
                    (grp) => `
                    <div class="mat-group">
                      <div class="mat-group-label" data-i18n="${grp.titleKey}"></div>
                      <div class="seg-grid">
                        ${grp.ids
                          .map(
                            (id) =>
                              `<button class="seg-btn ${id === this.settings.materialPreset ? 'active' : ''}" data-mat="${id}" data-i18n="${MATERIAL_KEY_MAP[id]}" type="button"></button>`
                          )
                          .join('')}
                      </div>
                    </div>`
                  ).join('')}
                </div>

                <div class="td-box">
                  <div class="slider-head">
                    <span data-i18n="tdTitle"></span>
                    <strong id="tdModeLabel"></strong>
                  </div>
                  <div id="tdModeBtns" class="td-presets">
                    <button class="chip-btn" data-tdmode="off" data-i18n="tdBtnOff" type="button"></button>
                    <button class="chip-btn active" data-tdmode="normal_pla" data-i18n="tdBtnNormal" type="button"></button>
                    <button class="chip-btn" data-tdmode="translucent_pla" data-i18n="tdBtnTranslucent" type="button"></button>
                  </div>
                  <details class="td-details">
                    <summary data-i18n="tdFineTuneSummary"></summary>
                    <div id="tdFilamentList" class="td-filament-list"></div>
                  </details>
                  <details class="td-details">
                    <summary data-i18n="advancedOpticsSummary"></summary>
                    <div class="slider-row" style="margin-top:8px;">
                      <div class="slider-head">
                        <span data-i18n="tdCouplingScale"></span>
                        <strong id="tdCouplingVal">${Math.round(this.settings.tdCouplingScale * 100)}%</strong>
                      </div>
                      <input id="tdCouplingSlider" type="range" min="0" max="250" step="5" value="${Math.round(this.settings.tdCouplingScale * 100)}" />
                    </div>
                  </details>
                  <p class="hint-text" data-i18n="tdHint"></p>
                </div>
              </div>
            </div>

            <div class="tab-pane" data-tab-pane="lighting">
              <div class="section">
                <div class="section-title"><span data-i18n="secHdri"></span></div>
                <div id="hdriBtns" class="seg-grid seg-grid-3">
                  ${(['studio', 'daylight', 'warm'] as HdriPresetId[])
                    .map(
                      (id) =>
                        `<button class="seg-btn ${id === this.settings.hdriPreset ? 'active' : ''}" data-hdri="${id}" data-i18n="${HDRI_KEY_MAP[id]}" type="button"></button>`
                    )
                    .join('')}
                </div>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="hdriRotation"></span>
                    <strong id="hdriRotVal">${this.settings.hdriRotationDeg}°</strong>
                  </div>
                  <input id="hdriRotSlider" type="range" min="0" max="360" value="${this.settings.hdriRotationDeg}" />
                </div>
                <label class="toggle-row">
                  <span data-i18n="showHdriBg"></span>
                  <input id="hdriBgChk" type="checkbox" />
                </label>
                <label class="toggle-row">
                  <span data-i18n="liveRealisticPreview"></span>
                  <input id="livePhotoChk" type="checkbox" ${this.settings.liveRealisticPreview ? 'checked' : ''} />
                </label>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="exposure"></span>
                    <strong id="exposureVal">${this.settings.exposure.toFixed(2)}</strong>
                  </div>
                  <input id="exposureSlider" type="range" min="50" max="150" step="2" value="${Math.round(this.settings.exposure * 100)}" />
                </div>
                <div id="fallbackWarn" class="warn-pill" style="display:none" data-i18n="hdriFallbackWarn"></div>
              </div>

              <div class="section">
                <div class="section-title"><span data-i18n="secKeyLight"></span></div>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="keyLightAzimuth"></span>
                    <strong id="azVal">${this.settings.keyLightAzimuthDeg}°</strong>
                  </div>
                  <input id="azSlider" type="range" min="0" max="360" value="${this.settings.keyLightAzimuthDeg}" />
                </div>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="keyLightElevation"></span>
                    <strong id="elVal">${this.settings.keyLightElevationDeg}°</strong>
                  </div>
                  <input id="elSlider" type="range" min="10" max="75" value="${this.settings.keyLightElevationDeg}" />
                </div>
              </div>
            </div>

            <div class="tab-pane" data-tab-pane="surface">
              <div class="section">
                <div class="section-title"><span data-i18n="secStructure"></span></div>
                <label class="toggle-row">
                  <span data-i18n="showAllStructures"></span>
                  <input id="showAllChk" type="checkbox" />
                </label>
                <p class="hint-text" data-i18n="showAllStructuresHint"></p>
              </div>

              <div class="section">
                <div class="section-title"><span data-i18n="secDefects"></span></div>
                <label class="toggle-row">
                  <span data-i18n="microJitter"></span>
                  <input id="microJitterChk" type="checkbox" checked />
                </label>
                <label class="toggle-row">
                  <span data-i18n="zSeam"></span>
                  <input id="zSeamChk" type="checkbox" checked />
                </label>
                <label class="toggle-row">
                  <span data-i18n="gtaoOnRender"></span>
                  <input id="gtaoChk" type="checkbox" checked />
                </label>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="flowGloss"></span>
                    <strong id="flowGlossVal">${Math.round(this.settings.flowGlossStrength * 100)}%</strong>
                  </div>
                  <input id="flowGlossSlider" type="range" min="0" max="100" value="${Math.round(this.settings.flowGlossStrength * 100)}" />
                </div>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="grooveAo"></span>
                    <strong id="grooveAoVal">${Math.round(this.settings.grooveAoStrength * 100)}%</strong>
                  </div>
                  <input id="grooveAoSlider" type="range" min="0" max="150" value="${Math.round(this.settings.grooveAoStrength * 100)}" />
                </div>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="cavityBounceStrength"></span>
                    <strong id="cavityBounceVal">${Math.round(this.settings.cavityBounceStrength * 100)}%</strong>
                  </div>
                  <input id="cavityBounceSlider" type="range" min="0" max="150" step="5" value="${Math.round(this.settings.cavityBounceStrength * 100)}" />
                </div>
              </div>
            </div>

            <div class="tab-pane" data-tab-pane="view">
              <div class="section">
                <div class="section-title"><span data-i18n="secViewing"></span></div>
                <div id="viewBtns" class="seg-grid seg-grid-4">
                  ${(['free', '30cm', '50cm', '1m'] as ViewingDistancePreset[])
                    .map(
                      (id) =>
                        `<button class="seg-btn ${id === this.settings.viewingDistance ? 'active' : ''}" data-view="${id}" type="button">${this.viewLabel(id)}</button>`
                    )
                    .join('')}
                </div>
                <div class="ppi-row">
                  <span class="hint-text" data-i18n="screenPpi"></span>
                  <div class="ppi-presets">
                    <button class="chip-btn" data-ppi="96" type="button">96</button>
                    <button class="chip-btn active" data-ppi="110" type="button">110</button>
                    <button class="chip-btn" data-ppi="163" type="button">163</button>
                    <button class="chip-btn" data-ppi="220" type="button">220</button>
                  </div>
                  <input id="ppiInput" class="ppi-input" type="number" min="60" max="400" value="${this.settings.ppi}" />
                </div>
                <p class="hint-text" data-i18n="viewingHint"></p>
              </div>
            </div>
          </div>
        </aside>

        <div id="viewcubeDock" class="viewcube-dock">
          <div class="viewcube-stage">
            <div id="viewcubeCube" class="viewcube-cube">
              <button class="vc-face vc-front" data-vc="front" data-i18n="vcFront" type="button"></button>
              <button class="vc-face vc-back" data-vc="back" data-i18n="vcBack" type="button"></button>
              <button class="vc-face vc-right" data-vc="right" data-i18n="vcRight" type="button"></button>
              <button class="vc-face vc-left" data-vc="left" data-i18n="vcLeft" type="button"></button>
              <button class="vc-face vc-top" data-vc="top" data-i18n="vcTop" type="button"></button>
              <button class="vc-face vc-bottom" data-vc="bottom" data-i18n="vcBottom" type="button"></button>
            </div>
          </div>
          <div class="viewcube-side">
            <button id="vcIsoBtn" class="vc-iso-btn" data-i18n-title="vcIsoTitle" type="button">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5"></path>
                <path d="M2 12l10 5 10-5"></path>
              </svg>
            </button>
            <svg class="vc-triad" viewBox="0 0 44 44" aria-hidden="true">
              <g id="vcTriadGroup"></g>
            </svg>
          </div>
        </div>

        <div id="hud" class="hud"></div>

        <div id="loadingPill" class="loading-pill">
          <span id="loadingText"></span>
        </div>

        <div id="errorToast" class="error-toast" role="alert"></div>

        <div id="emptyState" class="empty-state">
          <div class="empty-card">
            <h2 data-i18n="emptyTitle"></h2>
            <p data-i18n="emptySubtitle"></p>
          </div>
        </div>

        <div id="dropOverlay" class="drop-overlay">
          <div class="drop-box">
            <h2 data-i18n="dropTitle"></h2>
            <p data-i18n="dropSubtitle"></p>
          </div>
        </div>

        <div id="modalBackdrop" class="modal-backdrop">
          <div class="modal">
            <div class="modal-head">
              <div>
                <div id="modalTitle" class="modal-title" data-i18n="modalTitle"></div>
                <div id="modalMeta" class="modal-meta"></div>
              </div>
              <div class="modal-actions">
                <div class="modal-mode-switch">
                  <button id="modeViewBtn" class="modal-mode-btn active" type="button" data-i18n="modalModeView"></button>
                  <button id="modeCompareBtn" class="modal-mode-btn" type="button" data-i18n="modalModeCompare"></button>
                </div>
                <button id="downloadPngBtn" class="btn btn-primary" type="button" data-i18n="exportPngBtn"></button>
                <button id="closeModalBtn" class="btn" type="button" data-i18n="closeBtn"></button>
              </div>
            </div>
            <div id="compareStage" class="compare-stage">
              <div id="compareWrap" class="compare-wrap">
                <img id="compareAfterImg" data-i18n-alt="altAfterView" alt="" />
                <div id="compareBeforeWrap" class="compare-before">
                  <img id="compareBeforeImg" data-i18n-alt="altBeforeView" alt="" />
                </div>
                <div id="compareDivider" class="compare-divider" style="left: 50%">
                  <div class="compare-handle">⇄</div>
                </div>
              </div>
              <div id="compareLeftBadge" class="compare-badge left"></div>
              <div id="compareRightBadge" class="compare-badge right"></div>
              <div id="compareHintPill" class="compare-pan-hint" data-i18n="comparePanHint"></div>
              <div class="viewer-zoom-bar">
                <button id="zoomOutBtn" class="zoom-bar-btn" type="button" data-i18n-title="zoomOutTitle">−</button>
                <span id="zoomPctText" class="zoom-pct-label">100%</span>
                <button id="zoomInBtn" class="zoom-bar-btn" type="button" data-i18n-title="zoomInTitle">+</button>
                <button id="zoom100Btn" class="zoom-bar-btn" type="button" data-i18n="zoomOriginal"></button>
                <button id="zoomFitBtn" class="zoom-bar-btn" type="button" data-i18n="zoomFit"></button>
              </div>
            </div>
          </div>
        </div>

        <div id="ptBackdrop" class="pt-backdrop" aria-hidden="true">
          <div id="ptModal" class="pt-modal" role="dialog" aria-modal="true" aria-labelledby="ptTitle" tabindex="-1">
            <div class="pt-head">
              <div class="pt-head-main">
                <div id="ptTitle" class="pt-title">离线路径追踪（光追）渲染</div>
                <div class="pt-subtitle">逐帧路径追踪，耗时较长，推荐独显 · 渲染期间当前视角与参数已锁定</div>
              </div>
              <button id="ptCloseBtn" class="pt-close-btn" type="button" aria-label="关闭并取消光追渲染" title="关闭并取消 (Esc)">×</button>
            </div>
            <div class="pt-canvas-stage">
              <canvas id="ptCanvas" class="pt-canvas" width="1280" height="720" aria-label="光追渐进渲染画面"></canvas>
              <div id="ptPlaceholder" class="pt-placeholder">
                <div class="pt-spinner" aria-hidden="true"></div>
                <div id="ptPlaceholderTitle" class="pt-placeholder-title">正在构建光追加速结构…</div>
                <div id="ptPlaceholderDetail" class="pt-placeholder-detail">正在准备光追场景与加速结构，请稍候。</div>
              </div>
            </div>
            <div class="pt-panel">
              <div class="pt-status-row">
                <div class="pt-status-main">
                  <span class="pt-status-dot" aria-hidden="true"></span>
                  <strong id="ptStage">正在构建光追加速结构…</strong>
                  <span id="ptPausedBadge" class="pt-paused-badge" hidden>已暂停</span>
                </div>
                <div class="pt-time-inline">
                  <span>已耗时 <strong id="ptElapsedVal">0.0 s</strong></span>
                  <span class="pt-time-sep">·</span>
                  <span>预计剩余时间 <strong id="ptRemainingVal">计算中…</strong></span>
                </div>
              </div>
              <div class="pt-progress-row">
                <div id="ptProgressTrack" class="pt-progress-track" role="progressbar" aria-label="光追采样进度" aria-valuemin="0" aria-valuemax="32" aria-valuenow="0">
                  <div id="ptProgressFill" class="pt-progress-fill" style="width: 0%"></div>
                </div>
                <div class="pt-spp-value">当前 SPP <strong id="ptSppVal">0 / 32</strong></div>
              </div>
              <div class="pt-memory-row">
                <div id="ptVramLive" class="pt-vram-live" hidden>
                  <div class="pt-memory-head">
                    <span class="pt-memory-label" title="系统实测显存（专用显存 + 共享 GPU 内存），来自 Windows GPU 内存计数器。本程序包含宿主进程及其 WebView2 子进程；其他软件为其余进程占用。">显存占用（系统实测）</span>
                    <span id="ptVramAdapter" class="pt-vram-adapter"></span>
                  </div>
                  <div class="pt-vram-metrics">
                    <div class="pt-vram-metric pt-vram-program"><span>本程序占用</span><strong id="ptVramProgram">--</strong></div>
                    <div class="pt-vram-metric pt-vram-others"><span>其他软件占用</span><strong id="ptVramOthers">--</strong></div>
                    <div class="pt-vram-metric pt-vram-remaining"><span>剩余显存</span><strong id="ptVramRemaining">--</strong></div>
                  </div>
                  <div id="ptVramBar" class="pt-vram-bar" role="img" aria-label="显存占用分布：本程序、其他软件、剩余显存">
                    <div id="ptVramProgramFill" class="pt-vram-fill pt-vram-fill-program"></div>
                    <div id="ptVramOtherFill" class="pt-vram-fill pt-vram-fill-other"></div>
                  </div>
                  <div id="ptVramSub" class="pt-vram-sub"></div>
                </div>
                <div id="ptMemEstimate" class="pt-memory-estimate">
                  <div class="pt-memory-head">
                    <span id="ptMemLabel" class="pt-memory-label" title="当前环境未提供系统显存遥测；按展开几何、BVH 暂存和属性显存估算本程序峰值，总量取浏览器可用内存上限。检测阈值 90%，渲染停止阈值 92%。">显存占用（估算）</span>
                    <span class="pt-memory-value"><strong id="ptMemVal">准备中…</strong><span id="ptMemPct" class="pt-memory-pct">--</span></span>
                  </div>
                  <div id="ptMemTrack" class="pt-memory-track" role="progressbar" aria-label="光追显存估算与浏览器预算" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                    <div id="ptMemFill" class="pt-memory-fill" style="width: 0%"></div>
                  </div>
                </div>
              </div>
              <div class="pt-footer-row">
                <div class="pt-note">仅渲染模型紧框透明底区域（无背景/无桌面），分块渐进采样，界面保持响应。点击右上角 × 或按 Esc 将立即取消采样并返回，不进入图片查看器。</div>
                <button id="ptStopViewBtn" class="btn pt-stop-btn" type="button" disabled>停止并查看当前结果</button>
              </div>
              <div id="ptError" class="pt-error" role="alert" hidden></div>
            </div>
          </div>
        </div>

        <div id="ptPreflightBackdrop" class="pt-preflight-backdrop" aria-hidden="true" hidden>
          <div class="pt-preflight-dialog" role="alertdialog" aria-modal="true" aria-labelledby="ptPreflightTitle" aria-describedby="ptPreflightMessage ptPreflightDetail">
            <div class="pt-preflight-icon" aria-hidden="true">!</div>
            <div class="pt-preflight-body">
              <div id="ptPreflightTitle" class="pt-preflight-title"></div>
              <p id="ptPreflightMessage" class="pt-preflight-message"></p>
              <p id="ptPreflightDetail" class="pt-preflight-detail"></p>
              <div class="pt-preflight-actions">
                <button id="ptPreflightCancelBtn" class="btn pt-preflight-cancel" type="button"></button>
                <button id="ptPreflightContinueBtn" class="btn pt-preflight-continue" type="button"></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.appShell = this.root.querySelector('.app-shell')!;
    this.filePillText = this.root.querySelector('#fileNameText')!;
    this.swatchesEl = this.root.querySelector('#swatches')!;
    this.hudEl = this.root.querySelector('#hud')!;
    this.loadingPill = this.root.querySelector('#loadingPill')!;
    this.loadingText = this.root.querySelector('#loadingText')!;
    this.errorToast = this.root.querySelector('#errorToast')!;
    this.emptyStateEl = this.root.querySelector('#emptyState')!;
    this.togglePanelBtn = this.root.querySelector('#togglePanelBtn')!;
    this.renderBtn = this.root.querySelector('#renderBtn')!;
    this.renderBtnText = this.root.querySelector('#renderBtnText')!;
    this.ptEnabledChk = this.root.querySelector('#ptEnabledChk')!;
    this.ptDenoiseChk = this.root.querySelector('#ptDenoiseChk')!;
    this.ptDiagSelect = this.root.querySelector('#ptDiagSelect')!;
    this.ptSppSelect = this.root.querySelector('#ptSppSelect')!;
    this.ptResSelect = this.root.querySelector('#ptResSelect')!;
    this.ptBackdrop = this.root.querySelector('#ptBackdrop')!;
    this.ptPreflightBackdrop = this.root.querySelector('#ptPreflightBackdrop')!;
    this.ptPreflightTitleEl = this.root.querySelector('#ptPreflightTitle')!;
    this.ptPreflightMessageEl = this.root.querySelector('#ptPreflightMessage')!;
    this.ptPreflightDetailEl = this.root.querySelector('#ptPreflightDetail')!;
    this.ptPreflightContinueBtn = this.root.querySelector('#ptPreflightContinueBtn')!;
    this.ptPreflightCancelBtn = this.root.querySelector('#ptPreflightCancelBtn')!;
    this.ptModal = this.root.querySelector('#ptModal')!;
    this.ptCloseBtn = this.root.querySelector('#ptCloseBtn')!;
    this.ptDisplayCanvas = this.root.querySelector('#ptCanvas')!;
    this.ptPlaceholder = this.root.querySelector('#ptPlaceholder')!;
    this.ptPlaceholderTitle = this.root.querySelector('#ptPlaceholderTitle')!;
    this.ptPlaceholderDetail = this.root.querySelector('#ptPlaceholderDetail')!;
    this.ptStageEl = this.root.querySelector('#ptStage')!;
    this.ptPausedBadge = this.root.querySelector('#ptPausedBadge')!;
    this.ptProgressTrack = this.root.querySelector('#ptProgressTrack')!;
    this.ptProgressFill = this.root.querySelector('#ptProgressFill')!;
    this.ptSppVal = this.root.querySelector('#ptSppVal')!;
    this.ptMemVal = this.root.querySelector('#ptMemVal')!;
    this.ptMemPct = this.root.querySelector('#ptMemPct')!;
    this.ptMemRow = this.root.querySelector('.pt-memory-row')!;
    this.ptMemTrack = this.root.querySelector('#ptMemTrack')!;
    this.ptMemFill = this.root.querySelector('#ptMemFill')!;
    this.ptVramLive = this.root.querySelector('#ptVramLive')!;
    this.ptMemEstimate = this.root.querySelector('#ptMemEstimate')!;
    this.ptVramAdapter = this.root.querySelector('#ptVramAdapter')!;
    this.ptVramProgram = this.root.querySelector('#ptVramProgram')!;
    this.ptVramOthers = this.root.querySelector('#ptVramOthers')!;
    this.ptVramRemaining = this.root.querySelector('#ptVramRemaining')!;
    this.ptVramProgramFill = this.root.querySelector('#ptVramProgramFill')!;
    this.ptVramOtherFill = this.root.querySelector('#ptVramOtherFill')!;
    this.ptVramSub = this.root.querySelector('#ptVramSub')!;
    this.ptElapsedVal = this.root.querySelector('#ptElapsedVal')!;
    this.ptRemainingVal = this.root.querySelector('#ptRemainingVal')!;
    this.ptStopViewBtn = this.root.querySelector('#ptStopViewBtn')!;
    this.ptErrorEl = this.root.querySelector('#ptError')!;
    this.fallbackWarnEl = this.root.querySelector('#fallbackWarn')!;
    this.dropOverlay = this.root.querySelector('#dropOverlay')!;
    this.fileInput = this.root.querySelector('#fileInput')!;
    this.viewCubeEl = this.root.querySelector('#viewcubeCube')!;
    this.vcTriadGroup = this.root.querySelector<SVGGElement>('#vcTriadGroup')!;
    this.modalBackdrop = this.root.querySelector('#modalBackdrop')!;
    this.modalTitleEl = this.root.querySelector('#modalTitle')!;
    this.modalMeta = this.root.querySelector('#modalMeta')!;
    this.modeViewBtn = this.root.querySelector('#modeViewBtn')!;
    this.modeCompareBtn = this.root.querySelector('#modeCompareBtn')!;
    this.compareStage = this.root.querySelector('#compareStage')!;
    this.compareWrap = this.root.querySelector('#compareWrap')!;
    this.compareBeforeWrap = this.root.querySelector('#compareBeforeWrap')!;
    this.compareBeforeImg = this.root.querySelector('#compareBeforeImg')!;
    this.compareAfterImg = this.root.querySelector('#compareAfterImg')!;
    this.compareDivider = this.root.querySelector('#compareDivider')!;
    this.compareLeftBadge = this.root.querySelector('#compareLeftBadge')!;
    this.compareRightBadge = this.root.querySelector('#compareRightBadge')!;
    this.compareHintPill = this.root.querySelector('#compareHintPill')!;
    this.zoomPctText = this.root.querySelector('#zoomPctText')!;
    this.tdFilamentList = this.root.querySelector('#tdFilamentList')!;
  }

  private bindEvents() {
    // Sidebar toggle & tab switching
    const sidebar = this.root.querySelector('#sidebar')!;
    this.togglePanelBtn.addEventListener('click', () => {
      this.sidebarCollapsed = !this.sidebarCollapsed;
      sidebar.classList.toggle('collapsed', this.sidebarCollapsed);
      this.appShell.classList.toggle('sidebar-collapsed', this.sidebarCollapsed);
      this.togglePanelBtn.textContent = this.sidebarCollapsed ? this.tr('showPanel') : this.tr('hidePanel');
    });

    this.root.querySelector('.sidebar-tabs')!.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-tab]');
      if (!btn) return;
      const tab = btn.dataset.tab as SidebarTabId;
      this.root.querySelectorAll<HTMLButtonElement>('.sidebar-tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.tab === tab);
      });
      this.root.querySelectorAll<HTMLElement>('[data-tab-pane]').forEach((pane) => {
        pane.classList.toggle('active', pane.dataset.tabPane === tab);
      });
    });

    // ViewCube face clicks & isometric reset
    this.root.querySelector('#viewcubeDock')!.addEventListener('click', (e) => {
      const faceBtn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-vc]');
      if (faceBtn) {
        const face = faceBtn.dataset.vc as ViewCubeFaceId;
        const [x, y, z] = VIEWCUBE_DIRS[face];
        this.sceneCtrl.animateCameraToDirection(new THREE.Vector3(x, y, z));
        return;
      }
      if ((e.target as HTMLElement).closest('#vcIsoBtn')) {
        this.sceneCtrl.animateCameraToDirection(new THREE.Vector3(0.68, 0.44, 0.78));
      }
    });

    this.root.querySelector('#sampleBtn')!.addEventListener('click', () => this.loadSampleModel());
    this.root.querySelector('#openFileBtn')!.addEventListener('click', () => this.fileInput.click());
    this.root.querySelector('#resetCamBtn')!.addEventListener('click', () => this.sceneCtrl.resetCamera());

    this.fileInput.addEventListener('change', () => {
      const file = this.fileInput.files?.[0];
      if (file) void this.loadFile(file);
      this.fileInput.value = '';
    });

    // Drag & Drop
    let dragCounter = 0;
    const winSig = { signal: this.windowAbortCtrl.signal };
    window.addEventListener('dragenter', (e) => {
      e.preventDefault();
      if (this.ptState !== 'idle') return;
      dragCounter++;
      this.dropOverlay.classList.add('visible');
    }, winSig);
    window.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (this.ptState !== 'idle' && e.dataTransfer) e.dataTransfer.dropEffect = 'none';
    }, winSig);
    window.addEventListener('dragleave', (e) => {
      if (this.ptState !== 'idle') {
        e.preventDefault();
        return;
      }
      dragCounter = Math.max(0, dragCounter - 1);
      if (dragCounter === 0) this.dropOverlay.classList.remove('visible');
    }, winSig);
    window.addEventListener('drop', (e) => {
      e.preventDefault();
      if (this.ptState !== 'idle') return;
      dragCounter = 0;
      this.dropOverlay.classList.remove('visible');
      const file = e.dataTransfer?.files?.[0];
      if (file) void this.loadFile(file);
    }, winSig);

    // Show all structures
    const showAllChk = this.root.querySelector<HTMLInputElement>('#showAllChk')!;
    showAllChk.addEventListener('change', () => {
      this.applySettings({ showAllStructures: showAllChk.checked });
    });

    // Material & per-filament TD controls
    const syncTdModeUi = (mode: TdMode) => {
      const labelEl = this.root.querySelector('#tdModeLabel')!;
      labelEl.textContent = this.tr(TD_MODE_KEY_MAP[mode]);
      this.root.querySelectorAll<HTMLButtonElement>('[data-tdmode]').forEach((b) => {
        b.classList.toggle('active', b.dataset.tdmode === mode);
      });
    };

    const setTdMode = (mode: Exclude<TdMode, 'custom'>) => {
      const tdScale = MATERIAL_PRESETS[this.settings.materialPreset].tdScale;
      const nextTds = resolveModeFilamentTds(this.defaultBaseTds, mode, tdScale);
      syncTdModeUi(mode);
      this.settings = { ...this.settings, tdMode: mode, filamentTds: nextTds };
      this.renderTdFilamentSliders();
      this.sceneCtrl.updateSettings({ tdMode: mode, filamentTds: nextTds });
    };

    this.root.querySelector('#materialBtns')!.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-mat]');
      if (!btn) return;
      const mat = btn.dataset.mat as MaterialPresetId;
      this.setActiveBtn('#materialBtns', btn);

      const tdScale = MATERIAL_PRESETS[mat].tdScale;
      const nextMode: Exclude<TdMode, 'custom'> =
        this.settings.tdMode === 'off'
          ? 'off'
          : this.settings.tdMode === 'translucent_pla' || mat === 'translucent_pla'
            ? 'translucent_pla'
            : 'normal_pla';
      const nextTds = resolveModeFilamentTds(this.defaultBaseTds, nextMode, tdScale);
      syncTdModeUi(nextMode);
      this.settings = { ...this.settings, materialPreset: mat, tdMode: nextMode, filamentTds: nextTds };
      this.renderTdFilamentSliders();
      this.sceneCtrl.updateSettings({
        materialPreset: mat,
        tdMode: nextMode,
        filamentTds: nextTds,
      });
    });

    this.root.querySelector('#tdModeBtns')!.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-tdmode]');
      if (!btn) return;
      const mode = btn.dataset.tdmode as Exclude<TdMode, 'custom'>;
      setTdMode(mode);
    });

    this.tdFilamentList.addEventListener('input', (e) => {
      const input = (e.target as HTMLElement).closest<HTMLInputElement>('[data-fil-td]');
      if (!input) return;
      const idx = Number(input.dataset.filTd);
      const val = Number(input.value);
      const nextTds = [...this.settings.filamentTds];
      nextTds[idx] = val;
      const valSpan = this.tdFilamentList.querySelector(`[data-fil-val="${idx}"]`);
      if (valSpan) valSpan.textContent = `${val.toFixed(1)} mm`;
      syncTdModeUi('custom');
      this.scheduleTdPatch({ tdMode: 'custom', filamentTds: nextTds });
    });

    // Physical defect & micro-surface controls
    const microJitterChk = this.root.querySelector<HTMLInputElement>('#microJitterChk')!;
    microJitterChk.addEventListener('change', () => {
      this.applySettings({ enableMicroJitter: microJitterChk.checked });
    });

    const zSeamChk = this.root.querySelector<HTMLInputElement>('#zSeamChk')!;
    zSeamChk.addEventListener('change', () => {
      this.applySettings({ enableZSeam: zSeamChk.checked });
    });

    const gtaoChk = this.root.querySelector<HTMLInputElement>('#gtaoChk')!;
    gtaoChk.addEventListener('change', () => {
      this.applySettings({ enableGtaoOnRender: gtaoChk.checked });
    });

    const flowGlossSlider = this.root.querySelector<HTMLInputElement>('#flowGlossSlider')!;
    const flowGlossVal = this.root.querySelector('#flowGlossVal')!;
    flowGlossSlider.addEventListener('input', () => {
      const pct = Number(flowGlossSlider.value);
      flowGlossVal.textContent = `${pct}%`;
      this.scheduleLightPatch({ flowGlossStrength: pct / 100 });
    });

    const grooveAoSlider = this.root.querySelector<HTMLInputElement>('#grooveAoSlider')!;
    const grooveAoVal = this.root.querySelector('#grooveAoVal')!;
    grooveAoSlider.addEventListener('input', () => {
      const pct = Number(grooveAoSlider.value);
      grooveAoVal.textContent = `${pct}%`;
      this.scheduleLightPatch({ grooveAoStrength: pct / 100 });
    });

    const cavityBounceSlider = this.root.querySelector<HTMLInputElement>('#cavityBounceSlider')!;
    const cavityBounceVal = this.root.querySelector('#cavityBounceVal')!;
    cavityBounceSlider.addEventListener('input', () => {
      const pct = Number(cavityBounceSlider.value);
      cavityBounceVal.textContent = `${pct}%`;
      this.scheduleLightPatch({ cavityBounceStrength: pct / 100 });
    });

    const tdCouplingSlider = this.root.querySelector<HTMLInputElement>('#tdCouplingSlider')!;
    const tdCouplingVal = this.root.querySelector('#tdCouplingVal')!;
    tdCouplingSlider.addEventListener('input', () => {
      const pct = Number(tdCouplingSlider.value);
      tdCouplingVal.textContent = `${pct}%`;
      this.scheduleTdPatch({ tdCouplingScale: pct / 100 });
    });

    const exposureSlider = this.root.querySelector<HTMLInputElement>('#exposureSlider')!;
    const exposureVal = this.root.querySelector('#exposureVal')!;
    exposureSlider.addEventListener('input', () => {
      const exp = Number(exposureSlider.value) / 100;
      exposureVal.textContent = exp.toFixed(2);
      this.scheduleLightPatch({ exposure: exp });
    });

    // HDRI buttons
    this.root.querySelector('#hdriBtns')!.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-hdri]');
      if (!btn) return;
      const hdri = btn.dataset.hdri as HdriPresetId;
      this.setActiveBtn('#hdriBtns', btn);
      this.applySettings({ hdriPreset: hdri });
    });

    // HDRI rotation & checkboxes
    const hdriRotSlider = this.root.querySelector<HTMLInputElement>('#hdriRotSlider')!;
    const hdriRotVal = this.root.querySelector('#hdriRotVal')!;
    hdriRotSlider.addEventListener('input', () => {
      const deg = Number(hdriRotSlider.value);
      hdriRotVal.textContent = `${deg}°`;
      this.scheduleLightPatch({ hdriRotationDeg: deg });
    });

    const hdriBgChk = this.root.querySelector<HTMLInputElement>('#hdriBgChk')!;
    hdriBgChk.addEventListener('change', () => {
      this.applySettings({ showHdriBackground: hdriBgChk.checked });
    });

    const livePhotoChk = this.root.querySelector<HTMLInputElement>('#livePhotoChk')!;
    livePhotoChk.addEventListener('change', () => {
      this.applySettings({ liveRealisticPreview: livePhotoChk.checked });
    });

    // Key light azimuth & elevation
    const azSlider = this.root.querySelector<HTMLInputElement>('#azSlider')!;
    const azVal = this.root.querySelector('#azVal')!;
    azSlider.addEventListener('input', () => {
      const deg = Number(azSlider.value);
      azVal.textContent = `${deg}°`;
      this.scheduleLightPatch({ keyLightAzimuthDeg: deg });
    });

    const elSlider = this.root.querySelector<HTMLInputElement>('#elSlider')!;
    const elVal = this.root.querySelector('#elVal')!;
    elSlider.addEventListener('input', () => {
      const deg = Number(elSlider.value);
      elVal.textContent = `${deg}°`;
      this.scheduleLightPatch({ keyLightElevationDeg: deg });
    });

    // Viewing distance buttons
    this.root.querySelector('#viewBtns')!.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-view]');
      if (!btn) return;
      const view = btn.dataset.view as ViewingDistancePreset;
      this.setActiveBtn('#viewBtns', btn);
      this.applySettings({ viewingDistance: view });
    });

    // PPI input & quick chips
    const ppiInput = this.root.querySelector<HTMLInputElement>('#ppiInput')!;
    const syncPpiChips = (val: number) => {
      this.root.querySelectorAll<HTMLButtonElement>('[data-ppi]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.ppi) === val);
      });
    };
    ppiInput.addEventListener('change', () => {
      const val = Math.max(60, Math.min(400, Number(ppiInput.value) || 110));
      ppiInput.value = String(val);
      syncPpiChips(val);
      this.applySettings({ ppi: val });
    });
    this.root.querySelector('.ppi-presets')!.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-ppi]');
      if (!btn) return;
      const val = Number(btn.dataset.ppi);
      ppiInput.value = String(val);
      syncPpiChips(val);
      this.applySettings({ ppi: val });
    });

    // Optional offline path tracing controls (off by default; raster CTA is unchanged when off)
    this.ptEnabledChk.addEventListener('change', () => {
      if (this.ptState !== 'idle') {
        this.ptEnabledChk.checked = this.ptEnabled;
        return;
      }
      this.ptEnabled = this.ptEnabledChk.checked;
      this.ptEnabledChk.setAttribute('aria-checked', String(this.ptEnabled));
      this.updateRenderButtonUi();
    });
    this.ptSppSelect.addEventListener('change', () => {
      const parsed = Number(this.ptSppSelect.value);
      this.ptSpp = [16, 32, 64, 128].includes(parsed) ? parsed : 64;
    });
    this.ptDenoiseChk.addEventListener('change', () => {
      if (this.ptState !== 'idle') {
        this.ptDenoiseChk.checked = this.ptDenoiseEnabled;
        return;
      }
      this.ptDenoiseEnabled = this.ptDenoiseChk.checked;
    });
    this.ptDiagSelect.value = getPathTraceDiagMode();
    this.ptDiagSelect.addEventListener('change', () => {
      if (this.ptState !== 'idle') {
        this.ptDiagSelect.value = getPathTraceDiagMode();
        return;
      }
      setPathTraceDiagMode(this.ptDiagSelect.value);
    });
    this.ptDiagUnsubscribe = subscribePathTraceDiagMode((mode) => {
      this.ptDiagSelect.value = mode;
    });
    this.ptResSelect.addEventListener('change', () => {
      const parsed = Number(this.ptResSelect.value);
      this.renderLongSide = [1024, 1920, 3840, 5120].includes(parsed) ? parsed : 1920;
    });
    this.ptCloseBtn.addEventListener('click', () => this.cancelPathTrace());
    this.ptPreflightCancelBtn.addEventListener('click', () => this.cancelPathTrace());
    this.ptPreflightContinueBtn.addEventListener('click', () => this.continuePathTraceAfterPreflight());
    this.ptPreflightBackdrop.addEventListener('click', (e) => {
      if (e.target === this.ptPreflightBackdrop) this.cancelPathTrace();
    });
    this.ptStopViewBtn.addEventListener('click', () => {
      if (this.ptState === 'sampling') this.ptSession?.stopAndViewCurrent();
    });

    // Render CTA: original 2× supersampling when the path tracing toggle is off,
    // otherwise the separate modal path tracing workflow.
    this.renderBtn.addEventListener('click', () => {
      if (this.ptState !== 'idle') return;
      if (this.ptEnabled) void this.handlePathTraceClick();
      else void this.handleRenderClick();
    });

    // Result modal: View / Split Compare + cursor-centered zoom & pan
    const closeModal = () => {
      this.modalBackdrop.classList.remove('open');
    };
    this.root.querySelector('#closeModalBtn')!.addEventListener('click', closeModal);
    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.ptState !== 'idle') {
        e.preventDefault();
        this.cancelPathTrace();
        return;
      }
      if (this.ptState !== 'idle') return;
      if (e.code === 'Space') this.spaceKeyDown = true;
      if (e.key === 'Escape' && this.modalBackdrop.classList.contains('open')) {
        closeModal();
      }
    }, winSig);
    window.addEventListener('keyup', (e) => {
      if (this.ptState !== 'idle') return;
      if (e.code === 'Space') this.spaceKeyDown = false;
    }, winSig);

    this.modeViewBtn.addEventListener('click', () => {
      this.viewerMode = 'view';
      this.syncViewerModeUi();
    });
    this.modeCompareBtn.addEventListener('click', () => {
      this.viewerMode = 'compare';
      this.syncViewerModeUi();
    });

    this.root.querySelector('#zoomInBtn')!.addEventListener('click', () => {
      this.zoomViewerAt(this.viewerZoom * 1.25);
    });
    this.root.querySelector('#zoomOutBtn')!.addEventListener('click', () => {
      this.zoomViewerAt(this.viewerZoom / 1.25);
    });
    this.root.querySelector('#zoom100Btn')!.addEventListener('click', () => {
      this.zoomViewerAt(1.0);
    });
    this.root.querySelector('#zoomFitBtn')!.addEventListener('click', () => {
      this.fitViewerToStage();
    });

    this.root.querySelector('#downloadPngBtn')!.addEventListener('click', () => {
      if (!this.currentResult) return;
      const a = document.createElement('a');
      a.href = this.currentResult.afterDataUrl;
      a.download = `grender-${this.currentResult.hdriPreset}-${this.currentResult.materialPreset}-${this.currentResult.viewing.preset}.png`;
      a.click();
    });

    this.compareStage.addEventListener('contextmenu', (e) => {
      if (this.viewerMode === 'compare') e.preventDefault();
    });

    this.compareStage.addEventListener('wheel', (e) => {
      if (!this.modalBackdrop.classList.contains('open')) return;
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      this.zoomViewerAt(this.viewerZoom * factor, e.clientX, e.clientY);
    }, { passive: false });

    this.compareStage.addEventListener('dblclick', (e) => {
      if (this.viewerMode !== 'view') return;
      if (Math.abs(this.viewerZoom - this.viewerFitZoom) < 0.03) {
        this.zoomViewerAt(2.0, e.clientX, e.clientY);
      } else {
        this.fitViewerToStage();
      }
    });

    let dragMode: 'none' | 'pan' | 'split' = 'none';
    let lastClientX = 0;
    let lastClientY = 0;
    const updateSplitFromClientX = (clientX: number) => {
      const rect = this.compareWrap.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      this.compareSplitPct = pct;
      this.updateCompareSplit(pct);
    };

    this.compareStage.addEventListener('pointerdown', (e) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      const wantPan =
        this.viewerMode === 'view'
          ? e.button === 0 || e.button === 1 || e.button === 2
          : e.button === 1 || e.button === 2 || (e.button === 0 && this.spaceKeyDown);

      if (wantPan) {
        dragMode = 'pan';
        this.compareStage.classList.add('panning');
      } else if (this.viewerMode === 'compare' && e.button === 0) {
        dragMode = 'split';
        updateSplitFromClientX(e.clientX);
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (dragMode === 'none') return;
      if (dragMode === 'pan') {
        this.viewerPanX += e.clientX - lastClientX;
        this.viewerPanY += e.clientY - lastClientY;
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        this.applyViewerTransform();
      } else if (dragMode === 'split') {
        updateSplitFromClientX(e.clientX);
      }
    }, winSig);

    window.addEventListener('pointerup', () => {
      if (dragMode === 'pan') {
        this.compareStage.classList.remove('panning');
      }
      dragMode = 'none';
    }, winSig);
  }

  private setActiveBtn(containerSelector: string, activeBtn: HTMLButtonElement) {
    this.root.querySelectorAll(`${containerSelector} .seg-btn`).forEach((b) => b.classList.remove('active'));
    activeBtn.classList.add('active');
  }

  private renderTdFilamentSliders() {
    this.tdFilamentList.innerHTML = this.currentFilamentColors
      .map((hex, i) => {
        const val = this.settings.filamentTds[i] ?? 0;
        return `
          <div class="td-fil-item">
            <div class="td-fil-head">
              <span class="td-fil-name">
                <span class="swatch" style="background:${hex}"></span>
                <span>T${i} (${hex})</span>
              </span>
              <span class="td-fil-val" data-fil-val="${i}">${val.toFixed(1)} mm</span>
            </div>
            <input type="range" min="0" max="8.0" step="0.1" value="${val}" data-fil-td="${i}" />
          </div>
        `;
      })
      .join('');
  }

  private applySettings(patch: Partial<RenderSettings>) {
    if (this.tdSliderTimer !== null) {
      window.clearTimeout(this.tdSliderTimer);
      this.tdSliderTimer = null;
      this.pendingTdPatch = null;
    }
    this.settings = { ...this.settings, ...patch };
    this.sceneCtrl.updateSettings(patch);
  }

  private scheduleTdPatch(patch: Partial<RenderSettings>) {
    this.settings = { ...this.settings, ...patch };
    this.pendingTdPatch = { ...(this.pendingTdPatch ?? {}), ...patch };
    if (this.tdSliderTimer !== null) return;
    this.tdSliderTimer = window.setTimeout(() => {
      this.tdSliderTimer = null;
      const queued = this.pendingTdPatch;
      this.pendingTdPatch = null;
      if (queued && !this.disposed) {
        this.sceneCtrl.updateSettings(queued);
      }
    }, 40);
  }

  private scheduleLightPatch(patch: Partial<RenderSettings>) {
    this.settings = { ...this.settings, ...patch };
    this.pendingLightPatch = { ...(this.pendingLightPatch ?? {}), ...patch };
    if (this.lightSliderRaf !== 0) return;
    this.lightSliderRaf = requestAnimationFrame(() => {
      this.lightSliderRaf = 0;
      const queued = this.pendingLightPatch;
      this.pendingLightPatch = null;
      if (queued && !this.disposed) {
        this.sceneCtrl.updateSettings(queued);
      }
    });
  }

  private setLoading(visible: boolean, text?: string) {
    this.loadingText.textContent = text ?? this.tr('loadingParsing');
    this.loadingPill.classList.toggle('visible', visible);
  }

  public applyLocale(rawLang: string) {
    this.locale = resolveLocale(rawLang);
    document.documentElement.lang = toHtmlLang(this.locale);
    document.title = this.tr('pageTitle');

    this.root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n as keyof TranslationDict | undefined;
      if (key) el.textContent = this.tr(key);
    });
    this.root.querySelectorAll<HTMLElement>('[data-i18n-title]').forEach((el) => {
      const key = el.dataset.i18nTitle as keyof TranslationDict | undefined;
      if (key) el.title = this.tr(key);
    });
    this.root.querySelectorAll<HTMLImageElement>('[data-i18n-alt]').forEach((el) => {
      const key = el.dataset.i18nAlt as keyof TranslationDict | undefined;
      if (key) el.alt = this.tr(key);
    });

    const freeViewBtn = this.root.querySelector<HTMLButtonElement>('[data-view="free"]');
    if (freeViewBtn) freeViewBtn.textContent = this.tr('view_free');

    this.togglePanelBtn.textContent = this.sidebarCollapsed ? this.tr('showPanel') : this.tr('hidePanel');
    this.updateRenderButtonUi();

    const tdLabelEl = this.root.querySelector('#tdModeLabel');
    if (tdLabelEl) tdLabelEl.textContent = this.tr(TD_MODE_KEY_MAP[this.settings.tdMode]);

    if (this.currentFileName) {
      this.filePillText.textContent = `${this.currentFileName} (${this.tr('layersSuffix', { count: this.currentLayerCount })})`;
    } else if (this.isLoadingModel) {
      this.filePillText.textContent = this.tr('loadingGcode');
    } else {
      this.filePillText.textContent = this.tr('noModel');
    }

    if (this.lastStats) {
      this.updateHud(this.lastStats);
    } else {
      this.renderEmptyHud();
    }

    if (this.currentResult && this.modalBackdrop.classList.contains('open')) {
      this.updateModalMetaText(this.currentResult);
      this.syncViewerResultChrome(this.currentResult);
    }
    this.renderPathTracePreflightDialog();
  }

  private renderEmptyHud() {
    this.hudEl.innerHTML = `
      <div class="hud-row"><span>${this.tr('hudDimensions')}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr('hudSegments')}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr('hudTriangles')}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr('hudParseBuild')}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr('hudViewFov')}</span><strong>--</strong></div>
    `;
  }

  private showError(message: string) {
    this.errorToast.textContent = message;
    this.errorToast.classList.add('visible');
    if (this.errorToastTimer !== null) {
      window.clearTimeout(this.errorToastTimer);
    }
    this.errorToastTimer = window.setTimeout(() => {
      this.errorToast.classList.remove('visible');
      this.errorToastTimer = null;
    }, 6000);
  }

  private setEmptyState(empty: boolean) {
    this.emptyStateEl.classList.toggle('visible', empty);
    this.updateRenderButtonUi();
  }

  private enterEmptyState() {
    if (this.ptState !== 'idle') this.cancelPathTrace();
    this.pendingMeta = null;
    this.currentFilamentColors = [];
    this.defaultBaseTds = [];
    this.currentFileName = '';
    this.currentLayerCount = 0;
    this.lastStats = null;
    this.isLoadingModel = false;
    this.filePillText.textContent = this.tr('noModel');
    this.swatchesEl.innerHTML = '';
    this.tdFilamentList.innerHTML = '';
    this.renderEmptyHud();
    this.sceneCtrl.clearModel();
    this.setEmptyState(true);
  }

  private rejectSinglePendingWorkerRequests(err: Error) {
    for (const [id, pending] of Array.from(this.pendingWorkerRequests.entries())) {
      if (pending.kind !== 'single') continue;
      this.pendingWorkerRequests.delete(id);
      pending.reject(err);
    }
  }

  private rejectAllPendingWorkerRequests(err: Error) {
    for (const [id, pending] of Array.from(this.pendingWorkerRequests.entries())) {
      this.pendingWorkerRequests.delete(id);
      pending.reject(err);
    }
  }

  private cancelActiveAssembly(reason: string) {
    const session = this.activeAssemblySession;
    if (!session) return;
    this.activeAssemblySession = null;
    session.cancelled = true;
    session.abortCtrl.abort();
    for (const id of Array.from(session.workerRequestIds)) {
      const pending = this.pendingWorkerRequests.get(id);
      if (pending) {
        this.pendingWorkerRequests.delete(id);
        pending.reject(new Error(reason));
      }
    }
    session.workerRequestIds.clear();
  }

  private registerBridge() {
    window.GRenderBridge = {
      // Keep-in-sync with Wonderprint-Orca GRenderPanel::dispatch_pending_assembly(): it waits
      // for this marker so multi-plate "send all to render" dispatch does not stall for 60s.
      __grenderReady: true,
      load: (gcodeUrl: string, metaUrl?: string) => this.loadFromUrls(gcodeUrl, metaUrl),
      clear: () => this.clearScene(),
      setActive: (active: boolean) => {
        const nextActive = Boolean(active);
        this.hostActive = nextActive;
        if (this.disposed) return;
        this.sceneCtrl.setActive(nextActive);
        this.ptSession?.setHostActive(nextActive);
      },
      setLanguage: (lang: string) => {
        if (!this.disposed) this.applyLocale(lang);
      },
      dispose: () => this.dispose(),
      beginAssemblySession: (config: AssemblySessionConfig) => this.beginAssemblySession(config),
      pushAssemblyPlate: (payload: AssemblyPlatePayload) => this.pushAssemblyPlate(payload),
      pushAssemblyMetadata: (payload: AssemblyMetadataPayload) => this.pushAssemblyMetadata(payload),
      commitAssemblySession: (sessionId: string) => this.commitAssemblySession(sessionId),
    };
  }

  private clearScene() {
    if (this.disposed) return;
    this.loadSeq++;
    this.parseRequestId++;
    this.cancelActiveAssembly('Cancelled');
    this.fetchAbortCtrl?.abort();
    this.fetchAbortCtrl = null;
    this.setLoading(false);
    this.rejectAllPendingWorkerRequests(new Error('Cancelled'));
    this.enterEmptyState();
  }

  private async fetchMetaSafely(metaUrl: string | undefined, signal: AbortSignal): Promise<GRenderMeta | null> {
    if (!metaUrl) return null;
    try {
      const resp = await fetch(appendCacheBuster(metaUrl), { cache: 'no-store', signal });
      if (!resp.ok) return null;
      const raw: unknown = await resp.json();
      if (!raw || typeof raw !== 'object') return null;
      return raw as GRenderMeta;
    } catch {
      return null;
    }
  }

  private async loadFromUrls(gcodeUrl: string, metaUrl?: string): Promise<void> {
    if (this.disposed) return;
    if (this.ptState !== 'idle') this.cancelPathTrace();
    const seq = ++this.loadSeq;
    this.cancelActiveAssembly('Superseded by newer G-code load');
    this.fetchAbortCtrl?.abort();
    this.rejectSinglePendingWorkerRequests(new Error('Superseded by newer G-code load'));
    const abortCtrl = new AbortController();
    this.fetchAbortCtrl = abortCtrl;

    this.sceneCtrl.clearModel();
    this.currentFileName = '';
    this.currentLayerCount = 0;
    this.lastStats = null;
    this.isLoadingModel = true;
    this.setEmptyState(false);
    this.filePillText.textContent = this.tr('loadingGcode');
    this.swatchesEl.innerHTML = '';
    this.setLoading(true, this.tr('loadingReadingGcode'));

    try {
      const metaPromise = this.fetchMetaSafely(metaUrl, abortCtrl.signal);
      const resp = await fetch(appendCacheBuster(gcodeUrl), {
        cache: 'no-store',
        signal: abortCtrl.signal,
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status} ${resp.statusText}`);
      }

      const contentLengthHeader = resp.headers.get('content-length');
      const totalBytes = contentLengthHeader ? Number(contentLengthHeader) : 0;
      let text = '';

      if (resp.body && typeof resp.body.getReader === 'function') {
        const reader = resp.body.getReader();
        const decoder = new TextDecoder('utf-8');
        const chunks: string[] = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (seq !== this.loadSeq || this.disposed) return;
          if (value) {
            received += value.byteLength;
            chunks.push(decoder.decode(value, { stream: true }));
            if (totalBytes > 0) {
              const pct = Math.min(100, Math.round((received / totalBytes) * 100));
              this.setLoading(true, this.tr('loadingReceivingPct', { pct }));
            } else {
              const mb = (received / (1024 * 1024)).toFixed(1);
              this.setLoading(true, this.tr('loadingReceivingMb', { mb }));
            }
          }
        }
        chunks.push(decoder.decode());
        text = chunks.join('');
      } else {
        text = await resp.text();
      }

      if (seq !== this.loadSeq || this.disposed) return;

      const meta = await metaPromise;
      if (seq !== this.loadSeq || this.disposed) return;

      if (meta && typeof meta.language === 'string' && meta.language.trim().length > 0) {
        this.applyLocale(meta.language);
      }

      this.pendingMeta = meta;
      const fileName =
        meta && typeof meta.fileName === 'string' && meta.fileName.trim().length > 0
          ? meta.fileName.trim()
          : 'job.gcode';

      this.setLoading(true, this.tr('loadingParsingFile', { file: fileName }));
      await this.dispatchWorkerParse(text, fileName);
    } catch (err) {
      if (abortCtrl.signal.aborted || seq !== this.loadSeq || this.disposed) {
        return;
      }
      this.isLoadingModel = false;
      this.setLoading(false);
      const msg = err instanceof Error ? err.message : String(err);
      this.showError(this.tr('errLoadFailed', { error: msg }));
      this.enterEmptyState();
      throw err;
    }
  }

  private loadSampleModel() {
    if (this.disposed) return;
    if (this.ptState !== 'idle') this.cancelPathTrace();
    this.cancelActiveAssembly('Superseded by sample model load');
    this.rejectSinglePendingWorkerRequests(new Error('Superseded by sample model load'));
    this.loadSeq++;
    this.pendingMeta = null;
    this.isLoadingModel = true;
    this.filePillText.textContent = this.tr('generatingSample');
    this.setEmptyState(false);
    this.setLoading(true, this.tr('loadingGeneratingSample'));
    const gcodeText = generateSampleGcode();
    void this.dispatchWorkerParse(gcodeText, 'Sample_MultiColor_Tower_40mm.gcode').catch(() => {
      // 错误提示已由 Worker 消息分发统一处理
    });
  }

  private async loadFile(file: File) {
    if (this.disposed) return;
    if (this.ptState !== 'idle') this.cancelPathTrace();
    this.cancelActiveAssembly('Superseded by local file load');
    this.rejectSinglePendingWorkerRequests(new Error('Superseded by local file load'));
    this.loadSeq++;
    const seq = this.loadSeq;
    this.pendingMeta = null;
    this.isLoadingModel = true;
    this.setEmptyState(false);
    this.setLoading(true, this.tr('loadingReadingFile', { file: file.name }));
    let text: string;
    try {
      text = await file.text();
    } catch (err) {
      if (this.disposed || seq !== this.loadSeq) return;
      this.isLoadingModel = false;
      this.setLoading(false);
      const msg = err instanceof Error ? err.message : String(err);
      this.showError(this.tr('errLoadFailed', { error: msg }));
      this.enterEmptyState();
      return;
    }
    if (this.disposed || seq !== this.loadSeq) return;
    this.setLoading(true, this.tr('loadingParsingFile', { file: file.name }));
    void this.dispatchWorkerParse(text, file.name).catch(() => {
      // 错误提示已由 Worker 消息分发统一处理
    });
  }

  private dispatchWorkerParse(text: string, fileName: string): Promise<ParsedGcodeData> {
    const id = ++this.parseRequestId;
    const req: WorkerParseRequest = { id, text, fileName };
    return new Promise<ParsedGcodeData>((resolve, reject) => {
      this.pendingWorkerRequests.set(id, {
        kind: 'single',
        resolve: (value) => resolve(value as ParsedGcodeData),
        reject,
      });
      this.worker.postMessage(req);
    });
  }

  private dispatchWorkerAssemblyParse(
    text: string,
    fileName: string,
    session: ActiveAssemblySession
  ): Promise<ParsedPlateObject[]> {
    const id = ++this.parseRequestId;
    const req: WorkerParseRequest = { id, text, fileName, splitByObject: true };
    session.workerRequestIds.add(id);
    return new Promise<ParsedPlateObject[]>((resolve, reject) => {
      this.pendingWorkerRequests.set(id, {
        kind: 'assembly',
        sessionId: session.sessionId,
        resolve: (value) => resolve(value as ParsedPlateObject[]),
        reject,
      });
      this.worker.postMessage(req);
    });
  }

  private beginAssemblySession(config: AssemblySessionConfig) {
    if (this.disposed) return;
    this.cancelActiveAssembly('Superseded by new assembly session');
    this.rejectSinglePendingWorkerRequests(new Error('Superseded by new assembly session'));
    this.loadSeq++;
    this.fetchAbortCtrl?.abort();
    this.fetchAbortCtrl = null;

    const safeConfig = (config ?? {}) as AssemblySessionConfig;
    const sessionId = String(safeConfig.sessionId ?? '');
    const totalPlates = Math.max(1, Math.floor(Number(safeConfig.totalPlates) || 0));
    const session: ActiveAssemblySession = {
      config: { ...safeConfig, sessionId, totalPlates },
      sessionId,
      totalPlates,
      startSeq: this.loadSeq,
      abortCtrl: new AbortController(),
      plates: new Map(),
      tasks: new Set(),
      inFlightPlates: new Set(),
      workerRequestIds: new Set(),
      modelXml: null,
      settingsXml: null,
      metadataTask: null,
      cancelled: false,
    };
    this.activeAssemblySession = session;

    this.enterEmptyState();
    this.isLoadingModel = true;
    if (typeof safeConfig.language === 'string' && safeConfig.language.trim().length > 0) {
      this.applyLocale(safeConfig.language);
    }
    this.setEmptyState(false);
    const preparing = this.tr('loadingAssemblyPreparing', { total: totalPlates });
    this.filePillText.textContent = preparing;
    this.setLoading(true, preparing);
  }

  private pushAssemblyPlate(payload: AssemblyPlatePayload): Promise<void> {
    if (this.disposed) return Promise.reject(new Error('Disposed'));
    const session = this.activeAssemblySession;
    const fail = (message: string): Promise<void> => {
      if (!this.disposed) this.showError(message);
      return Promise.reject(new Error(message));
    };
    if (!session || session.cancelled || !payload || payload.sessionId !== session.sessionId) {
      return fail(this.tr('errAssemblySessionMismatch'));
    }
    const plateIndex = Math.floor(Number(payload.plateIndex));
    if (!Number.isFinite(plateIndex) || plateIndex < 1) {
      return fail(this.tr('errAssemblyFailed', { error: `Invalid plate index: ${String(payload.plateIndex)}` }));
    }
    if (session.plates.has(plateIndex) || session.inFlightPlates.has(plateIndex)) {
      return fail(this.tr('errAssemblyFailed', { error: `Duplicate plate index: ${plateIndex}` }));
    }

    session.inFlightPlates.add(plateIndex);
    const run = this.runPushAssemblyPlate(session, payload, plateIndex);
    let tracked: Promise<void>;
    tracked = run.finally(() => {
      session.inFlightPlates.delete(plateIndex);
      session.tasks.delete(tracked);
    });
    session.tasks.add(tracked);
    void tracked.catch(() => {
      // 调用方通过返回的 Promise 收到错误；这里避免未处理的 rejection 告警
    });
    return tracked;
  }

  private pushAssemblyMetadata(payload: AssemblyMetadataPayload): Promise<void> {
    if (this.disposed) return Promise.reject(new Error('Disposed'));
    const session = this.activeAssemblySession;
    if (!session || session.cancelled || !payload || payload.sessionId !== session.sessionId) {
      const msg = this.tr('errAssemblySessionMismatch');
      if (!this.disposed) this.showError(msg);
      return Promise.reject(new Error(msg));
    }
    if (session.metadataTask) return session.metadataTask;

    const run = this.runPushAssemblyMetadata(session, payload);
    let tracked: Promise<void>;
    tracked = run.finally(() => {
      session.tasks.delete(tracked);
      if (session.metadataTask === tracked) session.metadataTask = null;
    });
    session.metadataTask = tracked;
    session.tasks.add(tracked);
    void tracked.catch(() => {
      // 错误已由 runPushAssemblyMetadata 展示
    });
    return tracked;
  }

  private async runPushAssemblyPlate(
    session: ActiveAssemblySession,
    payload: AssemblyPlatePayload,
    plateIndex: number
  ): Promise<void> {
    const signal = session.abortCtrl.signal;
    const total = session.totalPlates;
    const isCurrent = () =>
      !session.cancelled &&
      !signal.aborted &&
      !this.disposed &&
      this.activeAssemblySession === session;
    try {
      this.setLoading(true, this.tr('loadingAssemblyReceivingPlate', { index: plateIndex, total }));
      const metaPromise = this.fetchMetaSafely(payload.metaUrl, signal);
      const resp = await fetch(appendCacheBuster(payload.gcodeUrl), { cache: 'no-store', signal });
      if (!resp.ok) throw new Error(`HTTP ${resp.status} ${resp.statusText}`);
      const text = await resp.text();
      if (!isCurrent()) throw new Error('Cancelled');
      const meta = await metaPromise;
      if (!isCurrent()) throw new Error('Cancelled');

      const fallbackName = payload.fileName?.trim() || `plate_${plateIndex}.gcode`;
      const fileName =
        meta && typeof meta.fileName === 'string' && meta.fileName.trim().length > 0
          ? meta.fileName.trim()
          : fallbackName;

      this.setLoading(true, this.tr('loadingAssemblyParsingPlate', { index: plateIndex, total }));
      const objects = await this.dispatchWorkerAssemblyParse(text, fileName, session);
      if (!isCurrent()) throw new Error('Cancelled');
      this.applyPlateMetaToObjects(objects, meta, fileName);
      session.plates.set(plateIndex, { payload, objects });
    } catch (err) {
      if (!session.cancelled && !signal.aborted && !this.disposed && this.activeAssemblySession === session) {
        this.setLoading(false);
        const msg = err instanceof Error ? err.message : String(err);
        this.showError(this.tr('errAssemblyFailed', { error: msg }));
      }
      throw err instanceof Error ? err : new Error(String(err));
    }
  }

  private applyPlateMetaToObjects(
    objects: ParsedPlateObject[],
    meta: GRenderMeta | null,
    fileName: string
  ) {
    for (const obj of objects) {
      obj.data.fileName = fileName;
      if (meta) {
        if (Array.isArray(meta.filamentColors) && meta.filamentColors.length > 0) {
          const mergedColors = [...obj.data.filamentColors];
          meta.filamentColors.forEach((rawColor, idx) => {
            const norm = normalizeHexColor(rawColor);
            if (norm) mergedColors[idx] = norm;
          });
          obj.data.filamentColors = mergedColors;
        }
        if (
          typeof meta.layerHeight === 'number' &&
          Number.isFinite(meta.layerHeight) &&
          meta.layerHeight > 0.02 &&
          meta.layerHeight < 1.5
        ) {
          if (!(obj.data.defaultLayerHeight > 0.02 && obj.data.defaultLayerHeight < 1.5)) {
            obj.data.defaultLayerHeight = meta.layerHeight;
          }
        }
      }
    }
  }

  private async runPushAssemblyMetadata(
    session: ActiveAssemblySession,
    payload: AssemblyMetadataPayload
  ): Promise<void> {
    const signal = session.abortCtrl.signal;
    const isCurrent = () =>
      !session.cancelled &&
      !signal.aborted &&
      !this.disposed &&
      this.activeAssemblySession === session;
    try {
      this.setLoading(true, this.tr('loadingAssemblyMetadata'));
      const [modelResp, settingsResp] = await Promise.all([
        fetch(appendCacheBuster(payload.modelXmlUrl), { cache: 'no-store', signal }),
        fetch(appendCacheBuster(payload.settingsXmlUrl), { cache: 'no-store', signal }),
      ]);
      if (!modelResp.ok) throw new Error(`Model XML HTTP ${modelResp.status} ${modelResp.statusText}`);
      if (!settingsResp.ok) {
        throw new Error(`Settings XML HTTP ${settingsResp.status} ${settingsResp.statusText}`);
      }
      const [modelXml, settingsXml] = await Promise.all([modelResp.text(), settingsResp.text()]);
      if (!isCurrent()) throw new Error('Cancelled');
      session.modelXml = modelXml;
      session.settingsXml = settingsXml;
    } catch (err) {
      if (!session.cancelled && !signal.aborted && !this.disposed && this.activeAssemblySession === session) {
        this.setLoading(false);
        const msg = err instanceof Error ? err.message : String(err);
        this.showError(this.tr('errAssemblyFailed', { error: msg }));
      }
      throw err instanceof Error ? err : new Error(String(err));
    }
  }

  private translateAssemblyError(err: unknown): string {
    if (err instanceof AssemblyError) {
      switch (err.code) {
        case 'assembleAnchorMismatch':
          return this.tr('errAssemblyAnchor', {
            deviation: String(err.details.maxDeviationMm ?? '?'),
          });
        case 'nonInvertibleMatrix':
          return this.tr('errAssemblyNonInvertible');
        case 'unmatchedObject':
          return this.tr('errAssemblyUnmatched', {
            objects: String(err.details.objects ?? ''),
          });
        case 'noPlateObjects':
          return this.tr('errAssemblyNoObjects');
        default:
          return this.tr('errAssemblyFailed', { error: err.message });
      }
    }
    return this.tr('errAssemblyFailed', {
      error: err instanceof Error ? err.message : String(err),
    });
  }

  private applyAssemblyResult(session: ActiveAssemblySession, resolved: ResolvedAssembly) {
    const colors = resolved.globalFilamentColors;
    const baseTds = computeDefaultFilamentTds(colors);
    const providedColors = session.config.filamentColors;
    const providedTds = session.config.filamentTds;
    if (Array.isArray(providedTds)) {
      if (Array.isArray(providedColors) && providedColors.length > 0) {
        // 全局色板已按 HEX 去重；把切片端按原始槽位提供的 TD 映射到去重后的同色槽位
        const colorIndexByHex = new Map<string, number>();
        colors.forEach((color, idx) => {
          const norm = normalizeAssemblyHexColor(color);
          if (norm && !colorIndexByHex.has(norm)) colorIndexByHex.set(norm, idx);
        });
        const applied = new Set<number>();
        providedColors.forEach((rawColor, idx) => {
          const rawTd = providedTds[idx];
          if (!(typeof rawTd === 'number' && Number.isFinite(rawTd) && rawTd > 0)) return;
          const norm = normalizeAssemblyHexColor(rawColor) ?? '#CCCCCC';
          const targetIdx = colorIndexByHex.get(norm);
          if (targetIdx === undefined || applied.has(targetIdx)) return;
          applied.add(targetIdx);
          baseTds[targetIdx] = Math.max(0.1, Math.min(8.0, +rawTd.toFixed(2)));
        });
      } else {
        providedTds.forEach((rawTd, idx) => {
          if (idx < baseTds.length && typeof rawTd === 'number' && Number.isFinite(rawTd) && rawTd > 0) {
            baseTds[idx] = Math.max(0.1, Math.min(8.0, +rawTd.toFixed(2)));
          }
        });
      }
    }
    this.defaultBaseTds = baseTds;
    this.currentFilamentColors = colors;
    this.pendingMeta = null;

    const activeMode: Exclude<TdMode, 'custom'> =
      this.settings.tdMode === 'off'
        ? 'off'
        : this.settings.tdMode === 'translucent_pla'
          ? 'translucent_pla'
          : 'normal_pla';
    const tdScale = MATERIAL_PRESETS[this.settings.materialPreset].tdScale;
    const nextTds = resolveModeFilamentTds(this.defaultBaseTds, activeMode, tdScale);
    this.settings = { ...this.settings, tdMode: activeMode, filamentTds: nextTds };
    this.renderTdFilamentSliders();
    this.sceneCtrl.updateSettings({ tdMode: activeMode, filamentTds: nextTds });

    let maxLayerCount = 0;
    for (const part of resolved.parts) {
      if (part.data.layerCount > maxLayerCount) maxLayerCount = part.data.layerCount;
    }
    const projectName = session.config.projectName?.trim();
    const firstName = resolved.parts[0]?.data.fileName?.trim();
    const displayName = projectName || firstName || 'Assembly';
    this.currentFileName = displayName;
    this.currentLayerCount = Math.max(1, maxLayerCount);
    this.isLoadingModel = false;
    this.setEmptyState(false);
    this.filePillText.textContent = `${displayName} (${this.tr('layersSuffix', { count: this.currentLayerCount })})`;
    this.swatchesEl.innerHTML = colors
      .slice(0, 8)
      .map((c) => `<span class="swatch" style="background:${c}" title="${c}"></span>`)
      .join('');

    this.sceneCtrl.setAssembledData(
      resolved.parts.map((part) => ({
        data: part.data,
        threeMatrix: part.threeMatrix,
        rawName: part.rawName,
        identifyId: part.identifyId,
        instanceId: part.instanceId,
        objectId: part.objectId,
        plateIndex: part.plateIndex,
        matchPriority: part.matchPriority,
      }))
    );
  }

  private async commitAssemblySession(sessionId: string): Promise<void> {
    if (this.disposed) throw new Error('Disposed');
    const session = this.activeAssemblySession;
    if (
      !session ||
      session.cancelled ||
      session.sessionId !== sessionId ||
      session.startSeq !== this.loadSeq
    ) {
      const msg = this.tr('errAssemblySessionMismatch');
      if (!this.disposed) this.showError(msg);
      throw new Error(msg);
    }

    await Promise.allSettled(Array.from(session.tasks));

    if (
      session.cancelled ||
      this.disposed ||
      this.activeAssemblySession !== session ||
      session.startSeq !== this.loadSeq
    ) {
      const msg = this.tr('errAssemblySessionMismatch');
      if (!this.disposed) this.showError(msg);
      throw new Error(msg);
    }

    if (session.plates.size < session.totalPlates) {
      let contiguous = true;
      for (const plateIndex of session.plates.keys()) {
        if (plateIndex > session.totalPlates) {
          contiguous = false;
          break;
        }
      }
      let msg: string;
      if (contiguous) {
        const missing: number[] = [];
        for (let i = 1; i <= session.totalPlates; i++) {
          if (!session.plates.has(i)) missing.push(i);
        }
        msg = this.tr('errAssemblyPlateMissing', { plate: missing.join(', ') });
      } else {
        msg = this.tr('errAssemblyPlateCountMismatch', {
          missing: session.totalPlates - session.plates.size,
          total: session.totalPlates,
          received: session.plates.size,
        });
      }
      this.setLoading(false);
      this.showError(msg);
      throw new Error(msg);
    }
    if (session.modelXml === null || session.settingsXml === null) {
      const msg = this.tr('errAssemblyMetadataMissing');
      this.setLoading(false);
      this.showError(msg);
      throw new Error(msg);
    }

    const sortedPlates = Array.from(session.plates.entries()).sort((a, b) => a[0] - b[0]);
    const plateData: AssemblyPlateResolveInput[] = [];
    let totalObjects = 0;
    for (const [plateIndex, plate] of sortedPlates) {
      plateData.push({
        plateIndex,
        plateOrigin: plate.payload.plateOrigin,
        objects: plate.objects,
      });
      totalObjects += plate.objects.length;
    }

    this.setLoading(true, this.tr('loadingAssemblyMerging', { count: totalObjects }));

    let resolved: ResolvedAssembly;
    try {
      resolved = resolveAssembly({
        modelXml: session.modelXml,
        settingsXml: session.settingsXml,
        plates: plateData,
        filamentColors: session.config.filamentColors,
      });
    } catch (err) {
      const msg = this.translateAssemblyError(err);
      this.setLoading(false);
      this.showError(msg);
      this.sceneCtrl.clearModel();
      this.enterEmptyState();
      throw new Error(msg);
    }

    if (
      session.cancelled ||
      this.disposed ||
      this.activeAssemblySession !== session ||
      session.startSeq !== this.loadSeq
    ) {
      const msg = this.tr('errAssemblySessionMismatch');
      if (!this.disposed) this.showError(msg);
      throw new Error(msg);
    }

    this.applyAssemblyResult(session, resolved);
    this.activeAssemblySession = null;
    this.setLoading(false);
  }

  private onParsed(data: ParsedGcodeData) {
    const meta = this.pendingMeta;
    this.pendingMeta = null;

    if (meta) {
      if (typeof meta.fileName === 'string' && meta.fileName.trim().length > 0) {
        data.fileName = meta.fileName.trim();
      }
      if (Array.isArray(meta.filamentColors) && meta.filamentColors.length > 0) {
        const mergedColors = [...data.filamentColors];
        meta.filamentColors.forEach((rawColor, idx) => {
          const norm = normalizeHexColor(rawColor);
          if (norm) mergedColors[idx] = norm;
        });
        data.filamentColors = mergedColors;
      }
      if (typeof meta.layerHeight === 'number' && Number.isFinite(meta.layerHeight) && meta.layerHeight > 0.02 && meta.layerHeight < 1.5) {
        if (!(data.defaultLayerHeight > 0.02 && data.defaultLayerHeight < 1.5)) {
          data.defaultLayerHeight = meta.layerHeight;
        }
      }
    }

    this.isLoadingModel = false;
    this.currentFileName = data.fileName;
    this.currentLayerCount = data.layerCount;
    this.setEmptyState(false);
    this.filePillText.textContent = `${data.fileName} (${this.tr('layersSuffix', { count: data.layerCount })})`;
    this.swatchesEl.innerHTML = data.filamentColors
      .slice(0, 8)
      .map((c) => `<span class="swatch" style="background:${c}" title="${c}"></span>`)
      .join('');

    this.currentFilamentColors = data.filamentColors;
    const baseTds = computeDefaultFilamentTds(data.filamentColors);
    if (meta && Array.isArray(meta.filamentTds)) {
      meta.filamentTds.forEach((rawTd, idx) => {
        if (idx < baseTds.length && typeof rawTd === 'number' && Number.isFinite(rawTd) && rawTd > 0) {
          baseTds[idx] = Math.max(0.1, Math.min(8.0, +rawTd.toFixed(2)));
        }
      });
    }
    this.defaultBaseTds = baseTds;

    const activeMode: Exclude<TdMode, 'custom'> =
      this.settings.tdMode === 'off'
        ? 'off'
        : this.settings.tdMode === 'translucent_pla'
          ? 'translucent_pla'
          : 'normal_pla';
    const tdScale = MATERIAL_PRESETS[this.settings.materialPreset].tdScale;
    const nextTds = resolveModeFilamentTds(this.defaultBaseTds, activeMode, tdScale);
    this.settings = { ...this.settings, tdMode: activeMode, filamentTds: nextTds };
    this.renderTdFilamentSliders();
    this.sceneCtrl.updateSettings({ tdMode: activeMode, filamentTds: nextTds });
    this.sceneCtrl.setParsedData(data);
  }

  public dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.ptRunId++;
    this.ptDiagUnsubscribe?.();
    this.ptDiagUnsubscribe = null;
    const pendingPreflight = this.ptPreflightResolver;
    this.ptPreflightResolver = null;
    this.ptPreflightInfo = null;
    this.hidePathTracePreflightDialog();
    this.clearPathTraceFinishTimer();
    this.sceneCtrl.releasePathTracingSession();
    this.ptSession = null;
    this.ptState = 'idle';
    this.closePathTraceModalDom();
    pendingPreflight?.(false);
    this.ptBaseline = null;
    this.ptStartSettings = null;
    this.fetchAbortCtrl?.abort();
    this.fetchAbortCtrl = null;
    this.windowAbortCtrl.abort();
    if (this.errorToastTimer !== null) {
      window.clearTimeout(this.errorToastTimer);
      this.errorToastTimer = null;
    }
    if (this.tdSliderTimer !== null) {
      window.clearTimeout(this.tdSliderTimer);
      this.tdSliderTimer = null;
    }
    if (this.lightSliderRaf !== 0) {
      cancelAnimationFrame(this.lightSliderRaf);
      this.lightSliderRaf = 0;
    }
    this.cancelActiveAssembly('Disposed');
    this.rejectAllPendingWorkerRequests(new Error('Disposed'));
    this.worker.terminate();
    this.sceneCtrl.dispose();
  }

  private updateHud(stats: ViewportStats) {
    this.lastStats = stats;
    const viewInfo =
      stats.viewing.preset === 'free'
        ? this.tr('hudFreeView', { dist: stats.viewing.distanceMm, fov: stats.viewing.fovDeg })
        : this.tr('hudPresetView', {
            preset: this.viewLabel(stats.viewing.preset),
            fov: stats.viewing.fovDeg,
            coverage: stats.viewing.apparentCoveragePct,
          });

    this.hudEl.innerHTML = `
      <div class="hud-row"><span>${this.tr('hudDimensions')}</span><strong>${stats.sizeXMm} × ${stats.sizeZMm} × ${stats.sizeYMm}</strong></div>
      <div class="hud-row"><span>${this.tr('hudSegments')}</span><strong>${stats.visibleSegments.toLocaleString()} / ${stats.totalSegments.toLocaleString()}</strong></div>
      <div class="hud-row"><span>${this.tr('hudTriangles')}</span><strong>${stats.triangleCount.toLocaleString()}</strong></div>
      <div class="hud-row"><span>${this.tr('hudParseBuild')}</span><strong>${stats.parseTimeMs} ms / ${stats.buildTimeMs} ms</strong></div>
      <div class="hud-row"><span>${this.tr('hudViewFov')}</span><strong>${viewInfo}</strong></div>
    `;
    this.fallbackWarnEl.style.display = stats.hdriFallbackActive ? 'block' : 'none';
  }

  private initViewCubeTriad() {
    if (!this.vcTriadGroup || this.vcTriadReady) return;
    const svgNs = 'http://www.w3.org/2000/svg';
    const defs: Array<{ label: string; color: string; dx: number; dy: number; dz: number }> = [
      { label: 'X', color: '#ef4444', dx: 1, dy: 0, dz: 0 },
      { label: 'Y', color: '#22c55e', dx: 0, dy: 0, dz: -1 },
      { label: 'Z', color: '#3b82f6', dx: 0, dy: 1, dz: 0 },
    ];
    this.vcAxes = defs.map((d) => {
      const line = document.createElementNS(svgNs, 'line');
      line.setAttribute('x1', '22');
      line.setAttribute('y1', '22');
      line.setAttribute('stroke', d.color);
      line.setAttribute('stroke-width', '1.8');
      line.setAttribute('stroke-linecap', 'round');

      const text = document.createElementNS(svgNs, 'text');
      text.setAttribute('fill', d.color);
      text.setAttribute('font-size', '8');
      text.setAttribute('font-weight', '700');
      text.setAttribute('text-anchor', 'middle');
      text.textContent = d.label;

      this.vcTriadGroup.appendChild(line);
      this.vcTriadGroup.appendChild(text);
      return {
        label: d.label,
        dx: d.dx,
        dy: d.dy,
        dz: d.dz,
        line,
        text,
        px: 22,
        py: 22,
        depth: 0,
      };
    });

    const dot = document.createElementNS(svgNs, 'circle');
    dot.setAttribute('cx', '22');
    dot.setAttribute('cy', '22');
    dot.setAttribute('r', '2');
    dot.setAttribute('fill', '#e2e8f0');
    this.vcTriadGroup.appendChild(dot);
    this.vcOriginDot = dot;
    this.vcTriadReady = true;
    this.vcLastOrder = '';
  }

  private syncViewCube(camQuat: THREE.Quaternion) {
    if (!this.viewCubeEl || !this.vcTriadGroup) return;
    if (!this.vcTriadReady) {
      this.initViewCubeTriad();
    }
    if (Math.abs(camQuat.dot(this.lastVcQuat)) > 0.999999) {
      return;
    }
    this.lastVcQuat.copy(camQuat);

    this.vcRotMat.makeRotationFromQuaternion(camQuat).transpose();
    const e = this.vcRotMat.elements;
    this.viewCubeEl.style.transform =
      `matrix3d(${e[0].toFixed(4)},${(-e[1]).toFixed(4)},${e[2].toFixed(4)},0,` +
      `${(-e[4]).toFixed(4)},${e[5].toFixed(4)},${(-e[6]).toFixed(4)},0,` +
      `${e[8].toFixed(4)},${(-e[9]).toFixed(4)},${e[10].toFixed(4)},0,0,0,0,1)`;

    this.vcInvQuat.copy(camQuat).invert();
    for (let i = 0; i < this.vcAxes.length; i++) {
      const ax = this.vcAxes[i];
      this.vcVec.set(ax.dx, ax.dy, ax.dz).applyQuaternion(this.vcInvQuat);
      ax.px = 22 + this.vcVec.x * 14;
      ax.py = 22 - this.vcVec.y * 14;
      ax.depth = this.vcVec.z;
      ax.line.setAttribute('x2', ax.px.toFixed(1));
      ax.line.setAttribute('y2', ax.py.toFixed(1));
      ax.text.setAttribute('x', (22 + (ax.px - 22) * 1.24).toFixed(1));
      ax.text.setAttribute('y', (22 + (ax.py - 22) * 1.24 + 3).toFixed(1));
    }

    const sorted = [...this.vcAxes].sort((a, b) => a.depth - b.depth);
    const order = sorted[0].label + sorted[1].label + sorted[2].label;
    if (order !== this.vcLastOrder) {
      this.vcLastOrder = order;
      for (let i = 0; i < sorted.length; i++) {
        this.vcTriadGroup.appendChild(sorted[i].line);
        this.vcTriadGroup.appendChild(sorted[i].text);
      }
      if (this.vcOriginDot) {
        this.vcTriadGroup.appendChild(this.vcOriginDot);
      }
    }
  }

  private async handleRenderClick() {
    this.isRendering = true;
    this.updateRenderButtonUi();
    this.setLoading(true, this.tr('loadingRendering'));
    try {
      const result = await this.sceneCtrl.renderSupersampledComparison(this.renderLongSide);
      this.currentResult = result;
      this.showComparisonModal(result);
    } catch (err) {
      console.error('Render failed:', err);
      this.showError(this.tr('errRenderFailed', { error: err instanceof Error ? err.message : String(err) }));
    } finally {
      this.isRendering = false;
      this.updateRenderButtonUi();
      this.setLoading(false);
    }
  }

  private updateRenderButtonUi() {
    if (!this.renderBtn) return;
    const empty = this.emptyStateEl.classList.contains('visible');
    const ptActive = this.ptState !== 'idle';
    this.renderBtn.classList.toggle('pt-mode', this.ptEnabled);
    this.renderBtn.disabled = empty || this.isRendering || ptActive;
    if (this.ptEnabled) {
      this.renderBtnText.textContent = '光追渲染';
    } else {
      this.renderBtnText.textContent = this.isRendering ? this.tr('renderingCta') : this.tr('renderCta');
    }
    this.renderBtn.title = this.ptEnabled
      ? '离线路径追踪渲染当前视角（弹出独立光追窗口）'
      : this.tr('renderHint');
  }

  private clearPathTraceFinishTimer() {
    if (this.ptFinishTimer !== null) {
      window.clearTimeout(this.ptFinishTimer);
      this.ptFinishTimer = null;
    }
  }

  private setPathTraceBackgroundInert(inert: boolean) {
    for (const child of Array.from(this.appShell.children)) {
      if (
        child instanceof HTMLElement &&
        child.id !== 'ptBackdrop' &&
        child.id !== 'ptPreflightBackdrop'
      ) {
        child.inert = inert;
      }
    }
  }

  private renderPathTracePreflightDialog(): void {
    if (!this.ptPreflightTitleEl) return;
    this.ptPreflightTitleEl.textContent = this.tr('ptPreflightTitle');
    this.ptPreflightMessageEl.textContent = this.tr('ptPreflightMessage');
    this.ptPreflightContinueBtn.textContent = this.tr('ptPreflightContinue');
    this.ptPreflightCancelBtn.textContent = this.tr('ptPreflightCancel');
    const info = this.ptPreflightInfo;
    this.ptPreflightDetailEl.hidden = !info;
    if (info?.vram) {
      const peakRatio = info.vramPeakRatio;
      const percent =
        peakRatio === null
          ? '--'
          : Number.isFinite(peakRatio)
            ? (peakRatio * 100).toFixed(1)
            : '∞';
      this.ptPreflightDetailEl.textContent = this.tr('ptPreflightVramDetail', {
        width: info.width,
        height: info.height,
        spp: info.targetSpp,
        peak: formatPathTraceBytes(info.memoryUsedBytes),
        program: formatPathTraceBytes(info.vram.programBytes),
        others: formatPathTraceBytes(info.vram.otherBytes),
        remaining: formatPathTraceBytes(info.vram.remainingBytes),
        total: formatPathTraceBytes(info.vram.totalBytes),
        percent,
      });
    } else {
      this.ptPreflightDetailEl.textContent = info
        ? this.tr('ptPreflightDetail', {
          width: info.width,
          height: info.height,
          spp: info.targetSpp,
          used: formatPathTraceBytes(info.memoryUsedBytes),
          total: formatPathTraceBytes(info.memoryTotalBytes),
          percent: (info.memoryRatio * 100).toFixed(1),
        })
        : '';
    }
  }

  private hidePathTracePreflightDialog(): void {
    if (!this.ptPreflightBackdrop) return;
    this.ptPreflightBackdrop.hidden = true;
    this.ptPreflightBackdrop.classList.remove('open');
    this.ptPreflightBackdrop.setAttribute('aria-hidden', 'true');
  }

  private showPathTracePreflight(info: {
    width: number;
    height: number;
    targetSpp: number;
    memoryUsedBytes: number;
    memoryTotalBytes: number;
    memoryRatio: number;
    vram?: VramTelemetry | null;
    vramPeakRatio?: number | null;
  }): Promise<boolean> {
    this.ptPreflightInfo = {
      ...info,
      vram: info.vram ?? null,
      vramPeakRatio: info.vramPeakRatio ?? null,
    };
    this.ptState = 'preparing';
    this.updateRenderButtonUi();
    this.renderPathTracePreflightDialog();
    this.ptPreflightBackdrop.hidden = false;
    this.ptPreflightBackdrop.classList.add('open');
    this.ptPreflightBackdrop.setAttribute('aria-hidden', 'false');
    this.setPathTraceBackgroundInert(true);
    return new Promise<boolean>((resolve) => {
      this.ptPreflightResolver = resolve;
      requestAnimationFrame(() => {
        if (this.ptPreflightResolver === resolve) {
          this.ptPreflightCancelBtn.focus({ preventScroll: true });
        }
      });
    });
  }

  private continuePathTraceAfterPreflight(): void {
    const resolve = this.ptPreflightResolver;
    if (!resolve) return;
    this.ptPreflightResolver = null;
    this.ptPreflightInfo = null;
    this.hidePathTracePreflightDialog();
    this.setPathTraceBackgroundInert(false);
    this.ptState = 'idle';
    this.updateRenderButtonUi();
    resolve(true);
  }

  private openPathTraceModal(width: number, height: number) {
    this.ptState = 'preparing';
    this.clearPathTraceFinishTimer();
    const canvas = this.ptDisplayCanvas;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      // Keep the presentation canvas transparent so cutout renders retain their alpha channel.
      ctx.clearRect(0, 0, width, height);
    }

    this.ptPlaceholder.classList.remove('pt-hidden');
    this.ptPlaceholder.classList.remove('pt-error-mode');
    this.ptPlaceholderTitle.textContent = '正在构建光追加速结构…';
    this.ptPlaceholderDetail.textContent = '正在准备光追场景与加速结构，请稍候。';
    this.ptStageEl.textContent = '正在构建光追加速结构…';
    this.ptPausedBadge.hidden = true;
    this.ptProgressTrack.setAttribute('aria-valuemax', String(this.ptTargetSpp));
    this.ptProgressTrack.setAttribute('aria-valuenow', '0');
    this.ptProgressFill.style.width = '0%';
    this.ptSppVal.textContent = `0 / ${this.ptTargetSpp}`;
    this.ptMemVal.textContent = '准备中…';
    this.ptMemPct.textContent = '--';
    this.ptMemFill.style.width = '0%';
    this.ptMemTrack.setAttribute('aria-valuenow', '0');
    this.ptMemTrack.classList.remove('pt-memory-warn', 'pt-memory-danger');
    this.ptMemRow.classList.remove('pt-memory-warn', 'pt-memory-danger');
    this.applyVramMode(this.vramStatus);
    this.startVramPolling();
    this.ptElapsedVal.textContent = '0.0 s';
    this.ptRemainingVal.textContent = '计算中…';
    this.ptStopViewBtn.disabled = true;
    this.ptErrorEl.hidden = true;
    this.ptErrorEl.textContent = '';
    this.ptBackdrop.classList.add('open');
    this.ptBackdrop.setAttribute('aria-hidden', 'false');
    this.setPathTraceBackgroundInert(true);
    this.ptModal.focus({ preventScroll: true });
  }

  private closePathTraceModalDom() {
    this.stopVramPolling();
    const activeEl = document.activeElement;
    if (activeEl instanceof HTMLElement && this.ptBackdrop.contains(activeEl)) {
      activeEl.blur();
    }
    this.ptBackdrop.classList.remove('open');
    this.ptBackdrop.setAttribute('aria-hidden', 'true');
    this.setPathTraceBackgroundInert(false);
    this.ptPlaceholder.classList.remove('pt-hidden');
    this.ptPlaceholder.classList.remove('pt-error-mode');
    this.ptErrorEl.hidden = true;
    this.ptErrorEl.textContent = '';
    this.ptPausedBadge.hidden = true;
    this.ptStopViewBtn.disabled = true;
    this.ptMemTrack.classList.remove('pt-memory-warn', 'pt-memory-danger');
    this.ptMemRow.classList.remove('pt-memory-warn', 'pt-memory-danger');
    // Release the 2D presentation backing store after the final DataURL has been captured.
    this.ptDisplayCanvas.width = 0;
    this.ptDisplayCanvas.height = 0;
  }

  private async handlePathTraceClick() {
    if (this.disposed || this.isRendering || this.ptState !== 'idle') return;
    if (this.emptyStateEl.classList.contains('visible') || !this.sceneCtrl.hasRenderableModel()) {
      this.showError('请先加载 G-code 模型后再进行光追渲染。');
      return;
    }

    // Fast preflight BEFORE the raster baseline snapshot or any BVH/geometry allocation.
    let preflight: ReturnType<SceneController['predictPathTracePreflight']>;
    try {
      preflight = this.sceneCtrl.predictPathTracePreflight(this.renderLongSide);
    } catch (err) {
      console.error('Path trace preflight failed:', err);
      this.showError(`无法开始光追渲染：${formatPathTraceError(err)}`);
      return;
    }
    if (this.ptPreflightBusy) return;
    this.ptPreflightBusy = true;
    let vram: VramTelemetry | null = null;
    try {
      vram = await fetchVramTelemetry();
    } finally {
      this.ptPreflightBusy = false;
    }
    this.vramStatus = vram;
    const vramRatio = vram
      ? vramPeakRatio(preflight.usedBytes, vram.remainingBytes)
      : null;
    const memoryRisk = vram
      ? vramRatio !== null && vramRatio >= VRAM_PREFLIGHT_WARN_RATIO
      : isPathTracePreflightMemoryRisk(preflight);
    // With real system VRAM telemetry the VRAM risk decision replaces the browser-budget
    // heuristic. The user still explicitly decides in the warning dialog.
    const allowMemoryOverLimit = memoryRisk || vram !== null;
    // Detection is strictly VRAM-driven: a large/SLOW configuration alone is not an error.
    // (4K/5K at high SPP can be slow while comfortably fitting in remaining VRAM.)
    if (memoryRisk) {
      const proceed = await this.showPathTracePreflight({
        width: preflight.width,
        height: preflight.height,
        targetSpp: this.ptSpp,
        memoryUsedBytes: preflight.usedBytes,
        memoryTotalBytes: preflight.totalBytes,
        memoryRatio: preflight.ratio,
        vram,
        vramPeakRatio: vramRatio,
      });
      if (!proceed || this.disposed || this.ptState !== 'idle') {
        this.updateRenderButtonUi();
        return;
      }
    }

    let baseline: { beforeDataUrl: string; width: number; height: number };
    try {
      baseline = this.sceneCtrl.capturePathTracingBaseline(this.renderLongSide);
    } catch (err) {
      console.error('Path trace baseline capture failed:', err);
      this.showError(`无法开始光追渲染：${formatPathTraceError(err)}`);
      return;
    }

    const runId = ++this.ptRunId;
    const width = baseline.width;
    const height = baseline.height;
    this.ptBaseline = baseline;
    this.ptStartSettings = { ...this.settings, filamentTds: [...this.settings.filamentTds] };
    this.ptTargetSpp = this.ptSpp;
    this.ptDiagModeAtStart = getPathTraceDiagMode();
    this.ptActualSpp = 0;
    this.ptFinishElapsedMs = 0;
    this.ptUsedFallbackHdri = false;
    this.ptSession = null;
    this.openPathTraceModal(width, height);
    this.updateRenderButtonUi();

    // Give the browser two animation frames to paint the modal and the BVH-building hint
    // before synchronous proxy geometry preparation and async BVH construction begin.
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
    if (this.disposed || runId !== this.ptRunId || (this.ptState as string) !== 'preparing') return;

    try {
      const session = this.sceneCtrl.createPathTracingSession({
        width,
        height,
        targetSpp: this.ptTargetSpp,
        hostActive: this.hostActive,
        denoise: this.ptDenoiseEnabled,
        allowMemoryOverLimit,
        onProgress: (progress) => this.onPathTraceProgress(runId, progress),
        onError: (err) => this.onPathTraceError(runId, err),
        onFinished: (info) => this.onPathTraceFinished(runId, info),
      });
      this.ptSession = session;
      session.start();
    } catch (err) {
      console.error('Path trace session creation failed:', err);
      this.onPathTraceError(runId, err);
    }
  }

  private copyPathTraceFrameToDisplay() {
    const canvas = this.ptDisplayCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    try {
      ctx.imageSmoothingEnabled = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(this.sceneCtrl.getPathTraceCanvas(), 0, 0, canvas.width, canvas.height);
    } catch (err) {
      console.warn('[PathTrace] failed to copy progressive frame to modal canvas:', err);
    }
  }

  private updatePathTraceMemory(info: PathTraceProgress) {
    if (info.memoryTotalBytes <= 0) return;
    const ratio = info.memoryUsedBytes / info.memoryTotalBytes;
    const pct = Math.max(0, Math.min(100, ratio * 100));
    this.ptMemVal.textContent = `${formatPathTraceBytes(info.memoryUsedBytes)} / ${formatPathTraceBytes(info.memoryTotalBytes)}`;
    this.ptMemPct.textContent = `${(ratio * 100).toFixed(1)}%`;
    this.ptMemFill.style.width = `${pct.toFixed(1)}%`;
    this.ptMemTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
    this.ptMemTrack.classList.toggle(
      'pt-memory-warn',
      ratio >= 0.7 && ratio < PATH_TRACE_PREFLIGHT_MEMORY_RATIO
    );
    this.ptMemTrack.classList.toggle('pt-memory-danger', ratio >= PATH_TRACE_PREFLIGHT_MEMORY_RATIO);
    this.ptMemRow.classList.toggle(
      'pt-memory-warn',
      ratio >= 0.7 && ratio < PATH_TRACE_PREFLIGHT_MEMORY_RATIO
    );
    this.ptMemRow.classList.toggle('pt-memory-danger', ratio >= PATH_TRACE_PREFLIGHT_MEMORY_RATIO);
  }

  private updateVramLiveUi(status: VramTelemetry): void {
    const total = Math.max(1, status.totalBytes);
    const programPct = Math.min(100, Math.max(0, (status.programBytes / total) * 100));
    const otherPct = Math.min(100 - programPct, Math.max(0, (status.otherBytes / total) * 100));
    this.ptVramProgram.textContent = formatPathTraceBytes(status.programBytes);
    this.ptVramOthers.textContent = formatPathTraceBytes(status.otherBytes);
    this.ptVramRemaining.textContent = formatPathTraceBytes(status.remainingBytes);
    this.ptVramAdapter.textContent = status.adapter;
    this.ptVramAdapter.title = status.adapter;
    this.ptVramProgramFill.style.width = `${programPct.toFixed(2)}%`;
    this.ptVramOtherFill.style.width = `${otherPct.toFixed(2)}%`;
    this.ptVramSub.textContent =
      `总显存 ${formatPathTraceBytes(status.totalBytes)} · 已用 ${formatPathTraceBytes(status.systemUsedBytes)}` +
      `（${((status.systemUsedBytes / total) * 100).toFixed(1)}%）`;
  }

  private applyVramMode(status: VramTelemetry | null): void {
    const live = status !== null;
    this.ptVramLive.hidden = !live;
    this.ptMemEstimate.hidden = live;
    if (status) this.updateVramLiveUi(status);
  }

  private stopVramPolling(): void {
    if (this.vramPollTimer !== null) {
      window.clearTimeout(this.vramPollTimer);
      this.vramPollTimer = null;
    }
  }

  private startVramPolling(): void {
    this.stopVramPolling();
    const tick = async () => {
      this.vramPollTimer = null;
      if (this.disposed || !this.ptBackdrop.classList.contains('open')) return;
      const status = await fetchVramTelemetry();
      if (this.disposed || !this.ptBackdrop.classList.contains('open')) return;
      if (status) {
        this.vramStatus = status;
        this.applyVramMode(status);
      } else if (!this.vramStatus) {
        this.applyVramMode(null);
      }
      this.vramPollTimer = window.setTimeout(() => void tick(), 800);
    };
    this.vramPollTimer = window.setTimeout(() => void tick(), 0);
  }

  private onPathTraceProgress(runId: number, info: PathTraceProgress) {
    if (runId !== this.ptRunId || this.ptState === 'idle' || this.ptState === 'error') return;
    this.updatePathTraceMemory(info);
    if (info.phase === 'building') {
      this.ptState = 'preparing';
      this.ptStageEl.textContent = '正在构建光追加速结构…';
      this.ptRemainingVal.textContent = '计算中…';
      return;
    }

    if (info.phase === 'sampling') {
      this.ptState = 'sampling';
      this.ptTargetSpp = info.targetSpp;
      this.ptUsedFallbackHdri = info.usedFallbackEnvironment;
      const samples = Math.min(info.targetSpp, Math.max(0, info.samples));
      const pct = Math.max(0, Math.min(100, (samples / info.targetSpp) * 100));
      if (info.frameReady) this.copyPathTraceFrameToDisplay();

      this.ptStageEl.textContent = '正在光追采样';
      this.ptProgressFill.style.width = `${pct.toFixed(2)}%`;
      this.ptProgressTrack.setAttribute('aria-valuemax', String(info.targetSpp));
      this.ptProgressTrack.setAttribute('aria-valuenow', String(Math.floor(pct * 10) / 10));
      this.ptSppVal.textContent = `${samples < 1 ? samples.toFixed(2) : samples.toFixed(1)} / ${info.targetSpp}`;
      this.ptElapsedVal.textContent = formatPathTraceClock(info.elapsedMs);
      this.ptRemainingVal.textContent = info.paused
        ? '已暂停'
        : formatPathTraceRemaining(info.remainingMs);
      this.ptPausedBadge.hidden = !info.paused;
      this.ptPausedBadge.textContent = info.paused ? '已暂停（宿主标签页未激活）' : '已暂停';
      this.ptStopViewBtn.disabled = info.completedSpp < 1;

      if (samples > 0) {
        this.ptPlaceholder.classList.add('pt-hidden');
      } else {
        this.ptPlaceholder.classList.remove('pt-hidden');
        this.ptPlaceholder.classList.remove('pt-error-mode');
        this.ptPlaceholderTitle.textContent = '正在光追采样';
        this.ptPlaceholderDetail.textContent =
          '正在编译光追着色器并准备首帧，请稍候…（首次使用显卡编译着色器可能需要数十秒）';
      }
      return;
    }

    if (info.phase === 'denoising' || info.phase === 'presenting') {
      this.ptState = 'finishing';
      this.ptPausedBadge.hidden = true;
      this.ptStopViewBtn.disabled = true;
      this.ptRemainingVal.textContent = '0.0 s';
      this.ptPlaceholder.classList.add('pt-hidden');
      this.ptStageEl.textContent =
        info.phase === 'denoising' ? '正在保细节降噪…' : '正在输出画面…';
      if (info.frameReady) {
        // The final frame was just presented with AgX + sRGB to the WebGL canvas; snapshot it
        // into the 2D presentation canvas synchronously before the WebGL targets are disposed.
        this.copyPathTraceFrameToDisplay();
      }
      return;
    }

    if (info.phase === 'complete') {
      this.ptState = 'finishing';
      this.ptTargetSpp = info.targetSpp;
      this.ptPausedBadge.hidden = true;
      this.ptStageEl.textContent = '渲染完成';
      const shown = info.completedSpp;
      const pct = Math.max(0, Math.min(100, (shown / info.targetSpp) * 100));
      this.ptProgressFill.style.width = `${pct.toFixed(2)}%`;
      this.ptProgressTrack.setAttribute('aria-valuenow', String(shown));
      this.ptSppVal.textContent = `${shown} / ${info.targetSpp}`;
      this.ptElapsedVal.textContent = formatPathTraceClock(info.elapsedMs);
      this.ptRemainingVal.textContent = '0.0 s';
      this.ptStopViewBtn.disabled = true;
      this.ptPlaceholder.classList.add('pt-hidden');
    }
  }

  private onPathTraceFinished(runId: number, info: PathTraceFinishInfo) {
    if (runId !== this.ptRunId || this.ptState !== 'finishing') return;
    this.ptActualSpp = info.completedSpp;
    this.ptFinishElapsedMs = info.elapsedMs;
    this.ptUsedFallbackHdri = info.usedFallbackEnvironment;
    this.clearPathTraceFinishTimer();
    // Keep “渲染完成” visible briefly before switching to the existing image viewer.
    this.ptFinishTimer = window.setTimeout(() => {
      this.ptFinishTimer = null;
      void this.completePathTraceToViewer(runId);
    }, 260);
  }

  private completePathTraceToViewer(runId: number) {
    if (this.disposed || runId !== this.ptRunId || this.ptState !== 'finishing') return;
    const baseline = this.ptBaseline;
    const start = this.ptStartSettings;
    if (!baseline || !start) {
      this.onPathTraceError(runId, new Error('光追结果上下文已丢失，无法打开图片查看器。'));
      return;
    }

    let afterDataUrl: string;
    try {
      afterDataUrl = this.ptDisplayCanvas.toDataURL('image/png');
    } catch (err) {
      this.onPathTraceError(runId, err);
      return;
    }

    const actualSpp = this.ptActualSpp;
    const targetSpp = this.ptTargetSpp;
    const elapsedMs = this.ptFinishElapsedMs;
    const usedFallbackHdri = this.ptUsedFallbackHdri;
    const tdSummary =
      start.tdMode === 'off'
        ? ''
        : start.filamentTds.map((v, i) => `T${i}:${v.toFixed(1)}`).join(' ');
    const result: RenderResult = {
      renderMode: 'pathtrace',
      pathTraceSpp: actualSpp,
      pathTraceTargetSpp: targetSpp,
      beforeDataUrl: baseline.beforeDataUrl,
      afterDataUrl,
      width: baseline.width,
      height: baseline.height,
      supersampleWidth: baseline.width,
      supersampleHeight: baseline.height,
      renderTimeMs: +elapsedMs.toFixed(1),
      usedFallbackHdri,
      hdriPreset: start.hdriPreset,
      materialPreset: start.materialPreset,
      tdMode: start.tdMode,
      tdSummary,
      usedGtao: false,
      viewing: this.sceneCtrl.getViewingTelemetry(),
    };

    // Hand-off first (DataURL is already independent of WebGL), then release every heavy
    // path tracing resource before switching to the lightweight image viewer.
    this.ptRunId++;
    this.clearPathTraceFinishTimer();
    this.sceneCtrl.releasePathTracingSession();
    this.ptSession = null;
    this.closePathTraceModalDom();
    this.ptBaseline = null;
    this.ptStartSettings = null;
    this.ptState = 'idle';
    this.sceneCtrl.resumePreviewAfterPathTracing();
    this.currentResult = result;
    this.showComparisonModal(result);
    this.updateRenderButtonUi();
  }

  private onPathTraceError(runId: number, err: unknown) {
    if (runId !== this.ptRunId || this.ptState === 'idle' || this.ptState === 'error') return;
    this.clearPathTraceFinishTimer();
    this.ptRunId++;
    this.ptState = 'error';
    try {
      this.sceneCtrl.releasePathTracingSession();
    } catch (disposeErr) {
      console.warn('[PathTrace] cleanup after error failed:', disposeErr);
    }
    this.ptSession = null;
    const message = formatPathTraceError(err);
    console.error('Path tracing failed:', err);
    this.ptStageEl.textContent = '渲染失败';
    this.ptPausedBadge.hidden = true;
    this.ptStopViewBtn.disabled = true;
    this.ptRemainingVal.textContent = '--';
    this.ptPlaceholder.classList.remove('pt-hidden');
    this.ptPlaceholder.classList.add('pt-error-mode');
    this.ptPlaceholderTitle.textContent = '光追渲染中断';
    this.ptPlaceholderDetail.textContent = message;
    this.ptErrorEl.textContent = `${message} 可点击右上角 × 或按 Esc 关闭窗口并返回主界面；光追临时资源已释放。`;
    this.ptErrorEl.hidden = false;
    this.updateRenderButtonUi();
  }

  private cancelPathTrace() {
    if (this.ptState === 'idle') return;
    const pendingPreflight = this.ptPreflightResolver;
    this.ptPreflightResolver = null;
    this.ptPreflightInfo = null;
    this.hidePathTracePreflightDialog();
    this.ptRunId++;
    this.clearPathTraceFinishTimer();
    try {
      this.sceneCtrl.releasePathTracingSession();
    } catch (err) {
      console.warn('[PathTrace] cancellation cleanup failed:', err);
    }
    this.ptSession = null;
    this.closePathTraceModalDom();
    this.ptState = 'idle';
    this.ptBaseline = null;
    this.ptStartSettings = null;
    this.sceneCtrl.resumePreviewAfterPathTracing();
    this.updateRenderButtonUi();
    pendingPreflight?.(false);
    if (!this.disposed) {
      try {
        this.renderBtn.focus({ preventScroll: true });
      } catch {
        // Focus is best-effort only; cancellation itself has already completed.
      }
    }
  }

  private syncViewerResultChrome(res: RenderResult) {
    const isPathTrace = res.renderMode === 'pathtrace';
    this.modalTitleEl.textContent = isPathTrace ? '离线路径追踪渲染结果' : this.tr('modalTitle');
    this.compareLeftBadge.textContent = isPathTrace ? '光栅渲染快照' : this.tr('badgeBefore');
    this.compareRightBadge.textContent = isPathTrace
      ? `光追渲染 · ${res.pathTraceSpp ?? 0} SPP${
          this.ptDiagModeAtStart !== 'off' ? ` · 诊断:${this.ptDiagModeAtStart}` : ''
        }`
      : this.tr('badgeAfter');
    this.compareBeforeImg.alt = isPathTrace
      ? '打开光追窗口前的光栅渲染快照'
      : this.tr('altBeforeView');
    this.compareAfterImg.alt = isPathTrace
      ? `光追渲染结果 · ${res.pathTraceSpp ?? 0} SPP`
      : this.tr('altAfterView');
  }

  private updateModalMetaText(res: RenderResult) {
    const viewLabel =
      res.viewing.preset === 'free'
        ? this.tr('modalViewFree', { dist: res.viewing.distanceMm })
        : this.tr('modalViewPreset', {
            preset: this.viewLabel(res.viewing.preset),
            ppi: this.settings.ppi,
            fov: res.viewing.fovDeg,
          });

    const tdText = res.tdMode === 'off' || !res.tdSummary ? this.tr('tdOffSummary') : res.tdSummary;
    const matLabel = this.tr(MATERIAL_KEY_MAP[res.materialPreset]);
    const hdriLabel = this.tr(HDRI_KEY_MAP[res.hdriPreset]);
    const fallbackTag = res.usedFallbackHdri ? this.tr('roomEnvFallbackTag') : '';
    if (res.renderMode === 'pathtrace') {
      const actualSpp = res.pathTraceSpp ?? 0;
      const targetSpp = res.pathTraceTargetSpp ?? actualSpp;
      const sppText =
        actualSpp < targetSpp
          ? `${actualSpp} / ${targetSpp} SPP（提前停止）`
          : `${actualSpp} SPP`;
      this.modalMeta.textContent =
        `离线路径追踪 · ${sppText} · ${hdriLabel}${fallbackTag} · ${matLabel} (${tdText}) · ` +
        `${viewLabel} · 耗时 ${formatPathTraceClock(res.renderTimeMs)} · ${res.width}×${res.height} · 紧框透明裁切`;
      return;
    }
    const renderStats = this.tr('modalRenderStats', {
      ssW: res.supersampleWidth,
      ssH: res.supersampleHeight,
      w: res.width,
      h: res.height,
      ms: res.renderTimeMs,
    });

    this.modalMeta.textContent =
      `${hdriLabel}${fallbackTag} · ` +
      `Neutral${res.usedGtao ? '+GTAO' : ''} · ${matLabel} (${tdText}) · ${viewLabel} · ${renderStats} · 紧框透明裁切`;
  }

  private applyViewerTransform() {
    this.compareWrap.style.width = `${this.viewerNatW}px`;
    this.compareWrap.style.height = `${this.viewerNatH}px`;
    this.compareWrap.style.transform =
      `translate(${this.viewerPanX.toFixed(2)}px, ${this.viewerPanY.toFixed(2)}px) scale(${this.viewerZoom.toFixed(5)})`;
    this.zoomPctText.textContent = `${Math.round(this.viewerZoom * 100)}%`;
  }

  private fitViewerToStage() {
    const sw = Math.max(100, this.compareStage.clientWidth);
    const sh = Math.max(100, this.compareStage.clientHeight);
    const fit = Math.min((sw - 28) / this.viewerNatW, (sh - 28) / this.viewerNatH, 1.0);
    // Allow 4K outputs (~3800 px) to fit completely inside the viewer's shorter stage.
    this.viewerFitZoom = Math.max(0.05, fit);
    this.viewerZoom = this.viewerFitZoom;
    this.viewerPanX = (sw - this.viewerNatW * this.viewerZoom) * 0.5;
    this.viewerPanY = (sh - this.viewerNatH * this.viewerZoom) * 0.5;
    this.applyViewerTransform();
  }

  private zoomViewerAt(nextZoom: number, clientX?: number, clientY?: number) {
    const minZoom = Math.min(0.5, this.viewerFitZoom);
    const clamped = Math.max(minZoom, Math.min(8.0, nextZoom));
    const rect = this.compareStage.getBoundingClientRect();
    const cx = clientX !== undefined ? clientX - rect.left : rect.width * 0.5;
    const cy = clientY !== undefined ? clientY - rect.top : rect.height * 0.5;
    const imgX = (cx - this.viewerPanX) / this.viewerZoom;
    const imgY = (cy - this.viewerPanY) / this.viewerZoom;
    this.viewerZoom = clamped;
    this.viewerPanX = cx - imgX * clamped;
    this.viewerPanY = cy - imgY * clamped;
    this.applyViewerTransform();
  }

  private syncViewerModeUi() {
    const isCompare = this.viewerMode === 'compare';
    this.modeViewBtn.classList.toggle('active', !isCompare);
    this.modeCompareBtn.classList.toggle('active', isCompare);
    this.compareStage.classList.toggle('compare-active', isCompare);
    this.compareBeforeWrap.style.display = isCompare ? 'block' : 'none';
    this.compareLeftBadge.style.display = isCompare && this.compareSplitPct >= 8 ? 'block' : 'none';
    this.compareRightBadge.style.display = isCompare ? 'block' : 'none';
    this.compareHintPill.style.display = isCompare ? 'block' : 'none';
    if (isCompare) {
      this.updateCompareSplit(this.compareSplitPct);
    } else {
      this.compareDivider.style.display = 'none';
    }
  }

  private showComparisonModal(res: RenderResult) {
    this.compareAfterImg.src = res.afterDataUrl;
    this.compareBeforeImg.src = res.beforeDataUrl;
    this.viewerNatW = Math.max(1, res.width);
    this.viewerNatH = Math.max(1, res.height);
    this.viewerMode = 'view';
    this.compareSplitPct = 50;
    this.updateModalMetaText(res);
    this.syncViewerResultChrome(res);
    this.modalBackdrop.classList.add('open');
    this.syncViewerModeUi();
    requestAnimationFrame(() => {
      this.fitViewerToStage();
      this.root.querySelector<HTMLButtonElement>('#closeModalBtn')?.focus({ preventScroll: true });
    });
  }

  private updateCompareSplit(pct: number) {
    const clamped = Math.max(0, Math.min(100, pct));
    this.compareBeforeWrap.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    this.compareDivider.style.left = `${clamped}%`;
    const isCompare = this.viewerMode === 'compare';
    this.compareDivider.style.display = isCompare && clamped > 0.5 && clamped < 99.5 ? 'block' : 'none';
    this.compareLeftBadge.style.display = isCompare && clamped >= 8 ? 'block' : 'none';
  }
}

const appRoot = document.querySelector<HTMLElement>('#app')!;
const initialLocale = resolveLocale(new URLSearchParams(window.location.search).get('lang'));
const webglCheck = checkWebGL2Support(initialLocale);
if (!webglCheck.ok) {
  renderWebGL2ErrorScreen(appRoot, initialLocale, webglCheck.reason);
} else {
  try {
    new App(appRoot, initialLocale);
  } catch (err) {
    renderWebGL2ErrorScreen(appRoot, initialLocale, err instanceof Error ? err.message : String(err));
  }
}
