/**
 * Path-trace diagnostic mode (controlled-variable test switch).
 *
 * DEFAULT = 'off' => the production path-tracing pipeline is byte-for-byte unchanged: none of
 * the shader patches / overrides in PathTracingSession are applied.
 *
 * How to switch (all three routes edit the same state; it is read once when a path-trace
 * session is created, so change it BEFORE pressing the render button):
 *   1. URL:      ?ptDiag=normal_geo      (also reveals the "PT诊断" dropdown in the top bar;
 *                                         ?ptDiag=1 only reveals the dropdown, mode stays off)
 *   2. Dropdown: top bar "PT诊断" select (only visible when the URL contains ptDiag)
 *   3. Console:  GRenderDiag.setPathTraceDiag('normal_geo')   /   GRenderDiag.setPathTraceDiag('off')
 *                GRenderDiag.pathTraceDiagModes   -> list of valid names
 *                GRenderDiag.lastPathTraceDiagReport -> effective parameters of the last run
 */

export type PathTraceDiagMode =
  | 'off'
  | 'normal_shading'
  | 'normal_geo'
  | 'opaque_1bounce'
  | 'key_light_only'
  | 'raw_no_denoise';

export const PATH_TRACE_DIAG_MODES: readonly PathTraceDiagMode[] = [
  'off',
  'normal_shading',
  'normal_geo',
  'opaque_1bounce',
  'key_light_only',
  'raw_no_denoise',
];

export const PATH_TRACE_DIAG_LABELS: Record<PathTraceDiagMode, string> = {
  off: '关闭（正式渲染）',
  normal_shading: '① normal_shading 着色法线',
  normal_geo: '② normal_geo 几何面法线',
  opaque_1bounce: '③ opaque_1bounce 不透明+1次弹射',
  key_light_only: '④ key_light_only 仅主光(HDR×10%)',
  raw_no_denoise: '⑤ raw_no_denoise 原始累计帧',
};

/** Environment-intensity scale applied by key_light_only (set to 0 for a pure key-light test). */
export const PATH_TRACE_DIAG_KEY_ONLY_ENV_SCALE = 0.1;

export interface PathTraceDiagReport {
  mode: PathTraceDiagMode;
  timestamp: string;
  /** Free-form, JSON-serialisable effective parameters of the run (filled by the session). */
  [key: string]: unknown;
}

export interface GRenderDiagApi {
  readonly pathTraceDiagModes: readonly PathTraceDiagMode[];
  getPathTraceDiag(): PathTraceDiagMode;
  setPathTraceDiag(mode: PathTraceDiagMode | string): PathTraceDiagMode;
  lastPathTraceDiagReport: PathTraceDiagReport | null;
}

declare global {
  interface Window {
    GRenderDiag?: GRenderDiagApi;
  }
}

type Listener = (mode: PathTraceDiagMode) => void;

let currentMode: PathTraceDiagMode = 'off';
let lastReport: PathTraceDiagReport | null = null;
const listeners = new Set<Listener>();

export function parsePathTraceDiagMode(value: unknown): PathTraceDiagMode | null {
  if (typeof value !== 'string') return null;
  const v = value.trim().toLowerCase();
  return (PATH_TRACE_DIAG_MODES as readonly string[]).includes(v) ? (v as PathTraceDiagMode) : null;
}

export function getPathTraceDiagMode(): PathTraceDiagMode {
  return currentMode;
}

export function setPathTraceDiagMode(mode: PathTraceDiagMode | string): PathTraceDiagMode {
  const parsed = parsePathTraceDiagMode(mode);
  if (!parsed) {
    console.warn(
      `[PathTraceDiag] unknown mode "${String(mode)}". Valid: ${PATH_TRACE_DIAG_MODES.join(', ')}`
    );
    return currentMode;
  }
  if (parsed !== currentMode) {
    currentMode = parsed;
    console.info(`[PathTraceDiag] mode -> ${parsed}${parsed === 'off' ? ' (production rendering)' : ''}`);
    for (const l of listeners) l(parsed);
  }
  return currentMode;
}

export function subscribePathTraceDiagMode(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function publishPathTraceDiagReport(report: PathTraceDiagReport): void {
  lastReport = report;
  if (typeof window !== 'undefined' && window.GRenderDiag) {
    window.GRenderDiag.lastPathTraceDiagReport = report;
  }
  console.info('[PathTraceDiag] effective parameters:', report);
}

/** True if the URL asks for the diagnostics UI (any ?ptDiag=... value). */
export function isPathTraceDiagUiRequested(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).has('ptDiag');
}

/** Installs window.GRenderDiag and applies ?ptDiag=<mode>. Idempotent. */
export function installPathTraceDiagnostics(): void {
  if (typeof window === 'undefined') return;
  if (!window.GRenderDiag) {
    window.GRenderDiag = {
      pathTraceDiagModes: PATH_TRACE_DIAG_MODES,
      getPathTraceDiag: () => currentMode,
      setPathTraceDiag: (mode) => setPathTraceDiagMode(mode),
      lastPathTraceDiagReport: lastReport,
    };
  }
  const param = new URLSearchParams(window.location.search).get('ptDiag');
  const parsed = parsePathTraceDiagMode(param);
  if (parsed) setPathTraceDiagMode(parsed);
}
