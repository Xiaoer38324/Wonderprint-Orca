#!/usr/bin/env node
/**
 * End-to-end WebGL2 verification script for GRender ColorChecker calibration.
 * Serves dist/ + scripts/calibration/out/ over localhost, drives headless Edge via CDP,
 * captures 2x supersampled PNGs for mono 6-patch and 24-patch mix grid,
 * and invokes eval_rendered_grid.py to compute CIEDE2000 metrics.
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GRENDER_ROOT = path.resolve(__dirname, '..', '..');
const DIST_DIR = path.join(GRENDER_ROOT, 'dist');
const OUT_DIR = path.join(__dirname, 'out');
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
  throw new Error('No Chromium/Edge binary found for headless WebGL2 check.');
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
      const addr = server.address();
      resolve({ server, port: addr.port });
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
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function computeExactCorners(manifest, outW, outH) {
  const g = manifest.grid;
  const lineW = manifest.line_width_mm;
  const sizeX = g.total_w_mm + lineW;
  const sizeY = g.total_h_mm;
  const sizeZ = 2 * lineW;
  const radius = Math.max(12, Math.hypot(sizeX * 0.5, sizeY * 0.5, sizeZ * 0.5));
  const dist = Math.max(55, radius * 2.55);
  const cy = sizeY * 0.5;
  const bbox = g.three_bbox;
  const zEff = dist - bbox.z_front;
  const halfH = zEff * Math.tan(((38 * Math.PI) / 180) * 0.5);
  const halfW = halfH * (outW / outH);

  const proj = (x, y) => [
    outW * (0.5 + x / (2 * halfW)),
    outH * (0.5 - (y - cy) / (2 * halfH)),
  ];
  const [tlx, tly] = proj(bbox.x_min, bbox.y_max);
  const [trx, try_] = proj(bbox.x_max, bbox.y_max);
  const [brx, bry] = proj(bbox.x_max, bbox.y_min);
  const [blx, bly] = proj(bbox.x_min, bbox.y_min);
  return [tlx, tly, trx, try_, brx, bry, blx, bly].map((v) => v.toFixed(2)).join(',');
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

async function captureGcodeRender(cdp, baseUrl, gcodeRelUrl, tdMode, outPngPath, frontal = false) {
  // Collapse sidebar once & select studio HDRI (+ optional frontal colorimeter lighting)
  await cdp.eval(`
    (() => {
      const shell = document.querySelector('.app-shell');
      if (shell && !shell.classList.contains('sidebar-collapsed')) {
        document.querySelector('#togglePanelBtn')?.click();
      }
      document.querySelector('[data-hdri="studio"]')?.click();
      const setSlider = (sel, val) => {
        const el = document.querySelector(sel);
        if (el) {
          el.value = String(val);
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }
      };
      if (${frontal ? 'true' : 'false'}) {
        setSlider('#azSlider', 90);
        setSlider('#elSlider', 15);
        setSlider('#exposureSlider', 146);
      } else {
        setSlider('#azSlider', 42);
        setSlider('#elSlider', 32);
        setSlider('#exposureSlider', 95);
      }
    })()
  `);

  // Load model via official GRenderBridge
  await cdp.eval(`window.GRenderBridge.load('${baseUrl}${gcodeRelUrl}')`);
  // Wait for 2 animation frames so initial scene/shaders compile cleanly
  await cdp.eval(`new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);

  // Set TD mode + snap camera to Front via ViewCube + wait for rAF-driven 250ms animation to finish
  await cdp.eval(`
    (async () => {
      const tdBtn = document.querySelector('[data-tdmode="${tdMode}"]');
      if (!tdBtn) throw new Error('TD button not found: ${tdMode}');
      tdBtn.click();
      const vcFront = document.querySelector('[data-vc="front"]');
      if (!vcFront) throw new Error('ViewCube front button not found');
      vcFront.click();
      const tStart = performance.now();
      while (performance.now() - tStart < 600) {
        await new Promise((r) => requestAnimationFrame(r));
      }
      // Extra 2 frames after animation settles
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    })()
  `);

  // Trigger 2x supersampled render and wait for modal
  await cdp.eval(`
    (async () => {
      document.querySelector('#renderBtn').click();
      const start = performance.now();
      while (performance.now() - start < 20000) {
        const modal = document.querySelector('#modalBackdrop');
        const img = document.querySelector('#compareAfterImg');
        if (modal?.classList.contains('open') && img?.src?.startsWith('data:image/png')) {
          return true;
        }
        await new Promise((r) => setTimeout(r, 120));
      }
      throw new Error('Render snapshot timed out');
    })()
  `);

  const info = await cdp.eval(`
    (() => {
      const img = document.querySelector('#compareAfterImg');
      const meta = document.querySelector('#modalMeta')?.textContent || '';
      const src = img.src;
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      document.querySelector('#closeModalBtn')?.click();
      return { src, w, h, meta };
    })()
  `);

  const base64 = info.src.split(',')[1];
  fs.writeFileSync(outPngPath, Buffer.from(base64, 'base64'));
  return info;
}

async function main() {
  const args = process.argv.slice(2);
  const frontal = args.includes('--frontal');
  const tag = args.find((a) => !a.startsWith('--')) || (frontal ? 'frontal' : 'baseline');
  const browserPath = findBrowser();
  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'grender-e2e-'));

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
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-unsafe-swiftshader',
        '--ignore-gpu-blocklist',
        `${baseUrl}/`,
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );

    const dbgPort = await waitForDevToolsPort(userDataDir);
    const targetsResp = await fetch(`http://127.0.0.1:${dbgPort}/json/list`);
    const targets = await targetsResp.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error('No page DevTools target found: ' + JSON.stringify(targets));
    }

    cdp = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Runtime.enable');

    // Verify WebGL2 context succeeded
    await sleep(800);
    const webglErr = await cdp.eval(`Boolean(document.querySelector('.webgl-error'))`);
    if (webglErr) {
      const errTxt = await cdp.eval(`document.querySelector('.webgl-error')?.innerText || ''`);
      throw new Error('Headless WebGL2 failed to initialize: ' + errTxt);
    }

    // 1. Monochrome 6-patch check (tdMode = off, studio HDRI)
    const monoPng = path.join(OUT_DIR, `rendered_mono_6patch_${tag}.png`);
    const monoManifestPath = path.join(OUT_DIR, 'calibration_mono_manifest.json');
    const monoManifest = JSON.parse(fs.readFileSync(monoManifestPath, 'utf-8'));
    const monoInfo = await captureGcodeRender(cdp, baseUrl, '/calibration/calibration_mono_6patch.gcode', 'off', monoPng, frontal);
    console.log(`\n[Mono Render ${tag}${frontal ? ' FRONTAL' : ''}] ${monoInfo.w}x${monoInfo.h} | ${monoInfo.meta}`);
    const monoCorners = computeExactCorners(monoManifest, monoInfo.w, monoInfo.h);
    const monoOut = execFileSync(
      'python',
      [
        path.join(__dirname, 'eval_rendered_grid.py'),
        monoPng,
        monoManifestPath,
        '--corners',
        monoCorners,
        '--json-out',
        path.join(OUT_DIR, `eval_mono_${tag}.json`),
      ],
      { encoding: 'utf-8' }
    );
    console.log(monoOut);

    // 2. 24-patch Mixed Holdout Grid (tdMode = normal_pla, studio HDRI)
    const mixPng = path.join(OUT_DIR, `rendered_mix_grid_${tag}.png`);
    const mixManifestPath = path.join(OUT_DIR, 'calibration_mix_manifest.json');
    const mixManifest = JSON.parse(fs.readFileSync(mixManifestPath, 'utf-8'));
    const mixInfo = await captureGcodeRender(cdp, baseUrl, '/calibration/calibration_mix_grid.gcode', 'normal_pla', mixPng, frontal);
    console.log(`\n[Mix Render ${tag}${frontal ? ' FRONTAL' : ''}] ${mixInfo.w}x${mixInfo.h} | ${mixInfo.meta}`);
    const mixCorners = computeExactCorners(mixManifest, mixInfo.w, mixInfo.h);
    const mixOut = execFileSync(
      'python',
      [
        path.join(__dirname, 'eval_rendered_grid.py'),
        mixPng,
        mixManifestPath,
        '--corners',
        mixCorners,
        '--json-out',
        path.join(OUT_DIR, `eval_mix_${tag}.json`),
      ],
      { encoding: 'utf-8' }
    );
    console.log(mixOut);
  } finally {
    cdp?.close();
    if (proc) proc.kill();
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore Windows locked temp cleanup
    }
  }
}

main().catch((err) => {
  console.error('E2E ERROR:', err);
  process.exit(1);
});
