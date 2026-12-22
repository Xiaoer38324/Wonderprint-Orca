#!/usr/bin/env node
/**
 * Focused path-trace bead / smooth-normal / denoiser / diagnostic probe.
 *
 * Model: built-in 40 mm multi-colour tower by default, or the 0.08 mm bench G-code with
 * PT_DIAG_GCODE=1. It enables path tracing, optionally zooms the interactive camera, renders each
 * requested diagnostic mode in turn, saves PNGs plus window.GRenderDiag.lastPathTraceDiagReport,
 * and prints a JSON summary (probe.json).
 *
 * Usage:
 *   npm.cmd run build
 *   node scripts/probe_pathtrace_beads.mjs
 *
 * Env:
 *   PT_TAG=final              output sub-directory name (default: run)
 *   PT_RES=1024               resolution tier (1024/1920/3840/5120)
 *   PT_SPP=16                 SPP tier (16/32/64/128)
 *   PT_DIAG_ZOOM=8            wheel-zoom steps over the viewport (8 = close-up, 0 = far/whole body)
 *   PT_DIAG_MODES=off,raw_no_denoise,normal_shading,normal_geo,opaque_1bounce,key_light_only
 *   PT_DIAG_GCODE=1           load scripts/calibration/out/bench_curved_multicolor.gcode
 *   PT_DIAG_DENOISE=0         untick the denoise checkbox (the normal/raw diag modes bypass it anyway)
 *   PT_ANGLE=d3d11|swiftshader  PT_OUT=<dir>  PT_BROWSER=<msedge/chrome path>
 *
 * Acceptance reading guide:
 *   normal_shading vs normal_geo : smooth colour roll-off per bead vs per-triangle flat facets
 *   raw_no_denoise vs off        : clean noise but same ridge / roll-off / groove depth
 *   PT report: material.flatShading=false, beadTemplateStats 24v/24t, proxyBoundsCenter≈[0,0,0],
 *              maxAbsProxyCoordinate≈4, rayOffsetMmAtBBoxFarCorner ≈ 5e-4 / ptUnitsPerMm,
 *              shadingNormalGuard.applied=true
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const ROOT = path.resolve(process.cwd());
const DIST_DIR = path.join(ROOT, 'dist');
const TAG = process.env.PT_TAG || 'run';
const OUT_DIR = process.env.PT_OUT
  ? path.resolve(process.env.PT_OUT)
  : path.join(ROOT, 'scripts', 'calibration', 'out', 'pathtrace_beads', TAG);
const GCODE_PATH = path.join(ROOT, 'scripts', 'calibration', 'out', 'bench_curved_multicolor.gcode');
const RES = Number(process.env.PT_RES || 1024);
const SPP = Number(process.env.PT_SPP || 16);
const ZOOM = Number(process.env.PT_DIAG_ZOOM || 0);
const MODES = (process.env.PT_DIAG_MODES || 'off,raw_no_denoise,normal_shading,normal_geo,opaque_1bounce')
  .split(',').map((s) => s.trim()).filter(Boolean);
const USE_GCODE = process.env.PT_DIAG_GCODE === '1';
const DENOISE = process.env.PT_DIAG_DENOISE !== '0';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(OUT_DIR, { recursive: true });

const browserPath = [
  process.env.PT_BROWSER,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((p) => p && fs.existsSync(p));
if (!browserPath) throw new Error('No Chromium/Edge browser found');

const mockVram = {
  available: true,
  source: 'bead-probe-mock-vram',
  adapter: 'Probe GPU 12 GB',
  totalBytes: 12 * 1024 ** 3,
  programBytes: 2 * 1024 ** 3,
  otherBytes: 3 * 1024 ** 3,
  systemUsedBytes: 5 * 1024 ** 3,
  remainingBytes: 7 * 1024 ** 3,
};
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.hdr': 'application/octet-stream' };
const server = http.createServer((req, res) => {
  const u = new URL(req.url || '/', 'http://127.0.0.1');
  if (u.pathname === '/api/vram') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(mockVram));
    return;
  }
  if (u.pathname === '/test.gcode') {
    res.writeHead(200, { 'Content-Type': 'text/plain', 'Content-Length': fs.statSync(GCODE_PATH).size });
    fs.createReadStream(GCODE_PATH).pipe(res);
    return;
  }
  const rel = u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname).replace(/^\/+/, '');
  const file = path.resolve(DIST_DIR, rel);
  if (!file.startsWith(DIST_DIR) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('nf'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

class Cdp {
  constructor(wsUrl) {
    this.nextId = 1; this.pending = new Map(); this.onEvent = null;
    this.ws = new WebSocket(wsUrl);
    this.open = new Promise((res, rej) => { this.ws.addEventListener('open', res, { once: true }); this.ws.addEventListener('error', rej, { once: true }); });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id); this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error))); else resolve(msg.result);
      } else if (msg.method) this.onEvent?.(msg.method, msg.params);
    });
  }
  async send(method, params = {}) { await this.open; const id = this.nextId++; return new Promise((resolve, reject) => { this.pending.set(id, { resolve, reject }); this.ws.send(JSON.stringify({ id, method, params })); }); }
  async ev(expression) {
    const res = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (res.exceptionDetails) throw new Error('eval error: ' + (res.exceptionDetails.exception?.description || res.exceptionDetails.text || JSON.stringify(res.exceptionDetails)));
    return res.result?.value;
  }
}
async function waitUntil(cdp, expr, label, timeoutMs, intervalMs = 100) {
  const t0 = Date.now(); let last;
  while (Date.now() - t0 < timeoutMs) {
    try { last = await cdp.ev(expr); if (last) return last; } catch (e) { last = e.message; }
    await sleep(intervalMs);
  }
  throw new Error(`timeout ${label} (${timeoutMs}ms) last=${JSON.stringify(last)}`);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'grender-bead-probe-'));
const proc = spawn(browserPath, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${userDataDir}`, '--no-first-run', '--no-default-browser-check',
  '--disable-extensions', '--window-size=1440,940', '--force-device-scale-factor=1', '--ignore-gpu-blocklist', '--enable-gpu',
  `--use-angle=${process.env.PT_ANGLE || 'd3d11'}`, '--enable-unsafe-swiftshader', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
let stderr = ''; proc.stderr.on('data', (d) => { stderr += String(d); if (stderr.length > 30000) stderr = stderr.slice(-30000); });
let cdp; const pageLogs = []; const results = { tag: TAG, res: RES, spp: SPP, zoom: ZOOM, useGcode: USE_GCODE, denoise: DENOISE, modes: {} };
try {
  const portFile = path.join(userDataDir, 'DevToolsActivePort');
  let dbgPort = 0; const t0 = Date.now();
  while (!dbgPort && Date.now() - t0 < 20000) {
    if (fs.existsSync(portFile)) { const lines = fs.readFileSync(portFile, 'utf-8').trim().split(/\r?\n/); if (lines[0]) dbgPort = Number(lines[0]); }
    if (!dbgPort) await sleep(150);
  }
  if (!dbgPort) throw new Error('no DevToolsActivePort');
  const targets = await (await fetch(`http://127.0.0.1:${dbgPort}/json/list`)).json();
  cdp = new Cdp((targets.find((t) => t.type === 'page') || targets[0]).webSocketDebuggerUrl);
  cdp.onEvent = (method, params) => {
    if (method === 'Runtime.consoleAPICalled') {
      const text = params.args.map((a) => a.value ?? a.description ?? '').join(' ');
      pageLogs.push({ type: params.type, text: text.slice(0, 3000) });
    } else if (method === 'Runtime.exceptionThrown') {
      pageLogs.push({ type: 'exception', text: `${params.exceptionDetails.text} ${params.exceptionDetails.exception?.description || ''}`.slice(0, 3000) });
    } else if (method === 'Log.entryAdded' && ['error', 'warning'].includes(params.entry.level)) {
      pageLogs.push({ type: 'log-' + params.entry.level, text: params.entry.text.slice(0, 3000) });
    }
  };
  await cdp.send('Runtime.enable'); await cdp.send('Page.enable'); await cdp.send('Log.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: `${baseUrl}/?lang=zh_CN&ptDiag=1` });
  await waitUntil(cdp, `(() => { const segs = document.querySelectorAll('#hud .hud-row strong')[1]?.textContent || ''; return segs && segs !== '--' && !document.querySelector('#loadingPill')?.classList.contains('visible'); })()`, 'sample ready', 45000);
  await sleep(600);
  results.gpu = await cdp.ev(`(() => { const gl = document.querySelector('#viewport canvas')?.getContext('webgl2'); const ext = gl?.getExtension('WEBGL_debug_renderer_info'); return gl && ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown'; })()`);
  console.log('GPU', results.gpu);
  results.diagApi = await cdp.ev(`(() => ({ modes: window.GRenderDiag?.pathTraceDiagModes, current: window.GRenderDiag?.getPathTraceDiag?.() }))()`);
  // Enable path tracing and request resolution/SPP.
  await cdp.ev(`(() => { const c = document.querySelector('#ptEnabledChk'); if (!c.checked) c.click(); return true; })()`);
  for (const [sel, val] of [['#ptResSelect', String(RES)], ['#ptSppSelect', String(SPP)]]) {
    const v = await cdp.ev(`(() => { const s = document.querySelector('${sel}'); s.value = '${val}'; s.dispatchEvent(new Event('change', { bubbles: true })); return s.value; })()`);
    if (Number(v) !== Number(val)) throw new Error(`failed to set ${sel} to ${val}`);
  }
  // Denoise checkbox (default on).
  if (RES > 0) {
    const cur = await cdp.ev(`!!document.querySelector('#ptDenoiseChk')?.checked`);
    if (cur !== DENOISE) await cdp.ev(`(() => { document.querySelector('#ptDenoiseChk').click(); return true; })()`);
  }
  if (USE_GCODE) {
    await cdp.ev(`window.GRenderBridge.load('/test.gcode')`);
    await sleep(400);
    await waitUntil(cdp, `(() => { const segs = document.querySelectorAll('#hud .hud-row strong')[1]?.textContent || ''; return segs && segs !== '--' && !document.querySelector('#loadingPill')?.classList.contains('visible') && (document.querySelector('#fileNameText')?.textContent || '').length > 0; })()`, 'bench gcode ready', 180000, 150);
    await sleep(700);
  }
  results.model = await cdp.ev(`(() => ({ fileName: document.querySelector('#fileNameText')?.textContent || '', hud: document.querySelector('#hud')?.innerText || '' }))()`);
  console.log('MODEL', JSON.stringify(results.model).slice(0, 600));

  if (ZOOM > 0) {
    const canvas = await cdp.ev(`document.querySelector('#viewport canvas').getBoundingClientRect().toJSON()`);
    const cx = Math.round(canvas.x + canvas.width / 2), cy = Math.round(canvas.y + canvas.height / 2);
    // hide sidebar so zoom target isn't covered (wheel goes to canvas anyway)
    await cdp.ev(`(() => { const b = document.querySelector('#sidebarToggleBtn') || document.querySelector('#toggleSidebarBtn'); if (b) b.click(); return true; })()`).catch(() => {});
    for (let i = 0; i < ZOOM; i++) {
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: cx, y: cy, deltaX: 0, deltaY: -400 });
      await sleep(80);
    }
    await sleep(600);
  }
  {
    const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT_DIR, 'viewport.png'), Buffer.from(shot.data, 'base64'));
  }

  for (const mode of MODES) {
    console.log(`\n=== mode=${mode} ${RES}px ${SPP}spp denoise=${DENOISE} zoom=${ZOOM} ===`);
    await cdp.ev(`(() => { window.GRenderDiag.setPathTraceDiag('${mode}'); return window.GRenderDiag.getPathTraceDiag(); })()`);
    await cdp.ev(`(() => { window.__stageLog = []; window.__lastStageLog = ''; clearInterval(window.__stageTimer); window.__stageTimer = setInterval(() => { const s = document.querySelector('#ptStage')?.textContent || ''; if (s !== window.__lastStageLog) { window.__lastStageLog = s; window.__stageLog.push({ t: Math.round(performance.now()), stage: s }); } }, 20); document.querySelector('#renderBtn').click(); return true; })()`);
    await waitUntil(cdp, `!!document.querySelector('#ptBackdrop')?.classList.contains('open') || !!document.querySelector('#modalBackdrop')?.classList.contains('open')`, 'modal open', 8000, 30);
    const started = Date.now();
    let viewerOpen = false;
    let preflight = false;
    while (Date.now() - started < 300000) {
      const st = await cdp.ev(`(() => ({ viewer: !!document.querySelector('#modalBackdrop')?.classList.contains('open'), err: !(document.querySelector('#ptError')?.hidden ?? true), errText: document.querySelector('#ptError')?.textContent || '', stage: document.querySelector('#ptStage')?.textContent || '', spp: document.querySelector('#ptSppVal')?.textContent || '', preflight: !document.querySelector('#ptPreflightBackdrop')?.hidden }))()`);
      if (st.err) throw new Error('PT error: ' + st.errText);
      if (st.preflight) {
        preflight = true;
        await cdp.ev(`(() => { document.querySelector('#ptPreflightContinueBtn')?.click(); return true; })()`);
        await sleep(300);
        continue;
      }
      if (st.viewer) { viewerOpen = true; break; }
      await sleep(200);
    }
    if (!viewerOpen) throw new Error('viewer timeout');
    await sleep(350);
    const wallMs = Date.now() - started;
    const v = await cdp.ev(`(() => {
      const q = (s) => document.querySelector(s);
      return {
        meta: q('#modalMeta')?.textContent || '', w: q('#compareAfterImg')?.naturalWidth || 0, h: q('#compareAfterImg')?.naturalHeight || 0,
        badge: q('#compareRightBadge')?.textContent || '', after: q('#compareAfterImg')?.src || '', before: q('#compareBeforeImg')?.src || '',
        report: window.GRenderDiag?.lastPathTraceDiagReport || null,
        diagMode: window.GRenderDiag?.getPathTraceDiag?.(),
        stageLog: window.__stageLog || [],
        warnings: window.__diagWarnings || [],
      };
    })()`);
    const file = path.join(OUT_DIR, `pt_${mode}.png`);
    if (v.after.startsWith('data:image/png;base64,')) fs.writeFileSync(file, Buffer.from(v.after.split(',')[1], 'base64'));
    if (v.before.startsWith('data:image/png;base64,')) fs.writeFileSync(path.join(OUT_DIR, `raster_${mode}.png`), Buffer.from(v.before.split(',')[1], 'base64'));
    delete v.after; delete v.before;
    results.modes[mode] = { wallMs, preflight, ...v, png: file };
    console.log('meta', JSON.stringify({ w: v.w, h: v.h, meta: v.meta, wallMs }));
    console.log('report', JSON.stringify(v.report));
    const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT_DIR, `viewer_${mode}.png`), Buffer.from(shot.data, 'base64'));
    await cdp.ev(`(() => { document.querySelector('#closeModalBtn')?.click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#modalBackdrop')?.classList.contains('open')`, 'viewer closed', 8000);
    await sleep(600);
  }
  results.logs = pageLogs.filter((l) => !/WebGLPathTracer: This class has been deprecated/.test(l.text)).slice(-60);
  fs.writeFileSync(path.join(OUT_DIR, 'probe.json'), JSON.stringify(results, null, 2));
  console.log('\nPROBE_OK', path.join(OUT_DIR, 'probe.json'));
} catch (e) {
  console.error('PROBE_FAILED', e);
  console.error(JSON.stringify(pageLogs.slice(-25), null, 1));
  console.error(stderr.slice(-1500));
  try { fs.writeFileSync(path.join(OUT_DIR, 'probe_error.json'), JSON.stringify({ results, logs: pageLogs.slice(-60) }, null, 2)); } catch {}
  process.exitCode = 1;
} finally {
  try { cdp?.ws?.close(); } catch {}
  try { proc.kill(); } catch {}
  server.close();
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
