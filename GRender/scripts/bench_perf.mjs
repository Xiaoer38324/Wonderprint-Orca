#!/usr/bin/env node
/**
 * Performance & quality regression benchmark for GRender (runs Before vs After).
 * Measures:
 *  - Built-in sample model + synthetic curved multi-color high-density G-code (outer wall + 2 inner walls + sparse infill)
 *  - totalSegments, visibleSegments, triangleCount, parseTimeMs, buildTimeMs
 *  - TD slider/mode recalculation latency
 *  - Idle render frame count / draw calls over 1000ms of stillness
 *  - Shadow map viewport passes (2048x2048) during 500ms orbit drag
 *  - Dynamic DPR canvas size drop during drag & restore after 180ms
 *  - ViewCube SVG #vcTriadGroup child node mutations during drag
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GRENDER_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(GRENDER_ROOT, 'dist');
const OUT_DIR = path.join(__dirname, 'calibration', 'out');
const EDGE_CANDIDATES = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.hdr': 'application/octet-stream',
  '.gcode': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm',
};

function findBrowser() {
  for (const p of EDGE_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No Chromium/Edge binary found.');
}

function generateCurvedMulticolorGcode(outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const lines = [
    '; Synthetic curved multi-color benchmark G-code (75 layers @ 0.08mm, fine 0.36mm chords)',
    '; filament_colour = #0070FF;#FFE000;#E55934;#E6E6E6',
    '; layer_height = 0.08',
    '; outer_wall_line_width = 0.42',
    '; filament_diameter = 1.75',
    'G90',
    'M83',
  ];

  const cx = 100;
  const cy = 100;
  const outerR = 14.0;
  const nArc = 240;
  const layers = 75;
  const filArea = Math.PI * (1.75 * 0.5) ** 2;
  const ePerMm = (0.42 * 0.08) / filArea;

  let activeTool = -1;
  for (let l = 0; l < layers; l++) {
    const z = (l + 1) * 0.08;
    const tool = l % 4;
    lines.push(';LAYER_CHANGE');
    lines.push(`;Z:${z.toFixed(3)}`);
    lines.push(';HEIGHT:0.08');
    lines.push(';WIDTH:0.42');
    if (tool !== activeTool) {
      lines.push(`T${tool}`);
      activeTool = tool;
    }

    // 1. Outer wall (flag 1): fine micro-chords on circle
    lines.push(';TYPE:Outer wall');
    lines.push(`G0 X${(cx + outerR).toFixed(3)} Y${cy.toFixed(3)} Z${z.toFixed(3)} F6000`);
    let px = cx + outerR;
    let py = cy;
    for (let s = 1; s <= nArc; s++) {
      const ang = (s / nArc) * Math.PI * 2;
      const nx = cx + Math.cos(ang) * outerR;
      const ny = cy + Math.sin(ang) * outerR;
      const dist = Math.hypot(nx - px, ny - py);
      lines.push(`G1 X${nx.toFixed(3)} Y${ny.toFixed(3)} E${(dist * ePerMm).toFixed(5)} F1800`);
      px = nx;
      py = ny;
    }

    // 2. Two Inner walls (flag 3): ~60% of segments
    lines.push(';TYPE:Inner wall');
    for (const r of [outerR - 0.42, outerR - 0.84]) {
      lines.push(`G0 X${(cx + r).toFixed(3)} Y${cy.toFixed(3)} F6000`);
      px = cx + r;
      py = cy;
      for (let s = 1; s <= 120; s++) {
        const ang = (s / 120) * Math.PI * 2;
        const nx = cx + Math.cos(ang) * r;
        const ny = cy + Math.sin(ang) * r;
        const dist = Math.hypot(nx - px, ny - py);
        lines.push(`G1 X${nx.toFixed(3)} Y${ny.toFixed(3)} E${(dist * ePerMm).toFixed(5)} F2400`);
        px = nx;
        py = ny;
      }
    }

    // 3. Sparse infill (flag 0): rectilinear lines subdivided into collinear 0.35mm micro-segments!
    lines.push(';TYPE:Sparse infill');
    const rIn = outerR - 1.4;
    for (let k = -3; k <= 3; k++) {
      const yLine = cy + k * 3.0;
      const halfSpan = Math.sqrt(Math.max(1, rIn * rIn - (yLine - cy) ** 2));
      const xStart = cx - halfSpan;
      const xEnd = cx + halfSpan;
      lines.push(`G0 X${xStart.toFixed(3)} Y${yLine.toFixed(3)} F6000`);
      const subSteps = 24;
      for (let j = 1; j <= subSteps; j++) {
        const nx = xStart + ((xEnd - xStart) * j) / subSteps;
        const dist = (xEnd - xStart) / subSteps;
        lines.push(`G1 X${nx.toFixed(3)} Y${yLine.toFixed(3)} E${(dist * ePerMm).toFixed(5)} F3600`);
      }
    }
  }

  fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf-8');
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const urlPath = decodeURIComponent(reqUrl.pathname);
    let filePath;
    if (urlPath.startsWith('/calibration/')) {
      filePath = path.join(OUT_DIR, urlPath.slice('/calibration/'.length));
    } else {
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      filePath = path.join(DIST_DIR, rel);
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.openPromise = new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', rej, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  async connect() {
    await this.openPromise;
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error('Page eval error: ' + JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForDevToolsPort(userDataDir, timeoutMs = 15000) {
  const portFile = path.join(userDataDir, 'DevToolsActivePort');
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (fs.existsSync(portFile)) {
      const txt = fs.readFileSync(portFile, 'utf-8').trim().split(/\r?\n/);
      if (txt[0] && /^\d+$/.test(txt[0].trim())) {
        return Number(txt[0].trim());
      }
    }
    await sleep(150);
  }
  throw new Error('Timed out waiting for DevToolsActivePort');
}

async function readHudMetrics(cdp) {
  return cdp.eval(`
    (() => {
      const vals = Array.from(document.querySelectorAll('#hud .hud-row strong')).map(el => el.textContent || '');
      const canvas = document.querySelector('#viewport canvas');
      return {
        dimensions: vals[0] || '',
        segments: vals[1] || '',
        triangles: vals[2] || '',
        parseBuild: vals[3] || '',
        viewFov: vals[4] || '',
        canvasW: canvas ? canvas.width : 0,
        canvasH: canvas ? canvas.height : 0,
      };
    })()
  `);
}

async function runScenario(cdp, label) {
  // Collapse sidebar to maximize viewport & ensure canvas stable
  await cdp.eval(`
    (() => {
      const shell = document.querySelector('.app-shell');
      if (shell && !shell.classList.contains('sidebar-collapsed')) {
        document.querySelector('#togglePanelBtn')?.click();
      }
    })()
  `);
  await sleep(700);
  const hud = await readHudMetrics(cdp);

  // Measure TD recalculation cost (slider/mode toggle -> next rendered frame)
  const tdStartMs = await cdp.eval(`
    (async () => {
      const t0 = performance.now();
      document.querySelector('[data-tdmode="translucent_pla"]')?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const t1 = performance.now();
      document.querySelector('[data-tdmode="normal_pla"]')?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const t2 = performance.now();
      return { toHighMs: +(t1 - t0).toFixed(1), toNormMs: +(t2 - t1).toFixed(1) };
    })()
  `);

  // Wait 500ms for all animations/damping/restore timers to settle completely
  await sleep(500);

  // 1. Measure 1000ms IDLE period: count drawElementsInstanced & shadow viewport calls
  await cdp.eval(`window.__perfStats.reset()`);
  await sleep(1000);
  const idleStats = await cdp.eval(`window.__perfStats.snapshot()`);

  // 2. Simulate continuous orbit drag via CDP mouse events across 500ms
  await cdp.eval(`window.__perfStats.reset()`);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 640, y: 400, button: 'left', clickCount: 1 });
  let dragCanvas = { w: 0, h: 0 };
  for (let i = 1; i <= 12; i++) {
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 640 + i * 18, y: 400 - i * 4, button: 'left' });
    if (i === 6) {
      dragCanvas = await cdp.eval(`(() => { const c = document.querySelector('#viewport canvas'); return { w: c.width, h: c.height }; })()`);
    }
    await sleep(30);
  }
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 640 + 12 * 18, y: 400 - 48, button: 'left', clickCount: 1 });
  const dragStats = await cdp.eval(`window.__perfStats.snapshot()`);

  // Wait 300ms for DPR restore & verify full resolution returned
  await sleep(300);
  const restoredCanvas = await cdp.eval(`(() => { const c = document.querySelector('#viewport canvas'); return { w: c.width, h: c.height }; })()`);

  return {
    label,
    hud,
    tdToggleMs: tdStartMs,
    idle1s: idleStats,
    drag: dragStats,
    dragCanvas,
    restoredCanvas,
  };
}

async function main() {
  const tag = process.argv[2] || 'before';
  const curvedGcode = path.join(OUT_DIR, 'bench_curved_multicolor.gcode');
  generateCurvedMulticolorGcode(curvedGcode);

  const browserPath = findBrowser();
  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'grender-bench-'));

  let proc;
  let cdp;
  try {
    proc = spawn(
      browserPath,
      [
        '--headless=new',
        '--remote-debugging-port=0',
        `--user-data-dir=${userDataDir}`,
        '--no-first-run',
        '--no-default-browser-check',
        '--window-size=1280,800',
        '--force-device-scale-factor=1.5',
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-unsafe-swiftshader',
        '--ignore-gpu-blocklist',
        'about:blank',
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );

    const dbgPort = await waitForDevToolsPort(userDataDir);
    const targetsResp = await fetch(`http://127.0.0.1:${dbgPort}/json/list`);
    const targets = await targetsResp.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    cdp = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    // Inject lightweight WebGL2 + SVG MutationObserver telemetry BEFORE navigating
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        (() => {
          const stats = {
            drawInstancedCalls: 0,
            shadowViewportCalls: 0,
            mainViewportCalls: 0,
            vcTriadAddedNodes: 0,
            vcTriadRemovedNodes: 0,
          };
          const origDraw = WebGL2RenderingContext.prototype.drawElementsInstanced;
          WebGL2RenderingContext.prototype.drawElementsInstanced = function(...args) {
            stats.drawInstancedCalls++;
            return origDraw.apply(this, args);
          };
          const origViewport = WebGL2RenderingContext.prototype.viewport;
          WebGL2RenderingContext.prototype.viewport = function(x, y, w, h) {
            if (w === 2048 && h === 2048) stats.shadowViewportCalls++;
            else if (w > 100 && h > 100) stats.mainViewportCalls++;
            return origViewport.apply(this, arguments);
          };
          window.__perfStats = {
            reset() {
              stats.drawInstancedCalls = 0;
              stats.shadowViewportCalls = 0;
              stats.mainViewportCalls = 0;
              stats.vcTriadAddedNodes = 0;
              stats.vcTriadRemovedNodes = 0;
            },
            snapshot() { return { ...stats }; },
            attachTriadObserver() {
              const g = document.querySelector('#vcTriadGroup');
              if (!g || g.__obsAttached) return;
              g.__obsAttached = true;
              const obs = new MutationObserver((muts) => {
                for (const m of muts) {
                  stats.vcTriadAddedNodes += m.addedNodes.length;
                  stats.vcTriadRemovedNodes += m.removedNodes.length;
                }
              });
              obs.observe(g, { childList: true });
            },
          };
        })();
      `,
    });

    await cdp.send('Page.navigate', { url: `${baseUrl}/` });
    // Wait for built-in sample model to finish parsing & building
    await cdp.eval(`
      (async () => {
        const start = performance.now();
        while (performance.now() - start < 20000) {
          const loading = document.querySelector('#loadingPill')?.classList.contains('visible');
          const segs = document.querySelectorAll('#hud .hud-row strong')[1]?.textContent || '';
          if (!loading && segs && segs !== '--') {
            window.__perfStats.attachTriadObserver();
            return true;
          }
          await new Promise(r => setTimeout(r, 100));
        }
        throw new Error('Sample model load timeout');
      })()
    `);

    console.error('[bench] sample model ready, measuring...');
    const sampleResult = await runScenario(cdp, 'Sample_MultiColor_Tower_40mm');
    console.error('[bench] sample done, loading curved benchmark...');

    // Now load dense curved multi-color G-code
    await cdp.eval(`window.GRenderBridge.load('${baseUrl}/calibration/bench_curved_multicolor.gcode')`);
    await cdp.eval(`new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
    console.error('[bench] curved loaded, measuring...');
    const curvedResult = await runScenario(cdp, 'bench_curved_multicolor (75 layers, 0.08mm)');

    const report = { tag, results: [sampleResult, curvedResult] };
    fs.writeFileSync(path.join(OUT_DIR, `bench_${tag}.json`), JSON.stringify(report, null, 2), 'utf-8');
    console.log(JSON.stringify(report, null, 2));
  } finally {
    cdp?.close();
    if (proc) proc.kill();
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error('BENCH ERROR:', err);
  process.exit(1);
});
