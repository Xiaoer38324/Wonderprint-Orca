#!/usr/bin/env node
/**
 * End-to-end verification for GRender's optional offline path tracing feature.
 *
 * Usage:
 *   npm.cmd run build
 *   node scripts/verify_pathtrace.mjs
 *
 * Optional environment variables:
 *   PT_ANGLE=swiftshader|d3d11   ANGLE backend (default d3d11 for hardware-accelerated Edge)
 *   PT_SPP=16                    SPP used for the first full render / cancel/pause scenarios
 *   PT_HEADED=1                  Run Edge with a visible window instead of headless
 *   PT_OUT=...                   Output directory for screenshots and exported PNGs
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_DIR = process.env.PT_OUT
  ? path.resolve(process.env.PT_OUT)
  : path.join(ROOT, 'scripts', 'calibration', 'out', 'pathtrace_verify');
const EDGE_CANDIDATES = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
];
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.hdr': 'application/octet-stream',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};
const MAIN_SPP = Number(process.env.PT_SPP || 16);
const TARGET_LONG_SIDE = Number(process.env.PT_RES || 1920);
const EARLY_STOP_SPP = 64;
const PAUSE_SPP = 32;
const GiB = 1024 ** 3;
const MiB = 1024 ** 2;
let vramMockState = null;
function makeMockVram(overrides = {}) {
  const totalBytes = overrides.totalBytes ?? 12 * GiB;
  const programBytes = overrides.programBytes ?? 2 * GiB;
  const otherBytes = overrides.otherBytes ?? 3 * GiB;
  return {
    available: true,
    source: 'verify-mock-windows-gpu-counters',
    adapter: 'Verification GPU 12 GB',
    totalBytes,
    programBytes,
    otherBytes,
    systemUsedBytes: programBytes + otherBytes,
    remainingBytes: Math.max(0, totalBytes - programBytes - otherBytes),
    ...overrides,
  };
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findBrowser() {
  const override = process.env.PT_BROWSER;
  if (override && fs.existsSync(override)) return override;
  for (const candidate of EDGE_CANDIDATES) if (fs.existsSync(candidate)) return candidate;
  throw new Error('No Chromium/Edge binary found. Set PT_BROWSER to chrome/msedge.');
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const urlPath = decodeURIComponent(reqUrl.pathname);
    if (urlPath === '/api/vram' || urlPath.endsWith('/api/vram')) {
      if (!vramMockState) {
        res.writeHead(404, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
        res.end('{"available":false}');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(vramMockState));
      return;
    }
    const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    const filePath = path.resolve(DIST_DIR, rel);
    if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.onEvent = null;
    this.openPromise = new Promise((resolve, reject) => {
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
      } else if (msg.method) {
        this.onEvent?.(msg.method, msg.params);
      }
    });
  }
  async send(method, params = {}) {
    await this.openPromise;
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async ev(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(
        'Page eval error: ' +
          (res.exceptionDetails.exception?.description || res.exceptionDetails.text || JSON.stringify(res.exceptionDetails))
      );
    }
    return res.result?.value;
  }
  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

async function waitForDevToolsPort(userDataDir, timeoutMs = 20000) {
  const portFile = path.join(userDataDir, 'DevToolsActivePort');
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (fs.existsSync(portFile)) {
      const txt = fs.readFileSync(portFile, 'utf-8').trim().split(/\r?\n/);
      if (txt[0] && /^\d+$/.test(txt[0].trim())) return Number(txt[0].trim());
    }
    await sleep(150);
  }
  throw new Error('Timed out waiting for DevToolsActivePort');
}

async function waitUntil(cdp, predicateExpr, label, timeoutMs = 60000, intervalMs = 100) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    try {
      last = await cdp.ev(predicateExpr);
      if (last) return last;
    } catch (err) {
      last = err.message;
    }
    await sleep(intervalMs);
  }
  throw new Error(`Timed out waiting for ${label} after ${timeoutMs} ms (last=${JSON.stringify(last)})`);
}

const STATE_EXPR = `(() => {
  const q = (s) => document.querySelector(s);
  return {
    stage: q('#ptStage')?.textContent || '',
    spp: q('#ptSppVal')?.textContent || '',
    elapsed: q('#ptElapsedVal')?.textContent || '',
    remaining: q('#ptRemainingVal')?.textContent || '',
    paused: !(q('#ptPausedBadge')?.hidden ?? true),
    pausedText: q('#ptPausedBadge')?.textContent || '',
    ptOpen: !!q('#ptBackdrop')?.classList.contains('open'),
    viewerOpen: !!q('#modalBackdrop')?.classList.contains('open'),
    errorVisible: !(q('#ptError')?.hidden ?? true),
    errorText: q('#ptError')?.textContent || '',
    placeholderHidden: !!q('#ptPlaceholder')?.classList.contains('pt-hidden'),
    stopDisabled: !!q('#ptStopViewBtn')?.disabled,
    progress: q('#ptProgressFill')?.style.width || '',
    mem: q('#ptMemVal')?.textContent || '',
    memPct: q('#ptMemPct')?.textContent || '',
    memAria: q('#ptMemTrack')?.getAttribute('aria-valuenow') || '',
    memWarn: !!q('.pt-memory-row')?.classList.contains('pt-memory-warn'),
    memDanger: !!q('.pt-memory-row')?.classList.contains('pt-memory-danger'),
    vramLiveHidden: q('#ptVramLive')?.hidden ?? true,
    vramEstimateHidden: q('#ptMemEstimate')?.hidden ?? false,
    vramProgram: q('#ptVramProgram')?.textContent || '',
    vramOthers: q('#ptVramOthers')?.textContent || '',
    vramRemaining: q('#ptVramRemaining')?.textContent || '',
    vramSub: q('#ptVramSub')?.textContent || '',
    vramAdapter: q('#ptVramAdapter')?.textContent || '',
    vramProgramWidth: q('#ptVramProgramFill')?.style.width || '',
    vramOtherWidth: q('#ptVramOtherFill')?.style.width || '',
  };
})()`;

const BASE_STATE_EXPR = `(() => {
  const q = (s) => document.querySelector(s);
  return {
    toggleChecked: !!q('#ptEnabledChk')?.checked,
    renderText: q('#renderBtnText')?.textContent || '',
    renderDisabled: !!q('#renderBtn')?.disabled,
    renderModeClass: !!q('#renderBtn')?.classList.contains('pt-mode'),
    sppSelect: q('#ptSppSelect')?.value || '',
    resSelect: q('#ptResSelect')?.value || '',
    resOptions: Array.from(q('#ptResSelect')?.options || []).map((o) => o.value + ':' + o.textContent),
    fileText: q('#fileNameText')?.textContent || '',
    viewerOpen: !!q('#modalBackdrop')?.classList.contains('open'),
    ptOpen: !!q('#ptBackdrop')?.classList.contains('open'),
  };
})()`;

async function savePngDataUrl(dataUrl, filePath) {
  assert.match(dataUrl, /^data:image\/png;base64,/);
  fs.writeFileSync(filePath, Buffer.from(dataUrl.split(',')[1], 'base64'));
  return fs.statSync(filePath).size;
}

async function screenshot(cdp, filePath) {
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(filePath, Buffer.from(shot.data, 'base64'));
}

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
  window.__downloadCalls = [];
})();`;

async function waitForAppReady(cdp) {
  const info = await cdp.ev(`(async () => {
    const start = performance.now();
    while (performance.now() - start < 30000) {
      const loading = document.querySelector('#loadingPill')?.classList.contains('visible');
      const segs = document.querySelectorAll('#hud .hud-row strong')[1]?.textContent || '';
      if (!loading && segs && segs !== '--') {
        const canvas = document.querySelector('#viewport canvas');
        const gl = canvas?.getContext('webgl2');
        const ext = gl?.getExtension('WEBGL_debug_renderer_info');
        return {
          segs,
          renderer: gl && ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown',
          vendor: gl && ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : 'unknown',
        };
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    throw new Error('GRender sample model load timeout');
  })()`);
  await sleep(600);
  return info;
}

function parseSpp(text) {
  const n = Number.parseFloat(String(text || '').split('/')[0]);
  return Number.isFinite(n) ? n : NaN;
}

async function closeViewerAndWait(cdp) {
  const open = await cdp.ev(`!!document.querySelector('#modalBackdrop')?.classList.contains('open')`);
  if (open) {
    await cdp.ev(`(() => { document.querySelector('#closeModalBtn').click(); return true; })()`);
  }
  await waitUntil(cdp, `!document.querySelector('#modalBackdrop')?.classList.contains('open')`, 'viewer closed', 5000);
  await sleep(250);
}

async function setToggle(cdp, enabled) {
  const current = await cdp.ev(`!!document.querySelector('#ptEnabledChk').checked`);
  if (current !== enabled) {
    await cdp.ev(`(() => { document.querySelector('#ptEnabledChk').click(); return true; })()`);
  }
  const after = await cdp.ev(BASE_STATE_EXPR);
  assert.equal(after.toggleChecked, enabled, 'path trace toggle state');
}

async function setSpp(cdp, spp) {
  const value = await cdp.ev(`(() => {
    const s = document.querySelector('#ptSppSelect');
    s.value = '${spp}';
    s.dispatchEvent(new Event('change', { bubbles: true }));
    return s.value;
  })()`);
  assert.equal(Number(value), spp, 'SPP preset select');
}

async function setResolution(cdp, longSide) {
  const value = await cdp.ev(`(() => {
    const s = document.querySelector('#ptResSelect');
    s.value = '${longSide}';
    s.dispatchEvent(new Event('change', { bubbles: true }));
    return s.value;
  })()`);
  assert.equal(Number(value), longSide, 'render resolution select');
}

async function startPathTraceAndWaitSampling(cdp, minSpp = 0, label = 'sampling') {
  await cdp.ev(`(() => { document.querySelector('#renderBtn').click(); return true; })()`);
  await waitUntil(cdp, `!!document.querySelector('#ptBackdrop')?.classList.contains('open')`, `${label}: modal open`, 4000, 50);
  const sampled = await cdp.ev(`(async () => {
    const start = performance.now();
    while (performance.now() - start < 190000) {
      const stage = document.querySelector('#ptStage')?.textContent || '';
      const err = document.querySelector('#ptError');
      if (err && !err.hidden) throw new Error('PT error: ' + err.textContent);
      const viewer = document.querySelector('#modalBackdrop')?.classList.contains('open');
      const val = Number.parseFloat((document.querySelector('#ptSppVal')?.textContent || '').split('/')[0]);
      if (viewer) return { viewer: true, stage, val };
      if (stage === '正在光追采样' && Number.isFinite(val) && val >= ${minSpp}) return { viewer: false, stage, val };
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    throw new Error('Timeout waiting for path trace sampling');
  })()`);
  return sampled;
}

async function waitForViewer(cdp, label, timeoutMs = 190000) {
  await waitUntil(cdp, `!!document.querySelector('#modalBackdrop')?.classList.contains('open')`, `${label}: viewer open`, timeoutMs, 80);
  return cdp.ev(`(() => {
    const q = (s) => document.querySelector(s);
    return {
      title: q('#modalTitle')?.textContent || '',
      meta: q('#modalMeta')?.textContent || '',
      leftBadge: q('#compareLeftBadge')?.textContent || '',
      rightBadge: q('#compareRightBadge')?.textContent || '',
      after: q('#compareAfterImg')?.src || '',
      before: q('#compareBeforeImg')?.src || '',
      w: q('#compareAfterImg')?.naturalWidth || 0,
      h: q('#compareAfterImg')?.naturalHeight || 0,
      ptOpen: !!q('#ptBackdrop')?.classList.contains('open'),
      viewerOpen: !!q('#modalBackdrop')?.classList.contains('open'),
      toggleChecked: !!q('#ptEnabledChk')?.checked,
    };
  })()`);
}

async function clickCdp(cdp, x, y) {
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browserPath = findBrowser();
  const { server, port } = await startStaticServer();
  vramMockState = makeMockVram();
  const baseUrl = `http://127.0.0.1:${port}`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'grender-pathtrace-verify-'));
  const angle = process.env.PT_ANGLE || 'd3d11';
  const headed = process.env.PT_HEADED === '1';
  const proc = spawn(
    browserPath,
    [
      ...(headed ? ['--window-position=30,30'] : ['--headless=new']),
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--window-size=1440,940',
      '--force-device-scale-factor=1',
      '--ignore-gpu-blocklist',
      '--enable-gpu',
      `--use-angle=${angle}`,
      '--enable-unsafe-swiftshader',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );
  let browserStderr = '';
  proc.stderr.on('data', (d) => {
    browserStderr += String(d);
    if (browserStderr.length > 20000) browserStderr = browserStderr.slice(-20000);
  });

  let cdp;
  const pageLogs = [];
  const results = {};
  let currentStep = 'initialization';
  try {
    const dbgPort = await waitForDevToolsPort(userDataDir);
    const targets = await (await fetch(`http://127.0.0.1:${dbgPort}/json/list`)).json();
    const target = targets.find((t) => t.type === 'page') || targets[0];
    cdp = new CdpClient(target.webSocketDebuggerUrl);
    cdp.onEvent = (method, params) => {
      if (method === 'Runtime.exceptionThrown') {
        const d = params.exceptionDetails;
        pageLogs.push({ type: 'exception', text: `${d.text} ${d.exception?.description || ''}`.slice(0, 1400) });
      } else if (method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(params.type)) {
        pageLogs.push({ type: params.type, text: params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 1400) });
      } else if (method === 'Log.entryAdded' && ['error', 'warning'].includes(params.entry.level)) {
        pageLogs.push({ type: `log-${params.entry.level}`, text: params.entry.text.slice(0, 1400) });
      }
      if (pageLogs.length > 120) pageLogs.shift();
    };
    await cdp.send('Runtime.enable');
    await cdp.send('Page.enable');
    await cdp.send('Log.enable');
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: INSTRUMENTATION });
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    // 0) Host contract: Wonderprint-Orca dispatches multi-plate assembly jobs only after the
    // real bridge reports __grenderReady === true. Without it the host's 1200×50ms polling
    // loop makes "send all to render" appear frozen for ~60 seconds.
    currentStep = 'Wonderprint-Orca embedded bridge readiness contract';
    await cdp.send('Page.navigate', { url: `${baseUrl}/?embedded=1&empty=1&lang=zh_CN` });
    await waitUntil(cdp, `!!window.GRenderBridge`, 'bridge object present', 15000, 30);
    const bridgeReady = await cdp.ev(`(async () => {
      const started = performance.now();
      let attempts = 0;
      let bridge = window.GRenderBridge;
      while (attempts < 1200 && performance.now() - started < 10000) {
        bridge = window.GRenderBridge;
        if (bridge && bridge.__grenderReady === true) break;
        attempts++;
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      const required = ['load', 'clear', 'setActive', 'setLanguage', 'dispose', 'beginAssemblySession', 'pushAssemblyPlate', 'pushAssemblyMetadata', 'commitAssemblySession'];
      const methods = {};
      for (const name of required) methods[name] = typeof bridge?.[name];
      return {
        ready: bridge?.__grenderReady === true,
        attempts,
        elapsedMs: Math.round(performance.now() - started),
        methods,
        emptyStateVisible: !!document.querySelector('#emptyState')?.classList.contains('visible'),
      };
    })()`);
    assert.equal(bridgeReady.ready, true, 'real GRenderBridge must expose __grenderReady === true');
    assert.ok(
      bridgeReady.attempts <= 3,
      `host readiness poll should resolve immediately (attempts=${bridgeReady.attempts}, elapsed=${bridgeReady.elapsedMs}ms)`
    );
    for (const [name, type] of Object.entries(bridgeReady.methods)) {
      assert.equal(type, 'function', `bridge method ${name} must exist for Wonderprint-Orca`);
    }
    results.bridgeReady = bridgeReady;
    console.log('Host bridge readiness:', JSON.stringify(bridgeReady));

    await cdp.send('Page.navigate', { url: `${baseUrl}/?lang=zh_CN` });

    currentStep = 'wait for built-in sample model';
    const gpu = await waitForAppReady(cdp);
    console.log('GPU:', gpu.renderer, '| sample segs', gpu.segs);

    // 1) Default state must be the unchanged raster workflow.
    currentStep = 'default toggle/text';
    let base = await cdp.ev(BASE_STATE_EXPR);
    assert.equal(base.toggleChecked, false, 'path tracing must be off by default');
    assert.equal(base.renderText, '渲染出图 (2× 超采样)', 'original render CTA when off');
    assert.equal(base.renderModeClass, false, 'no path-trace CTA styling when off');
    assert.equal(base.sppSelect, '64', 'default SPP preset');
    assert.equal(base.resSelect, '1920', 'default render resolution');
    assert.deepEqual(
      base.resOptions,
      ['1024:低 · 1K', '1920:中 · 2K', '3840:高 · 4K', '5120:豪华 · 5K'],
      'four resolution tiers must be available'
    );
    assert.equal(base.ptOpen, false);
    results.defaultState = base;
    await screenshot(cdp, path.join(OUT_DIR, '01_default.png'));

    if (TARGET_LONG_SIDE !== 1920) {
      await setResolution(cdp, TARGET_LONG_SIDE);
    }

    currentStep = 'original raster render (toggle off)';
    await cdp.ev(`(() => { document.querySelector('#renderBtn').click(); return true; })()`);
    await waitUntil(cdp, `!!document.querySelector('#modalBackdrop')?.classList.contains('open')`, 'raster viewer open', 60000);
    const rasterViewer = await cdp.ev(`(() => {
      const q = (s) => document.querySelector(s);
      return {
        title: q('#modalTitle')?.textContent || '',
        meta: q('#modalMeta')?.textContent || '',
        rightBadge: q('#compareRightBadge')?.textContent || '',
        leftBadge: q('#compareLeftBadge')?.textContent || '',
        renderText: q('#renderBtnText')?.textContent || '',
      };
    })()`);
    assert.equal(rasterViewer.rightBadge, '真实光照 2× 超采样', 'raster badge unchanged');
    assert.match(rasterViewer.meta, /Neutral/, 'raster viewer still uses original Neutral pipeline');
    assert.match(rasterViewer.meta, /紧框透明裁切/, 'raster render should also be a tight transparent cutout');
    assert.equal(rasterViewer.renderText, '渲染出图 (2× 超采样)', 'raster CTA restored');
    results.rasterViewer = rasterViewer;
    const rasterCutout = await cdp.ev(`(async () => {
      const load = (src) => new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = src; });
      const img = await load(document.querySelector('#compareAfterImg').src);
      const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const x = c.getContext('2d'); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      let transparent = 0, opaque = 0, lumSum = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 16) transparent++;
        if (d[i + 3] > 128) { opaque++; lumSum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; }
      }
      const cornerAlpha = [d[3], d[(c.width - 1) * 4 + 3], d[(c.height - 1) * c.width * 4 + 3], d[d.length - 1]];
      return { width: c.width, height: c.height, transparentPct: +(transparent / (d.length / 4) * 100).toFixed(1), meanOpaqueLum: +(lumSum / Math.max(1, opaque)).toFixed(1), cornerAlpha };
    })()`);
    assert.equal(Math.max(rasterCutout.width, rasterCutout.height), TARGET_LONG_SIDE, 'raster render should match the selected long-side resolution');
    assert.ok(rasterCutout.transparentPct > 5 && rasterCutout.transparentPct < 85, 'raster cutout should remove surrounding background');
    assert.deepEqual(rasterCutout.cornerAlpha, [0, 0, 0, 0], 'raster cutout corners must be transparent');
    assert.ok(rasterCutout.meanOpaqueLum > 20, 'raster model pixels should remain visible');
    results.rasterCutout = rasterCutout;
    await closeViewerAndWait(cdp);
    assert.equal((await cdp.ev(BASE_STATE_EXPR)).renderText, '渲染出图 (2× 超采样)');

    // 2) Toggle on -> CTA text changes; no modal until render is clicked.
    currentStep = 'enable toggle + CTA text';
    await setToggle(cdp, true);
    base = await cdp.ev(BASE_STATE_EXPR);
    assert.equal(base.renderText, '光追渲染', 'path tracing CTA when enabled');
    assert.equal(base.renderModeClass, true, 'path-trace CTA style class');
    assert.equal(base.ptOpen, false, 'toggle alone must not open render modal');
    await setSpp(cdp, MAIN_SPP);
    results.enabledState = base;

    // 2a) Preflight warning when estimated peak reaches 90% of the currently REMAINING VRAM.
    // No BVH/baseline may start before the user decides.
    currentStep = 'preflight VRAM-risk warning + localization';
    vramMockState = makeMockVram({
      totalBytes: 12 * GiB,
      programBytes: 2 * GiB,
      otherBytes: 9 * GiB,
    });
    await setResolution(cdp, 3840);
    await setSpp(cdp, 64);
    const PREFLIGHT_STATE_EXPR = `(() => {
      const q = (s) => document.querySelector(s);
      return {
        open: q('#ptPreflightBackdrop') ? !q('#ptPreflightBackdrop').hidden : false,
        title: q('#ptPreflightTitle')?.textContent || '',
        message: q('#ptPreflightMessage')?.textContent || '',
        detail: q('#ptPreflightDetail')?.textContent || '',
        continueText: q('#ptPreflightContinueBtn')?.textContent || '',
        cancelText: q('#ptPreflightCancelBtn')?.textContent || '',
        active: document.activeElement?.id || '',
        renderDisabled: !!q('#renderBtn')?.disabled,
        ptOpen: !!q('#ptBackdrop')?.classList.contains('open'),
        viewerOpen: !!q('#modalBackdrop')?.classList.contains('open'),
      };
    })()`;
    await cdp.ev(`(() => { document.querySelector('#renderBtn').click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#ptPreflightBackdrop')?.hidden`, 'workload preflight dialog', 5000);
    await sleep(120);
    const preflightWorkload = await cdp.ev(PREFLIGHT_STATE_EXPR);
    assert.equal(preflightWorkload.open, true, 'preflight dialog must be open');
    assert.equal(preflightWorkload.title, '光追渲染预检');
    assert.equal(preflightWorkload.message, '该渲染配置可能对于您的设备太过艰难，可能会出现错误，是否继续');
    assert.equal(preflightWorkload.continueText, '坚持渲染');
    assert.equal(preflightWorkload.cancelText, '取消渲染');
    // The predicted frame now intersects the whole-model tight bounds with the current viewport
    // (the default view cuts the lowest part of the base off-screen); it must match what the user
    // actually sees instead of silently rendering off-screen whole-object bounds.
    assert.match(preflightWorkload.detail, /3694 × 3840/, 'preflight shows the predicted visible-view frame size');
    assert.match(preflightWorkload.detail, /64 SPP/, 'preflight shows the target SPP');
    assert.match(preflightWorkload.detail, /预计新增显存/, 'preflight explains the estimated additional VRAM');
    assert.match(preflightWorkload.detail, /其他软件 9\.00 GB/, 'preflight includes other applications VRAM');
    assert.match(preflightWorkload.detail, /剩余显存 1\.00 GB/, 'preflight includes currently remaining VRAM');
    assert.match(preflightWorkload.detail, /总显存 12\.00 GB/, 'preflight includes total VRAM');
    // Visible-view framing can push the estimate slightly above the remaining 1 GB budget.
    assert.match(preflightWorkload.detail, /预计峰值\/剩余 = \d{2,3}\.\d%/, 'warning is driven by peak vs remaining VRAM');
    assert.equal(preflightWorkload.active, 'ptPreflightCancelBtn', 'safe cancel action is focused first');
    assert.equal(preflightWorkload.renderDisabled, true, 'render CTA is locked while preflight is open');
    assert.equal(preflightWorkload.ptOpen, false, 'no baseline/BVH modal may start before the user decides');
    assert.equal(preflightWorkload.viewerOpen, false);
    results.preflightWorkload = preflightWorkload;
    await screenshot(cdp, path.join(OUT_DIR, 'preflight_workload.png'));

    const preflightLocales = [];
    for (const lang of ['en', 'ja', 'de', 'zh_TW', 'fr', 'ko', 'ru', 'vi']) {
      await cdp.ev(`(() => { window.GRenderBridge.setLanguage('${lang}'); return true; })()`);
      await sleep(120);
      const localized = await cdp.ev(PREFLIGHT_STATE_EXPR);
      assert.equal(localized.open, true, `preflight stays open in ${lang}`);
      assert.ok(localized.title && localized.message && localized.detail, `preflight text must exist in ${lang}`);
      assert.ok(localized.continueText && localized.cancelText, `preflight buttons must exist in ${lang}`);
      assert.match(localized.detail, /\d/, `preflight detail keeps dynamic values in ${lang}`);
      preflightLocales.push({ lang, ...localized });
    }
    assert.match(preflightLocales[0].message, /too demanding/i, 'English preflight message');
    assert.match(preflightLocales[0].continueText, /continue/i);
    assert.match(preflightLocales[1].message, /続行/, 'Japanese preflight message');
    assert.match(preflightLocales[3].message, /是否繼續/, 'Traditional Chinese preflight message');
    results.preflightLocales = preflightLocales;
    await cdp.ev(`(() => { window.GRenderBridge.setLanguage('zh_CN'); return true; })()`);
    await sleep(150);

    // Cancel must close the warning without starting any path-trace work.
    await cdp.ev(`(() => { document.querySelector('#ptPreflightCancelBtn').click(); return true; })()`);
    await waitUntil(cdp, `document.querySelector('#ptPreflightBackdrop')?.hidden === true`, 'preflight cancel closes dialog', 5000);
    await sleep(150);
    const afterPreflightCancel = await cdp.ev(`(() => {
      const q = (s) => document.querySelector(s);
      return { renderDisabled: !!q('#renderBtn')?.disabled, ptOpen: !!q('#ptBackdrop')?.classList.contains('open'), dialogHidden: q('#ptPreflightBackdrop')?.hidden === true, errorVisible: !q('#ptError')?.hidden };
    })()`);
    assert.equal(afterPreflightCancel.renderDisabled, false, 'cancel restores the render CTA');
    assert.equal(afterPreflightCancel.ptOpen, false, 'cancel does not open the path trace modal');
    assert.equal(afterPreflightCancel.dialogHidden, true);
    results.preflightCancel = afterPreflightCancel;

    // Insist on rendering: the normal PT modal must open with the warning bypassed; cancel it
    // immediately so verification does not spend minutes on a 4K 64 SPP run.
    await cdp.ev(`(() => { document.querySelector('#renderBtn').click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#ptPreflightBackdrop')?.hidden`, 'preflight dialog repeats', 5000);
    await cdp.ev(`(() => { document.querySelector('#ptPreflightContinueBtn').click(); return true; })()`);
    await waitUntil(cdp, `!!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'PT modal opens after insisting', 20000);
    const afterInsist = await cdp.ev(`(() => {
      const q = (s) => document.querySelector(s);
      return { preflightHidden: q('#ptPreflightBackdrop')?.hidden === true, ptOpen: !!q('#ptBackdrop')?.classList.contains('open'), errorVisible: !q('#ptError')?.hidden, errorText: q('#ptError')?.textContent || '' };
    })()`);
    assert.equal(afterInsist.preflightHidden, true);
    assert.equal(afterInsist.ptOpen, true, 'insist must proceed past the risk warning');
    results.preflightInsist = afterInsist;
    await cdp.ev(`(() => { document.querySelector('#ptCloseBtn').click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'insisted render cancelled', 5000);
    await sleep(300);
    vramMockState = makeMockVram();
    await setResolution(cdp, TARGET_LONG_SIDE);
    await setSpp(cdp, MAIN_SPP);

    // 2b) Regression: a slow/high-workload configuration with plenty of free VRAM must NOT warn.
    // The earlier static "pixel × SPP >= 600M" heuristic was a false positive (4K64 at 16% of
    // remaining VRAM) and has been removed.
    currentStep = 'no false-positive warning for high workload with enough VRAM';
    await setResolution(cdp, 3840);
    await setSpp(cdp, 64);
    await cdp.ev(`(() => { document.querySelector('#renderBtn').click(); return true; })()`);
    await waitUntil(cdp, `!!document.querySelector('#ptBackdrop')?.classList.contains('open')`, '4K64 opens directly without preflight warning', 20000);
    const noFalseWorkloadWarning = await cdp.ev(`(() => {
      const q = (s) => document.querySelector(s);
      return { preflightHidden: q('#ptPreflightBackdrop')?.hidden === true, ptOpen: !!q('#ptBackdrop')?.classList.contains('open'), errorVisible: !q('#ptError')?.hidden };
    })()`);
    assert.equal(noFalseWorkloadWarning.preflightHidden, true, '4K64 with ample remaining VRAM must not show a warning');
    assert.equal(noFalseWorkloadWarning.ptOpen, true, '4K64 must go straight to the path-trace modal');
    assert.equal(noFalseWorkloadWarning.errorVisible, false);
    results.noFalseWorkloadWarning = noFalseWorkloadWarning;
    await cdp.ev(`(() => { document.querySelector('#ptCloseBtn').click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'no-warning 4K64 cancelled', 5000);
    await sleep(300);
    await setResolution(cdp, TARGET_LONG_SIDE);
    await setSpp(cdp, MAIN_SPP);

    // 2c) Another VRAM-risk trigger: only 120 MB remaining while 5K16 needs ~1.61 GB estimated.
    currentStep = 'preflight memory-over-limit warning';
    vramMockState = makeMockVram({
      totalBytes: 12 * GiB,
      programBytes: 2 * GiB,
      otherBytes: 10 * GiB - 120 * MiB,
    });
    await setResolution(cdp, 5120);
    await setSpp(cdp, 16);
    await cdp.ev(`(() => { document.querySelector('#renderBtn').click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#ptPreflightBackdrop')?.hidden`, 'memory preflight dialog', 5000);
    const preflightMemory = await cdp.ev(PREFLIGHT_STATE_EXPR);
    assert.equal(preflightMemory.open, true);
    assert.equal(preflightMemory.message, '该渲染配置可能对于您的设备太过艰难，可能会出现错误，是否继续');
    assert.match(preflightMemory.detail, /4925 × 5120/, '5K memory-warning visible-view frame dimensions');
    assert.match(preflightMemory.detail, /\d+\.\d+%/, 'memory-warning detail includes a percentage');
    assert.match(preflightMemory.detail, /剩余显存 120 MB/, 'VRAM warning compares against the actual remaining VRAM');
    assert.match(preflightMemory.detail, /其他软件 9\.88 GB/, 'VRAM warning includes other applications usage');
    assert.equal(preflightMemory.ptOpen, false);
    results.preflightMemory = preflightMemory;
    await screenshot(cdp, path.join(OUT_DIR, 'preflight_memory.png'));
    await cdp.ev(`(() => { document.querySelector('#ptPreflightCancelBtn').click(); return true; })()`);
    await waitUntil(cdp, `document.querySelector('#ptPreflightBackdrop')?.hidden === true`, 'memory preflight cancelled', 5000);
    vramMockState = makeMockVram();
    await setResolution(cdp, TARGET_LONG_SIDE);
    await setSpp(cdp, MAIN_SPP);
    await sleep(200);

    const glBaseline = await cdp.ev(`window.__glSnapshot()`);
    results.glBaseline = glBaseline;
    assert.equal(glBaseline.connectedContexts, 1, 'single live WebGL context before path tracing');

    currentStep = 'start main path trace';
    const startTime = Date.now();
    await cdp.ev(`(() => {
      window.__ptStageHistory = [];
      window.__lastPtStage = '';
      window.__ptStageTimer = setInterval(() => {
        const stage = document.querySelector('#ptStage')?.textContent || '';
        if (stage !== window.__lastPtStage) {
          window.__lastPtStage = stage;
          window.__ptStageHistory.push({ t: Math.round(performance.now()), stage });
        }
      }, 20);
      document.querySelector('#renderBtn').click();
      return true;
    })()`);
    await waitUntil(cdp, `!!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'path trace modal open', 3000, 30);
    const initialModal = await cdp.ev(STATE_EXPR);
    assert.equal(initialModal.stage, '正在构建光追加速结构…', 'BVH hint must appear immediately');
    assert.equal(initialModal.spp, `0 / ${MAIN_SPP}`);
    assert.equal(initialModal.viewerOpen, false);
    results.initialModal = initialModal;

    await waitUntil(cdp, `document.querySelector('#ptStage')?.textContent === '正在光追采样'`, 'sampling stage', 5000, 30);
    await waitUntil(cdp, `document.querySelector('#ptVramProgram')?.textContent !== '--'`, 'live system VRAM telemetry', 5000);
    const beforePauseState = await cdp.ev(STATE_EXPR);
    assert.equal(beforePauseState.paused, false);
    results.pauseDuringCompile = { before: beforePauseState };
    assert.match(
      beforePauseState.mem,
      /\d+(\.\d+)? (MB|GB) \/ \d+(\.\d+)? (MB|GB)/,
      'memory usage / total comparison must be visible before sampling'
    );
    assert.match(beforePauseState.memPct, /^\d+(\.\d+)?%$/, 'memory percentage must be visible');
    const mainMemoryPct = Number.parseFloat(beforePauseState.memPct);
    assert.ok(
      mainMemoryPct > 0 && mainMemoryPct < 70,
      `sample model should be far below the memory limit (got ${beforePauseState.memPct})`
    );
    assert.equal(beforePauseState.memDanger, false, 'sample model must not be in danger zone');
    results.memoryAtSampling = { text: beforePauseState.mem, percent: beforePauseState.memPct };
    assert.equal(beforePauseState.vramLiveHidden, false, 'system VRAM live panel must be visible in host mode');
    assert.equal(beforePauseState.vramEstimateHidden, true, 'estimate panel must be hidden when real VRAM is available');
    assert.equal(beforePauseState.vramAdapter, 'Verification GPU 12 GB');
    assert.equal(beforePauseState.vramProgram, '2.00 GB');
    assert.equal(beforePauseState.vramOthers, '3.00 GB');
    assert.equal(beforePauseState.vramRemaining, '7.00 GB');
    assert.match(beforePauseState.vramSub, /总显存 12\.00 GB/, 'VRAM footer shows total memory');
    assert.ok(Math.abs(parseFloat(beforePauseState.vramProgramWidth) - 16.67) < 0.1, 'program segment width 2/12');
    assert.ok(Math.abs(parseFloat(beforePauseState.vramOtherWidth) - 25) < 0.1, 'other-apps segment width 3/12');
    results.vramLive = {
      initial: {
        program: beforePauseState.vramProgram,
        others: beforePauseState.vramOthers,
        remaining: beforePauseState.vramRemaining,
        programWidth: beforePauseState.vramProgramWidth,
        otherWidth: beforePauseState.vramOtherWidth,
      },
    };

    // Polling must update all three colors/metrics while rendering continues.
    vramMockState = makeMockVram({
      programBytes: 5 * GiB,
      otherBytes: 4 * GiB,
      totalBytes: 12 * GiB,
    });
    await sleep(1250);
    const dynamicVram = await cdp.ev(STATE_EXPR);
    assert.equal(dynamicVram.vramProgram, '5.00 GB', 'program VRAM updates dynamically');
    assert.equal(dynamicVram.vramOthers, '4.00 GB', 'other apps VRAM updates dynamically');
    assert.equal(dynamicVram.vramRemaining, '3.00 GB', 'remaining VRAM updates dynamically');
    assert.ok(Math.abs(parseFloat(dynamicVram.vramProgramWidth) - 41.67) < 0.15, 'program bar updates');
    assert.ok(Math.abs(parseFloat(dynamicVram.vramOtherWidth) - 33.33) < 0.15, 'other apps bar updates');
    results.vramLive.dynamic = {
      program: dynamicVram.vramProgram,
      others: dynamicVram.vramOthers,
      remaining: dynamicVram.vramRemaining,
      programWidth: dynamicVram.vramProgramWidth,
      otherWidth: dynamicVram.vramOtherWidth,
    };
    vramMockState = makeMockVram();

    // Bridge setActive(false): must pause immediately, freeze elapsed/SPP, then resume.
    await cdp.ev(`(() => { window.GRenderBridge.setActive(false); return true; })()`);
    await sleep(350);
    const paused1 = await cdp.ev(STATE_EXPR);
    assert.equal(paused1.paused, true, 'bridge setActive(false) must show paused state');
    assert.match(paused1.pausedText, /已暂停/);
    assert.equal(paused1.remaining, '已暂停', 'remaining time label while paused');
    await sleep(650);
    const paused2 = await cdp.ev(STATE_EXPR);
    assert.equal(paused2.elapsed, paused1.elapsed, 'elapsed time frozen while host inactive');
    assert.equal(paused2.spp, paused1.spp, 'SPP frozen while host inactive');
    await cdp.ev(`(() => { window.GRenderBridge.setActive(true); return true; })()`);
    await sleep(450);
    const resumed = await cdp.ev(STATE_EXPR);
    assert.equal(resumed.paused, false, 'bridge setActive(true) must resume');
    results.pauseDuringCompile.afterResume = resumed;

    currentStep = 'modal lock checks (inert + backdrop click + drag + toggle + drop)';
    const inertState = await cdp.ev(`(() => ({
      topbar: document.querySelector('.topbar').inert,
      sidebar: document.querySelector('#sidebar').inert,
      viewport: document.querySelector('#viewport').inert,
      viewer: document.querySelector('#modalBackdrop').inert,
      ptModal: document.querySelector('#ptModal').inert,
    }))()`);
    assert.deepEqual(
      { topbar: inertState.topbar, sidebar: inertState.sidebar, viewport: inertState.viewport, viewer: inertState.viewer },
      { topbar: true, sidebar: true, viewport: true, viewer: true },
      'background controls/viewport must be inert while PT modal is open'
    );
    const rects = await cdp.ev(`(() => {
      const m = document.querySelector('#ptModal').getBoundingClientRect();
      const t = document.querySelector('#ptEnabledChk').getBoundingClientRect();
      const c = document.querySelector('#compareStage').getBoundingClientRect();
      return { modal: { x: m.x, y: m.y, w: m.width, h: m.height }, toggle: { x: t.x + t.width / 2, y: t.y + t.height / 2 }, canvas: document.querySelector('#ptCanvas').getBoundingClientRect().toJSON(), viewport: { w: innerWidth, h: innerHeight } };
    })()`);
    const hudBefore = await cdp.ev(`document.querySelector('#hud')?.textContent || ''`);
    const vcBefore = await cdp.ev(`document.querySelector('#viewcubeCube')?.style.transform || ''`);
    const outsideX = Math.max(2, rects.modal.x - 12);
    const outsideY = Math.max(2, rects.modal.y + 24);
    await clickCdp(cdp, outsideX, outsideY);
    await sleep(250);
    assert.equal((await cdp.ev(STATE_EXPR)).ptOpen, true, 'clicking modal backdrop must not close PT window');
    await clickCdp(cdp, rects.toggle.x, rects.toggle.y);
    await sleep(200);
    assert.equal((await cdp.ev(BASE_STATE_EXPR)).toggleChecked, true, 'topbar toggle cannot be changed behind modal');
    // Drag inside the modal canvas area: it must not orbit the underlying camera.
    const dragFrom = [Math.round(rects.canvas.x + rects.canvas.width * 0.5), Math.round(rects.canvas.y + rects.canvas.height * 0.5)];
    await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: dragFrom[0], y: dragFrom[1], button: 'left', clickCount: 1 });
    for (let i = 1; i <= 5; i++) {
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: dragFrom[0] + i * 24, y: dragFrom[1] - i * 8, button: 'left', buttons: 1 });
      await sleep(25);
    }
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: dragFrom[0] + 120, y: dragFrom[1] - 40, button: 'left', clickCount: 1 });
    await sleep(200);
    const hudAfter = await cdp.ev(`document.querySelector('#hud')?.textContent || ''`);
    const vcAfter = await cdp.ev(`document.querySelector('#viewcubeCube')?.style.transform || ''`);
    assert.equal(hudAfter, hudBefore, 'camera/HUD must not change from drag inside modal');
    assert.equal(vcAfter, vcBefore, 'view cube must stay locked during PT modal');
    // Drag/drop of a new file is ignored while the modal is open.
    const fileBefore = await cdp.ev(`document.querySelector('#fileNameText')?.textContent || ''`);
    await cdp.ev(`(() => {
      const dt = new DataTransfer();
      dt.items.add(new File(['; not a real print\\nG1 X1 Y1 E1\\n'], 'blocked-by-pathtrace.gcode', { type: 'text/plain' }));
      window.dispatchEvent(new DragEvent('dragenter', { dataTransfer: dt, bubbles: true, cancelable: true }));
      window.dispatchEvent(new DragEvent('dragover', { dataTransfer: dt, bubbles: true, cancelable: true }));
      window.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
      return true;
    })()`);
    await sleep(350);
    assert.equal(await cdp.ev(`document.querySelector('#fileNameText')?.textContent || ''`), fileBefore, 'G-code drop ignored while PT modal open');
    assert.equal((await cdp.ev(STATE_EXPR)).ptOpen, true, 'drop attempt must not close PT modal');
    assert.equal(await cdp.ev(`document.querySelector('#dropOverlay')?.classList.contains('visible')`), false, 'drop overlay hidden during PT modal');
    results.lockState = { inertState, outsideX, outsideY, hudUnchanged: hudAfter === hudBefore, fileDropped: true };

    currentStep = 'wait for main path trace completion (cold shader compile may take a while)';
    let modalShotTaken = false;
    const viewerTimeout = 280000;
    const waitStart = Date.now();
    let lastLogged = 0;
    while (Date.now() - waitStart < viewerTimeout) {
      const st = await cdp.ev(STATE_EXPR);
      if (st.viewerOpen) break;
      if (st.errorVisible) throw new Error('Path trace error: ' + st.errorText);
      const sppNow = parseSpp(st.spp);
      if (!modalShotTaken && sppNow >= Math.min(4, MAIN_SPP) && st.stage === '正在光追采样') {
        modalShotTaken = true;
        results.modalMidState = st;
        if (st.samplesText) results.modalMidSamplesText = st.samplesText;
        await screenshot(cdp, path.join(OUT_DIR, '02_modal_sampling.png'));
      }
      if (Date.now() - lastLogged > 5000) {
        lastLogged = Date.now();
        const sec = ((Date.now() - startTime) / 1000).toFixed(1);
        console.log(`  [main +${sec}s] ${st.stage} | ${st.spp} | ${st.elapsed} | remaining ${st.remaining}`);
      }
      await sleep(120);
    }
    results.mainRenderWallMs = Date.now() - startTime;
    const viewer = await waitForViewer(cdp, 'main PT', 280000);
    assert.equal(viewer.ptOpen, false, 'PT modal must auto-close on completion');
    assert.equal(viewer.viewerOpen, true);
    assert.equal(viewer.title, '离线路径追踪渲染结果');
    assert.match(viewer.meta, /离线路径追踪/);
    assert.match(viewer.meta, new RegExp(`${MAIN_SPP} SPP`));
    assert.match(viewer.meta, /紧框透明裁切/, 'final image should report tight transparent crop');
    assert.doesNotMatch(viewer.meta, /孤立黑点清理|降噪/, 'no post-process despeckle/denoise stage may remain');
    assert.equal(viewer.leftBadge, '光栅渲染快照');
    assert.equal(viewer.rightBadge, `光追渲染 · ${MAIN_SPP} SPP`);
    results.mainViewer = { ...viewer, before: undefined, after: undefined };
    await sleep(250);
    const viewerFit = await cdp.ev(`(() => {
      const stage = document.querySelector('#compareStage').getBoundingClientRect();
      const wrap = document.querySelector('#compareWrap').getBoundingClientRect();
      return {
        zoom: document.querySelector('#zoomPctText')?.textContent || '',
        withinStage: wrap.left >= stage.left - 2 && wrap.right <= stage.right + 2 && wrap.top >= stage.top - 2 && wrap.bottom <= stage.bottom + 2,
        stage: { w: Math.round(stage.width), h: Math.round(stage.height) },
        wrap: { w: Math.round(wrap.width), h: Math.round(wrap.height) },
      };
    })()`);
    assert.equal(viewerFit.withinStage, true, 'initial viewer fit must show the complete render, including 4K images');
    results.viewerFit = viewerFit;
    assert.ok(viewer.before.length > 50000 && viewer.after.length > 50000, 'before/after images must exist');
    assert.equal(Math.max(viewer.w, viewer.h), TARGET_LONG_SIDE, 'path traced tight render should match the selected long-side resolution');
    results.afterPngBytes = await savePngDataUrl(viewer.after, path.join(OUT_DIR, 'pathtrace_after.png'));
    results.beforePngBytes = await savePngDataUrl(viewer.before, path.join(OUT_DIR, 'pathtrace_before.png'));
    await screenshot(cdp, path.join(OUT_DIR, '03_viewer_single.png'));
    await sleep(350);

    // Progress/stage history and image pixel health.
    const stageHistory = await cdp.ev(`window.__ptStageHistory || []`);
    results.stageHistory = stageHistory;
    const stagesSeen = stageHistory.map((e) => e.stage);
    assert.ok(stagesSeen.includes('正在构建光追加速结构…'), 'stage: BVH hint before construction');
    assert.ok(stagesSeen.includes('正在光追采样'), 'stage: sampling');
    assert.ok(stagesSeen.includes('渲染完成'), 'stage: render complete');
    assert.ok(stagesSeen.indexOf('正在构建光追加速结构…') < stagesSeen.indexOf('正在光追采样'));
    assert.ok(stagesSeen.indexOf('正在光追采样') < stagesSeen.indexOf('渲染完成'));
    const midState = results.modalMidState;
    if (midState) {
      assert.notEqual(midState.remaining, '计算中…', 'remaining time estimate should become available after several tiles');
      assert.match(midState.elapsed, /\d/);
      assert.match(midState.progress, /%/);
    }
    const pixelStats = await cdp.ev(`(async () => {
      const load = (src) => new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = src; });
      const img = await load(document.querySelector('#compareAfterImg').src);
      const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const x = c.getContext('2d'); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      let lumSum = 0, black = 0, white = 0, colored = 0, maxLum = 0;
      let transparent = 0, opaque = 0;
      const total = d.length / 4;
      for (let i = 0; i < d.length; i += 4) {
        const alpha = d[i + 3];
        if (alpha < 16) { transparent++; continue; }
        if (alpha < 128) continue;
        opaque++;
        const lum = 0.2126 * d[i] + 0.7152 * d[i+1] + 0.0722 * d[i+2];
        lumSum += lum; if (lum < 6) black++; if (lum > 250) white++;
        if (Math.max(d[i], d[i+1], d[i+2]) - Math.min(d[i], d[i+1], d[i+2]) > 20) colored++;
        if (lum > maxLum) maxLum = lum;
      }
      const lumAt = (idx) => 0.2126 * d[idx] + 0.7152 * d[idx + 1] + 0.0722 * d[idx + 2];
      // Isolated 1px dead-black pixels: center almost black while every opaque orthogonal
      // neighbour is much brighter. This detects residual shadow-terminator/sampling dead
      // points without counting legitimate layer grooves (which have dark neighbours).
      let isolatedDeadBlack = 0;
      for (let y = 1; y < c.height - 1; y++) {
        for (let x = 1; x < c.width - 1; x++) {
          const idx = (y * c.width + x) * 4;
          const center = lumAt(idx);
          if (d[idx + 3] < 128 || center >= 8) continue;
          const neighborIdx = [idx - c.width * 4, idx + c.width * 4, idx - 4, idx + 4].filter((j) => d[j + 3] >= 128);
          if (neighborIdx.length < 3) continue;
          if (neighborIdx.every((j) => lumAt(j) > 45)) isolatedDeadBlack++;
        }
      }
      const cornerAlpha = [d[3], d[(c.width - 1) * 4 + 3], d[(c.height - 1) * c.width * 4 + 3], d[d.length - 1]];
      return {
        width: c.width, height: c.height, cornerAlpha,
        transparentPct: +(transparent / total * 100).toFixed(1),
        opaquePct: +(opaque / total * 100).toFixed(1),
        meanLum: +(lumSum / Math.max(1, opaque)).toFixed(1),
        blackPct: +(black / Math.max(1, opaque) * 100).toFixed(1),
        whitePct: +(white / Math.max(1, opaque) * 100).toFixed(1),
        coloredPct: +(colored / Math.max(1, opaque) * 100).toFixed(1),
        maxLum: Math.round(maxLum),
        isolatedDeadBlackPixels: isolatedDeadBlack,
        isolatedDeadBlackPct: +(isolatedDeadBlack / Math.max(1, opaque) * 100).toFixed(4),
      };
    })()`);
    results.pixelStats = pixelStats;
    assert.ok(pixelStats.transparentPct > 5 && pixelStats.transparentPct < 85, 'path traced cutout should remove surrounding background');
    assert.deepEqual(pixelStats.cornerAlpha, [0, 0, 0, 0], 'path traced cutout corners must be transparent');
    assert.ok(pixelStats.opaquePct > 15, 'tight crop should contain mostly model pixels');
    assert.ok(pixelStats.meanLum > 15 && pixelStats.meanLum < 200, 'path traced image must not be black/white blown out');
    assert.ok(pixelStats.coloredPct > 15, 'path traced image must preserve filament colors');
    assert.ok(pixelStats.whitePct < 5, 'path traced PLA must not be blown out');
    assert.ok(pixelStats.blackPct < 25, 'path traced opaque pixels must not be mostly black');
    assert.ok(
      pixelStats.isolatedDeadBlackPct < 0.12,
      `isolated dead-black pixels must be near zero at ${MAIN_SPP} SPP (got ${pixelStats.isolatedDeadBlackPct}%)`
    );

    currentStep = 'viewer split comparison + PNG export';
    await cdp.ev(`(() => { document.querySelector('#modeCompareBtn').click(); return true; })()`);
    const compareUi = await cdp.ev(`(() => {
      const q = (s) => document.querySelector(s);
      return {
        compareActive: q('#compareStage')?.classList.contains('compare-active'),
        beforeDisplay: getComputedStyle(q('#compareBeforeWrap')).display,
        dividerDisplay: getComputedStyle(q('#compareDivider')).display,
        leftBadgeDisplay: getComputedStyle(q('#compareLeftBadge')).display,
        clip: q('#compareBeforeWrap')?.style.clipPath || '',
        rightBadge: q('#compareRightBadge')?.textContent || '',
        leftBadge: q('#compareLeftBadge')?.textContent || '',
      };
    })()`);
    assert.equal(compareUi.compareActive, true);
    assert.notEqual(compareUi.beforeDisplay, 'none');
    assert.notEqual(compareUi.dividerDisplay, 'none');
    assert.match(compareUi.clip, /50%/, 'comparison should start at 50%');
    assert.equal(compareUi.rightBadge, `光追渲染 · ${MAIN_SPP} SPP`);
    results.compareUi = compareUi;
    await screenshot(cdp, path.join(OUT_DIR, '04_viewer_compare.png'));
    // Drag the split divider to ~35% to confirm the comparison is interactive.
    const stageBox = await cdp.ev(`document.querySelector('#compareStage').getBoundingClientRect().toJSON()`);
    const wrapBox = await cdp.ev(`document.querySelector('#compareWrap').getBoundingClientRect().toJSON()`);
    const splitStartX = wrapBox.x + wrapBox.width * 0.5;
    const splitY = wrapBox.y + wrapBox.height * 0.5;
    await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: splitStartX, y: splitY, button: 'left', clickCount: 1 });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: wrapBox.x + wrapBox.width * 0.35, y: splitY, button: 'left', buttons: 1 });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: wrapBox.x + wrapBox.width * 0.35, y: splitY, button: 'left', clickCount: 1 });
    await sleep(150);
    const clipAfterDrag = await cdp.ev(`({
      clip: document.querySelector('#compareBeforeWrap')?.style.clipPath || '',
      left: document.querySelector('#compareDivider')?.style.left || '',
    })`);
    assert.match(clipAfterDrag.left, /35(\.\d+)?%/, 'comparison divider drag should move the divider to ~35%');
    assert.match(clipAfterDrag.clip, /6[45](\.\d+)?%/, 'comparison divider drag should clip the before layer');
    results.compareClipAfterDrag = clipAfterDrag;
    await cdp.ev(`(() => {
      if (!window.__downloadPatched) {
        window.__downloadPatched = true;
        const orig = HTMLAnchorElement.prototype.click;
        HTMLAnchorElement.prototype.click = function() {
          if (this.download) {
            window.__downloadCalls.push({ download: this.download, prefix: this.href.slice(0, 30), length: this.href.length });
            return;
          }
          return orig.apply(this, arguments);
        };
      }
      document.querySelector('#downloadPngBtn').click();
      return window.__downloadCalls;
    })()`).then((calls) => {
      assert.equal(calls.length, 1, 'export PNG should trigger one download');
      assert.match(calls[0].prefix, /^data:image\/png;base64,/);
      assert.match(calls[0].download, /^grender-.*\.png$/);
      assert.ok(calls[0].length > 50000, 'exported PNG data URL must be non-trivial');
      results.exportDownload = calls[0];
    });
    await cdp.ev(`(() => { document.querySelector('#modeViewBtn').click(); return true; })()`);
    await closeViewerAndWait(cdp);
    await sleep(500);
    const glAfterComplete = await cdp.ev(`window.__glSnapshot()`);
    results.glAfterComplete = glAfterComplete;
    assert.equal(glAfterComplete.connectedContexts, 1, 'no second WebGL context/renderer');
    console.log('GL after completion:', JSON.stringify(glAfterComplete.live), '| created', JSON.stringify(glAfterComplete.created));

    // 3) Close button (×) cancels without opening viewer.
    currentStep = 'cancel via close button';
    await setSpp(cdp, MAIN_SPP);
    await startPathTraceAndWaitSampling(cdp, 0.8, 'cancel-x');
    await cdp.ev(`(() => { document.querySelector('#ptCloseBtn').click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'PT modal closed by ×', 3000, 40);
    await sleep(350);
    base = await cdp.ev(BASE_STATE_EXPR);
    assert.equal(base.viewerOpen, false, '× must cancel without opening viewer');
    assert.equal(base.ptOpen, false);
    assert.equal(base.renderDisabled, false, 'render CTA re-enabled after cancel');
    assert.equal(base.renderText, '光追渲染');
    results.cancelX = base;
    const glAfterCancelX = await cdp.ev(`window.__glSnapshot()`);
    results.glAfterCancelX = glAfterCancelX;
    await sleep(250);

    // 4) Esc also cancels without opening viewer.
    currentStep = 'cancel via Escape';
    await startPathTraceAndWaitSampling(cdp, 0.8, 'cancel-esc');
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
    await waitUntil(cdp, `!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'PT modal closed by Esc', 3000, 40);
    await sleep(250);
    base = await cdp.ev(BASE_STATE_EXPR);
    assert.equal(base.viewerOpen, false, 'Esc must cancel without opening viewer');
    assert.equal(base.ptOpen, false);
    results.cancelEsc = base;

    // 5) “Stop and view current result” keeps accumulated image and opens viewer with early-stop badge.
    currentStep = 'early stop and view current result';
    await setSpp(cdp, EARLY_STOP_SPP);
    await startPathTraceAndWaitSampling(cdp, 1.0, 'early-stop');
    const beforeStop = await cdp.ev(STATE_EXPR);
    assert.ok(!beforeStop.stopDisabled, 'stop-and-view button must be enabled after at least one SPP');
    assert.ok(parseSpp(beforeStop.spp) < EARLY_STOP_SPP, 'stop test needs an unfinished 64 SPP session');
    await cdp.ev(`(() => { document.querySelector('#ptStopViewBtn').click(); return true; })()`);
    const earlyViewer = await waitForViewer(cdp, 'early stop');
    const earlySpp = Number.parseInt((earlyViewer.rightBadge.match(/(\d+)\s*SPP/) || [])[1] || '0', 10);
    assert.ok(earlySpp >= 1 && earlySpp < EARLY_STOP_SPP, `early stop badge SPP must be below target (got ${earlySpp})`);
    assert.match(earlyViewer.meta, new RegExp(`${earlySpp} / ${EARLY_STOP_SPP} SPP（提前停止）`));
    assert.equal(earlyViewer.rightBadge, `光追渲染 · ${earlySpp} SPP`);
    results.earlyStop = { beforeStop, viewer: { ...earlyViewer, before: undefined, after: undefined }, actualSpp: earlySpp };
    await screenshot(cdp, path.join(OUT_DIR, '05_early_stop_viewer.png'));
    await closeViewerAndWait(cdp);
    await sleep(350);

    // 6) Pause/resume while actually sampling through the bridge; then cancel with ×.
    currentStep = 'pause/resume while sampling';
    await setSpp(cdp, PAUSE_SPP);
    await cdp.ev(`(() => { document.querySelector('#renderBtn').click(); return true; })()`);
    await waitUntil(cdp, `!!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'pause scenario modal open', 3000, 40);
    const pausedSpp = await cdp.ev(`(async () => {
      const start = performance.now();
      while (performance.now() - start < 190000) {
        const txt = document.querySelector('#ptSppVal')?.textContent || '';
        const val = Number.parseFloat(txt.split('/')[0]);
        const stage = document.querySelector('#ptStage')?.textContent || '';
        if (stage === '正在光追采样' && Number.isFinite(val) && val >= 1.5) {
          window.GRenderBridge.setActive(false);
          return { val, txt, stage };
        }
        await new Promise((resolve) => setTimeout(resolve, 15));
      }
      throw new Error('timeout waiting for spp >= 1.5 before pause');
    })()`);
    await sleep(300);
    const pauseA = await cdp.ev(STATE_EXPR);
    assert.equal(pauseA.paused, true, 'pause badge visible while sampling');
    assert.equal(pauseA.remaining, '已暂停');
    await sleep(800);
    const pauseB = await cdp.ev(STATE_EXPR);
    assert.equal(pauseB.spp, pauseA.spp, 'SPP must stay frozen while paused');
    assert.equal(pauseB.elapsed, pauseA.elapsed, 'elapsed time must stay frozen while paused');
    await cdp.ev(`(() => { window.GRenderBridge.setActive(true); return true; })()`);
    const resumedResult = await cdp.ev(`(async () => {
      const start = performance.now();
      const before = ${JSON.stringify(parseSpp(pauseB.spp))};
      while (performance.now() - start < 15000) {
        const st = { spp: document.querySelector('#ptSppVal')?.textContent || '', viewer: !!document.querySelector('#modalBackdrop')?.classList.contains('open'), paused: !(document.querySelector('#ptPausedBadge')?.hidden ?? true) };
        if (st.viewer || (!st.paused && Number.parseFloat(st.spp.split('/')[0]) > before + 0.25)) return st;
        await new Promise((resolve) => setTimeout(resolve, 30));
      }
      return null;
    })()`);
    assert.ok(resumedResult, 'sampling should resume and advance after setActive(true)');
    results.pauseResumeSampling = { pausedAt: pausedSpp, pausedState: pauseA, frozenState: pauseB, resumedState: resumedResult };
    // Cleanup this session using ×; it must not accidentally open viewer.
    await cdp.ev(`(() => { const b = document.querySelector('#ptCloseBtn'); if (b) b.click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'PT modal closed after pause test', 3000, 40);
    assert.equal(await cdp.ev(`!!document.querySelector('#modalBackdrop')?.classList.contains('open')`), false);
    await sleep(300);

    // 7) Bridge dispose while a path trace is running: modal closes and temporary resources are released.
    currentStep = 'bridge dispose during path trace';
    await setSpp(cdp, MAIN_SPP);
    await startPathTraceAndWaitSampling(cdp, 0.5, 'bridge-dispose');
    const glBeforeDispose = await cdp.ev(`window.__glSnapshot()`);
    await cdp.ev(`(() => { window.GRenderBridge.dispose(); return true; })()`);
    await sleep(450);
    const afterDispose = await cdp.ev(`(() => ({
      ptOpen: !!document.querySelector('#ptBackdrop')?.classList.contains('open'),
      viewerOpen: !!document.querySelector('#modalBackdrop')?.classList.contains('open'),
      modalInert: document.querySelector('#ptModal')?.inert,
      topbarInert: document.querySelector('.topbar')?.inert,
    }))()`);
    assert.equal(afterDispose.ptOpen, false, 'GRenderBridge.dispose() must close the PT modal');
    assert.equal(afterDispose.viewerOpen, false);
    assert.equal(afterDispose.topbarInert, false, 'background inert must be cleared on dispose');
    const glAfterDispose = await cdp.ev(`window.__glSnapshot()`);
    results.bridgeDispose = { glBeforeDispose, glAfterDispose, dom: afterDispose };

    // 8) Reload with the same browser profile (shader cache warm), then force WebGL2 context loss
    //    to verify the in-window Chinese error path and that × still closes back to the main UI.
    currentStep = 'reload for context-loss error scenario';
    await cdp.send('Page.reload', { ignoreCache: true });
    await waitForAppReady(cdp);
    await setToggle(cdp, true);
    await setSpp(cdp, MAIN_SPP);
    await cdp.ev(`(() => { document.querySelector('#renderBtn').click(); return true; })()`);
    await waitUntil(cdp, `!!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'error scenario modal open', 3000, 30);
    await waitUntil(cdp, `document.querySelector('#ptStage')?.textContent === '正在光追采样'`, 'error scenario sampling stage', 5000, 30);
    // Wait until sampling actually started so context loss happens in an active PT session.
    await cdp.ev(`(async () => {
      const start = performance.now();
      while (performance.now() - start < 120000) {
        const val = Number.parseFloat((document.querySelector('#ptSppVal')?.textContent || '').split('/')[0]);
        if (Number.isFinite(val) && val > 0.2) return true;
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
      throw new Error('timeout waiting for >0.2 SPP before forcing context loss');
    })()`);
    const lossTriggered = await cdp.ev(`(() => {
      const c = document.querySelector('#viewport canvas');
      const gl = c.getContext('webgl2');
      const ext = gl.getExtension('WEBGL_lose_context');
      if (!ext) return false;
      ext.loseContext();
      return true;
    })()`);
    assert.equal(lossTriggered, true, 'WEBGL_lose_context extension available');
    await waitUntil(cdp, `document.querySelector('#ptStage')?.textContent === '渲染失败' && !document.querySelector('#ptError')?.hidden`, 'context-loss error UI', 12000, 80);
    const errorState = await cdp.ev(STATE_EXPR);
    assert.match(errorState.errorText, /上下文丢失|显存不足|光追渲染/);
    assert.match(errorState.errorText, /[×Esc]/);
    assert.equal(errorState.ptOpen, true, 'error dialog must stay inside the PT window until user closes it');
    assert.equal(errorState.viewerOpen, false);
    results.contextLossError = { stage: errorState.stage, errorText: errorState.errorText };
    await screenshot(cdp, path.join(OUT_DIR, '06_context_loss_error.png'));
    await cdp.ev(`(() => { document.querySelector('#ptCloseBtn').click(); return true; })()`);
    await waitUntil(cdp, `!document.querySelector('#ptBackdrop')?.classList.contains('open')`, 'error modal closed by ×', 3000, 40);
    const afterErrorClose = await cdp.ev(`(() => ({
      ptOpen: !!document.querySelector('#ptBackdrop')?.classList.contains('open'),
      viewerOpen: !!document.querySelector('#modalBackdrop')?.classList.contains('open'),
      topbarInert: document.querySelector('.topbar')?.inert,
      toggle: !!document.querySelector('#ptEnabledChk')?.checked,
    }))()`);
    assert.equal(afterErrorClose.ptOpen, false, '× after context-loss error must close the modal');
    assert.equal(afterErrorClose.viewerOpen, false, 'error close must not jump to viewer');
    assert.equal(afterErrorClose.topbarInert, false, 'background controls must become usable again');
    results.errorClose = afterErrorClose;

    // 9) Resource sanity: texture/buffer counts after completed/cancelled sessions should not
    //    grow without bound. Print details; enforce conservative upper bounds.
    const liveTexBase = results.glBaseline.live.texture;
    const liveTexAfter = results.glAfterComplete.live.texture;
    results.resourceDelta = {
      afterCompleteTextures: liveTexAfter - liveTexBase,
      afterCancelXTextures: results.glAfterCancelX.live.texture - liveTexBase,
      afterDisposeTextures: glAfterDispose.live.texture - results.glBaseline.live.texture,
    };
    console.log('Resource deltas:', JSON.stringify(results.resourceDelta));
    assert.ok(results.resourceDelta.afterCompleteTextures <= 45, 'path tracer textures should be freed after completion');
    assert.ok(results.resourceDelta.afterCancelXTextures <= 45, 'path tracer textures should be freed after cancel');
    assert.equal(results.glAfterComplete.connectedContexts, 1, 'one live WebGL context after completion');
    assert.equal(results.glAfterCancelX.connectedContexts, 1, 'one live WebGL context after cancel');

    fs.writeFileSync(path.join(OUT_DIR, 'verification_report.json'), JSON.stringify(results, null, 2), 'utf-8');
    console.log('ALL PATH-TRACE VERIFICATION CHECKS PASSED');
    console.log('Report:', path.join(OUT_DIR, 'verification_report.json'));
  } catch (err) {
    console.error(`\n[VERIFY FAILED at step: ${currentStep}]`);
    console.error(err);
    if (pageLogs.length) {
      console.error('--- recent page logs ---');
      for (const log of pageLogs.slice(-35)) console.error(`[${log.type}] ${log.text}`);
    }
    if (browserStderr) console.error('--- browser stderr tail ---\n' + browserStderr.slice(-2500));
    if (cdp) {
      try {
        await screenshot(cdp, path.join(OUT_DIR, 'verify_failure.png'));
        const state = await cdp.ev(`(() => {
          const q = (s) => document.querySelector(s);
          return {
            stage: q('#ptStage')?.textContent || '', spp: q('#ptSppVal')?.textContent || '',
            remaining: q('#ptRemainingVal')?.textContent || '',
            ptHidden: q('#ptError')?.hidden, ptError: q('#ptError')?.textContent || '',
            ptOpen: !!q('#ptBackdrop')?.classList.contains('open'), viewerOpen: !!q('#modalBackdrop')?.classList.contains('open'),
            status: q('#ptPlaceholderTitle')?.textContent || '',
          };
        })()`);
        console.error('Failure state:', JSON.stringify(state));
      } catch {
        // ignore snapshot failure
      }
    }
    process.exitCode = 1;
  } finally {
    cdp?.close();
    proc.kill();
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore temp cleanup
    }
  }
}

main();
