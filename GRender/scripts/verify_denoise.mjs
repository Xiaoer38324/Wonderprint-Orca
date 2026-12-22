#!/usr/bin/env node
/**
 * Focused A/B verification for the path-tracing detail-preserving denoiser.
 *
 * Loads the 0.08mm multi-color benchmark G-code, renders it twice with the exact same requested
 * resolution / SPP / camera (once with 保细节降噪 ON, once OFF), saves both PNGs and asserts that:
 *   - the denoised frame has substantially lower high-frequency noise energy;
 *   - mean exposure and strong color-stripe edges are preserved;
 *   - the denoise stage/progress appears only when the switch is enabled;
 *   - the requested output resolution and SPP are not reduced.
 *
 * Usage:
 *   npm.cmd run build
 *   node scripts/verify_denoise.mjs
 * Optional env: PT_RES (default 1024), PT_SPP (default 16), PT_ANGLE (d3d11),
 *               PT_MODES=on,off, PT_OUT=...
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_DIR = process.env.PT_OUT
  ? path.resolve(process.env.PT_OUT)
  : path.join(ROOT, 'scripts', 'calibration', 'out', 'denoise_verify');
const GCODE_PATH = path.join(ROOT, 'scripts', 'calibration', 'out', 'bench_curved_multicolor.gcode');
const RES = Number(process.env.PT_RES || 1024);
const SPP = Number(process.env.PT_SPP || 16);
const MODES = (process.env.PT_MODES || 'on,off').split(',').map((s) => s.trim()).filter(Boolean);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Counts live WebGL objects + connected contexts across the whole page lifetime. */
const INSTRUMENTATION = `(() => {
  window.__glContexts = new Set();
  const origGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(type, ...args) {
    if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') window.__glContexts.add(this);
    return origGetContext.call(this, type, ...args);
  };
  const names = {
    texture: ['createTexture', 'deleteTexture'],
    framebuffer: ['createFramebuffer', 'deleteFramebuffer'],
    renderbuffer: ['createRenderbuffer', 'deleteRenderbuffer'],
    buffer: ['createBuffer', 'deleteBuffer'],
    program: ['createProgram', 'deleteProgram'],
  };
  const live = { texture: new Set(), framebuffer: new Set(), renderbuffer: new Set(), buffer: new Set(), program: new Set() };
  const created = { texture: 0, framebuffer: 0, renderbuffer: 0, buffer: 0, program: 0 };
  const deleted = { texture: 0, framebuffer: 0, renderbuffer: 0, buffer: 0, program: 0 };
  for (const [kind, [createName, deleteName]] of Object.entries(names)) {
    const origCreate = WebGL2RenderingContext.prototype[createName];
    WebGL2RenderingContext.prototype[createName] = function(...args) {
      const result = origCreate.apply(this, args);
      if (result) { live[kind].add(result); created[kind]++; }
      return result;
    };
    const origDelete = WebGL2RenderingContext.prototype[deleteName];
    WebGL2RenderingContext.prototype[deleteName] = function(obj) {
      if (obj && live[kind].delete(obj)) deleted[kind]++;
      return origDelete.call(this, obj);
    };
  }
  window.__glSnapshot = () => ({
    connectedContexts: Array.from(window.__glContexts).filter((c) => c.isConnected).length,
    totalContexts: window.__glContexts.size,
    live: Object.fromEntries(Object.entries(live).map(([k, v]) => [k, v.size])),
    created: { ...created },
    deleted: { ...deleted },
  });
})();`;

const BROWSERS = [
  process.env.PT_BROWSER,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
];
const browserPath = BROWSERS.find((p) => p && fs.existsSync(p));
if (!browserPath) throw new Error('No Chromium/Edge binary found. Set PT_BROWSER.');
if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) throw new Error('Run "npm.cmd run build" first.');
if (!fs.existsSync(GCODE_PATH)) throw new Error(`Missing benchmark G-code: ${GCODE_PATH}`);
fs.mkdirSync(OUT_DIR, { recursive: true });

const GiB = 1024 ** 3;
const mockVram = {
  available: true,
  source: 'denoise-verify-mock-vram',
  adapter: 'Denoise verify GPU 12 GB',
  totalBytes: 12 * GiB,
  programBytes: 2 * GiB,
  otherBytes: 3 * GiB,
  systemUsedBytes: 5 * GiB,
  remainingBytes: 7 * GiB,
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
    res.writeHead(404); res.end('Not found'); return;
  }
  res.writeHead(200, {
    'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

class Cdp {
  constructor(wsUrl) {
    this.nextId = 1; this.pending = new Map(); this.onEvent = null;
    this.ws = new WebSocket(wsUrl);
    this.open = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) this.onEvent?.(msg.method, msg.params);
    });
  }
  async send(method, params = {}) {
    await this.open;
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async ev(expression) {
    const res = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (res.exceptionDetails) {
      throw new Error('Page eval error: ' + (res.exceptionDetails.exception?.description || res.exceptionDetails.text));
    }
    return res.result?.value;
  }
}
async function waitUntil(cdp, expr, label, timeoutMs, intervalMs = 100) {
  const t0 = Date.now(); let last;
  while (Date.now() - t0 < timeoutMs) {
    try { last = await cdp.ev(expr); if (last) return last; } catch (err) { last = err.message; }
    await sleep(intervalMs);
  }
  throw new Error(`Timed out waiting for ${label} after ${timeoutMs}ms (last=${JSON.stringify(last)})`);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'grender-denoise-verify-'));
const proc = spawn(browserPath, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${userDataDir}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions',
  '--window-size=1440,940', '--force-device-scale-factor=1', '--ignore-gpu-blocklist', '--enable-gpu',
  `--use-angle=${process.env.PT_ANGLE || 'd3d11'}`, '--enable-unsafe-swiftshader', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
let stderr = '';
proc.stderr.on('data', (d) => { stderr += String(d); if (stderr.length > 20000) stderr = stderr.slice(-20000); });
let cdp;
const pageLogs = [];
const results = {};
let currentStep = 'initialization';

try {
  const portFile = path.join(userDataDir, 'DevToolsActivePort');
  let dbgPort = 0;
  const t0 = Date.now();
  while (!dbgPort && Date.now() - t0 < 20000) {
    if (fs.existsSync(portFile)) {
      const lines = fs.readFileSync(portFile, 'utf-8').trim().split(/\r?\n/);
      if (lines[0]) dbgPort = Number(lines[0]);
    }
    if (!dbgPort) await sleep(150);
  }
  if (!dbgPort) throw new Error('Timed out waiting for DevToolsActivePort');
  const targets = await (await fetch(`http://127.0.0.1:${dbgPort}/json/list`)).json();
  cdp = new Cdp((targets.find((t) => t.type === 'page') || targets[0]).webSocketDebuggerUrl);
  cdp.onEvent = (method, params) => {
    if (method === 'Runtime.consoleAPICalled') {
      pageLogs.push({
        type: params.type,
        text: params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 2000),
      });
    } else if (method === 'Runtime.exceptionThrown') {
      pageLogs.push({ type: 'exception', text: `${params.exceptionDetails.text} ${params.exceptionDetails.exception?.description || ''}`.slice(0, 2000) });
    } else if (method === 'Log.entryAdded' && ['error', 'warning'].includes(params.entry.level)) {
      pageLogs.push({ type: 'log-' + params.entry.level, text: params.entry.text.slice(0, 2000) });
    }
  };
  await cdp.send('Runtime.enable');
  await cdp.send('Page.enable');
  await cdp.send('Log.enable');
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: INSTRUMENTATION });
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: `${baseUrl}/?lang=zh_CN` });

  currentStep = 'app ready';
  await waitUntil(
    cdp,
    `(() => { const segs = document.querySelectorAll('#hud .hud-row strong')[1]?.textContent || ''; return segs && segs !== '--' && !document.querySelector('#loadingPill')?.classList.contains('visible'); })()`,
    'sample ready', 30000
  );
  await sleep(500);
  results.defaults = await cdp.ev(`(() => ({ denoiseChecked: !!document.querySelector('#ptDenoiseChk')?.checked, denoiseExists: !!document.querySelector('#ptDenoiseChk'), ptToggle: !!document.querySelector('#ptEnabledChk')?.checked }))()`);
  assert.equal(results.defaults.denoiseExists, true, '保细节降噪 checkbox must exist');
  assert.equal(results.defaults.denoiseChecked, true, '保细节降噪 must be ON by default');

  currentStep = 'load 0.08mm multi-color benchmark';
  await cdp.ev(`(() => { const c = document.querySelector('#ptEnabledChk'); if (!c.checked) c.click(); return true; })()`);
  await cdp.ev(`window.GRenderBridge.load('/test.gcode')`);
  await sleep(300);
  await waitUntil(
    cdp,
    `(() => { const segs = document.querySelectorAll('#hud .hud-row strong')[1]?.textContent || ''; return segs && segs !== '--' && !document.querySelector('#loadingPill')?.classList.contains('visible') && (document.querySelector('#fileNameText')?.textContent || '').length > 0; })()`,
    'benchmark G-code ready', 120000, 150
  );
  await sleep(600);
  results.gcode = await cdp.ev(`(() => ({ file: document.querySelector('#fileNameText')?.textContent || '', hud: document.querySelector('#hud')?.textContent || '' }))()`);
  for (const [sel, val] of [['#ptResSelect', String(RES)], ['#ptSppSelect', String(SPP)]]) {
    const v = await cdp.ev(`(() => { const s = document.querySelector('${sel}'); s.value = '${val}'; s.dispatchEvent(new Event('change', { bubbles: true })); return s.value; })()`);
    assert.equal(Number(v), Number(val), `${sel} must accept requested value ${val}`);
  }
  results.glBaseline = await cdp.ev(`window.__glSnapshot()`);
  assert.equal(results.glBaseline.connectedContexts, 1, 'one live WebGL context before path tracing');
  results.modes = {};

  for (const mode of MODES) {
    currentStep = `render denoise ${mode}`;
    const want = mode === 'on';
    const cur = await cdp.ev(`!!document.querySelector('#ptDenoiseChk').checked`);
    if (cur !== want) await cdp.ev(`(() => { document.querySelector('#ptDenoiseChk').click(); return true; })()`);
    console.log(`\n=== render denoise ${mode} @ ${RES} / ${SPP} SPP ===`);
    await cdp.ev(`(() => {
      window.__stageLog = []; window.__lastStageLog = '';
      clearInterval(window.__stageTimer);
      window.__stageTimer = setInterval(() => {
        const s = document.querySelector('#ptStage')?.textContent || '';
        if (s !== window.__lastStageLog) { window.__lastStageLog = s; window.__stageLog.push({ t: Math.round(performance.now()), stage: s }); }
      }, 20);
      document.querySelector('#renderBtn').click();
      return true;
    })()`);
    await waitUntil(cdp, `!!document.querySelector('#ptBackdrop')?.classList.contains('open') || !!document.querySelector('#modalBackdrop')?.classList.contains('open')`, 'PT modal open', 5000, 30);
    const started = Date.now();
    let viewerOpen = false;
    while (Date.now() - started < 900000) {
      const st = await cdp.ev(`(() => ({ viewer: !!document.querySelector('#modalBackdrop')?.classList.contains('open'), err: !(document.querySelector('#ptError')?.hidden ?? true), errText: document.querySelector('#ptError')?.textContent || '', stage: document.querySelector('#ptStage')?.textContent || '', spp: document.querySelector('#ptSppVal')?.textContent || '' }))()`);
      if (st.err) throw new Error('PT error: ' + st.errText);
      if (st.viewer) { viewerOpen = true; break; }
      await sleep(200);
    }
    assert.equal(viewerOpen, true, `denoise ${mode}: viewer must open`);
    await sleep(300);
    const wallMs = Date.now() - started;

    const info = await cdp.ev(`(async () => {
      const load = (src) => new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = src; });
      const img = await load(document.querySelector('#compareAfterImg').src);
      const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      const W = c.width, H = c.height;
      const lum = new Float32Array(W * H);
      let opaque = 0, transparent = 0, lumSum = 0, black = 0, maxLum = 0;
      for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        const a = d[i + 3];
        const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
        lum[p] = l;
        if (a < 16) transparent++;
        if (a >= 128) { opaque++; lumSum += l; if (l < 6) black++; if (l > maxLum) maxLum = l; }
      }
      let lapSum = 0, lapCount = 0;
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const p = y * W + x;
        if (d[p * 4 + 3] < 200) continue;
        if ([p - 1, p + 1, p - W, p + W].some((q) => d[q * 4 + 3] < 200)) continue;
        lapSum += Math.abs(4 * lum[p] - lum[p - 1] - lum[p + 1] - lum[p - W] - lum[p + W]);
        lapCount++;
      }
      let edgeGradSum = 0, edgeCount = 0;
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const p = y * W + x;
        if (d[p * 4 + 3] < 200) continue;
        const i = p * 4;
        const gx = Math.abs(d[i] - d[i - 4]) + Math.abs(d[i + 1] - d[i - 3]) + Math.abs(d[i + 2] - d[i - 2]);
        const gy = Math.abs(d[i] - d[i - W * 4]) + Math.abs(d[i + 1] - d[i - W * 4 + 1]) + Math.abs(d[i + 2] - d[i - W * 4 + 2]);
        if (Math.max(gx, gy) > 70) { edgeGradSum += gx + gy; edgeCount++; }
      }
      return {
        width: W, height: H,
        opaquePct: +(opaque / (W * H) * 100).toFixed(1),
        transparentPct: +(transparent / (W * H) * 100).toFixed(1),
        meanLum: +(lumSum / Math.max(1, opaque)).toFixed(2),
        blackPct: +(black / Math.max(1, opaque) * 100).toFixed(2),
        maxLum: +maxLum.toFixed(1),
        meanAbsLaplacian: +(lapSum / Math.max(1, lapCount)).toFixed(3),
        edgeGradMean: +(edgeGradSum / Math.max(1, edgeCount)).toFixed(2),
        edgeCount,
      };
    })()`);
    const chrome = await cdp.ev(`(() => ({ meta: document.querySelector('#modalMeta')?.textContent || '', rightBadge: document.querySelector('#compareRightBadge')?.textContent || '', stageLog: window.__stageLog || [] }))()`);
    const after = await cdp.ev(`document.querySelector('#compareAfterImg').src`);
    assert.match(after, /^data:image\/png;base64,/);
    const file = path.join(OUT_DIR, `denoise_${mode}_${RES}.png`);
    fs.writeFileSync(file, Buffer.from(after.split(',')[1], 'base64'));
    results.modes[mode] = { wallMs, info, ...chrome, png: file, pngBytes: fs.statSync(file).size };
    console.log('stats', JSON.stringify(info));
    console.log('stages', JSON.stringify(chrome.stageLog.map((e) => e.stage)));

    assert.equal(Math.max(info.width, info.height), RES, `denoise ${mode}: output long side must equal requested resolution`);
    assert.match(chrome.rightBadge, new RegExp(`${SPP}\\s*SPP`), `denoise ${mode}: requested SPP must be preserved`);
    assert.match(chrome.meta, new RegExp(`${SPP} SPP`), `denoise ${mode}: viewer meta must report requested SPP`);
    assert.ok(info.transparentPct > 5 && info.opaquePct > 15, `denoise ${mode}: cutout composition expected`);

    await cdp.ev(`(() => { const b = document.querySelector('#closeModalBtn'); if (b) b.click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#modalBackdrop')?.classList.contains('open')`, 'viewer closed', 5000);
    await sleep(500);
  }

  if (results.modes.on && results.modes.off) {
    const on = results.modes.on, off = results.modes.off;
    assert.ok(on.stageLog.some((e) => e.stage === '正在保细节降噪…'), 'denoise ON must show 正在保细节降噪… stage');
    assert.ok(!off.stageLog.some((e) => e.stage === '正在保细节降噪…'), 'denoise OFF must skip the denoise stage');
    assert.ok(
      on.info.meanAbsLaplacian < off.info.meanAbsLaplacian * 0.85,
      `denoised high-frequency noise must drop (on=${on.info.meanAbsLaplacian}, off=${off.info.meanAbsLaplacian})`
    );
    const lumDelta = Math.abs(on.info.meanLum - off.info.meanLum) / Math.max(1, off.info.meanLum);
    assert.ok(lumDelta < 0.15, `mean exposure must stay comparable (on=${on.info.meanLum}, off=${off.info.meanLum})`);
    assert.ok(
      on.info.edgeGradMean > off.info.edgeGradMean * 0.8,
      `strong stripe edges must stay sharp (on=${on.info.edgeGradMean}, off=${off.info.edgeGradMean})`
    );
  }

  results.glAfterComplete = await cdp.ev(`window.__glSnapshot()`);
  results.liveTextureDeltaAfterComplete =
    results.glAfterComplete.live.texture - results.glBaseline.live.texture;
  console.log('GL baseline:', JSON.stringify(results.glBaseline.live));
  console.log('GL after complete:', JSON.stringify(results.glAfterComplete.live));
  console.log('Live texture delta after complete:', results.liveTextureDeltaAfterComplete);
  assert.equal(results.glAfterComplete.connectedContexts, 1, 'no second WebGL context / no context loss');
  assert.ok(
    results.liveTextureDeltaAfterComplete <= 16,
    `denoise / path-trace textures must be released before the viewer (delta=${results.liveTextureDeltaAfterComplete})`
  );

  results.pageWarnings = pageLogs.filter((l) => ['error', 'warning', 'exception'].includes(l.type) && /PathTrace|WebGL|shader/i.test(l.text)).slice(-30);
  fs.writeFileSync(path.join(OUT_DIR, `denoise_verify_${RES}_${SPP}.json`), JSON.stringify(results, null, 2));
  console.log('\nDENOISE VERIFICATION PASSED');
  console.log('Report:', path.join(OUT_DIR, `denoise_verify_${RES}_${SPP}.json`));
} catch (err) {
  console.error(`\n[DENOISE VERIFY FAILED at step: ${currentStep}]`);
  console.error(err);
  if (pageLogs.length) {
    console.error('--- recent page logs ---');
    for (const log of pageLogs.slice(-30)) console.error(`[${log.type}] ${log.text}`);
  }
  if (stderr) console.error('--- browser stderr tail ---\n' + stderr.slice(-2000));
  process.exitCode = 1;
} finally {
  try { cdp?.ws?.close(); } catch { /* ignore */ }
  try { proc.kill(); } catch { /* ignore */ }
  server.close();
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch { /* ignore */ }
}
