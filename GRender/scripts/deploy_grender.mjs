#!/usr/bin/env node
/**
 * Syncs the freshly built GRender `dist/` into the Wonderprint-Orca `resources/grender`
 * directory that embeds the offline renderer.
 *
 * Usage:
 *   npm.cmd run build
 *   node scripts/deploy_grender.mjs [--dry-run]
 *
 * Optional environment override:
 *   GRENDER_DEPLOY_DIR  one or more target directories separated by path.delimiter
 *
 * The sync is a strict mirror: hashed stale assets are deleted, then every file in dist/ is
 * copied. It refuses to touch a directory whose basename is not `grender`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const dryRun = process.argv.includes('--dry-run');

function fail(message) {
  console.error(`[deploy] ${message}`);
  process.exit(1);
}

if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  fail('dist/index.html not found. Run "npm.cmd run build" first.');
}

function walkFiles(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(abs, base, out);
    } else if (entry.isFile()) {
      out.push(path.relative(base, abs).replaceAll('\\', '/'));
    }
  }
  return out;
}

function resolveTargets() {
  const override = process.env.GRENDER_DEPLOY_DIR;
  if (override) {
    return override
      .split(path.delimiter)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => path.resolve(p));
  }
  const candidates = [
    path.resolve(ROOT, '..', 'last', 'Wonderprint-Orca', 'resources', 'grender'),
    path.resolve(ROOT, '..', 'Wonderprint-Orca', 'resources', 'grender'),
  ];
  const existing = candidates.filter((p) => fs.existsSync(p) && fs.statSync(p).isDirectory());
  if (existing.length === 0) {
    fail(
      'No Wonderprint-Orca resources/grender directory found. Set GRENDER_DEPLOY_DIR to override.'
    );
  }
  return existing;
}

const sourceFiles = walkFiles(DIST_DIR).sort();
let totalBytes = 0;
for (const rel of sourceFiles) totalBytes += fs.statSync(path.join(DIST_DIR, rel)).size;

console.log(
  `[deploy] dist: ${sourceFiles.length} files, ${(totalBytes / 1024 / 1024).toFixed(2)} MB` +
    (dryRun ? ' (dry run)' : '')
);

for (const target of resolveTargets()) {
  if (path.basename(target).toLowerCase() !== 'grender') {
    fail(`refusing to mirror into "${target}": target directory basename must be "grender".`);
  }
  if (path.resolve(target) === path.resolve(DIST_DIR)) {
    fail('target directory must not be the project dist directory.');
  }
  fs.mkdirSync(target, { recursive: true });
  const targetFiles = fs.existsSync(target) ? walkFiles(target).sort() : [];
  const sourceSet = new Set(sourceFiles);
  const targetSet = new Set(targetFiles);
  const added = sourceFiles.filter((f) => !targetSet.has(f));
  const changed = [];
  for (const rel of sourceFiles) {
    if (targetSet.has(rel)) {
      const a = fs.statSync(path.join(DIST_DIR, rel));
      const b = fs.statSync(path.join(target, rel));
      if (a.size !== b.size || a.mtimeMs > b.mtimeMs) changed.push(rel);
    }
  }
  const removed = targetFiles.filter((f) => !sourceSet.has(f));

  if (!dryRun) {
    for (const rel of removed) {
      const abs = path.resolve(target, rel);
      if (!abs.startsWith(path.resolve(target) + path.sep)) {
        fail(`refusing to delete outside target: ${abs}`);
      }
      fs.rmSync(abs, { force: true });
    }
    // Remove now-empty directories left behind by stale hashed asset chunks.
    const pruneEmpty = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const abs = path.join(dir, entry.name);
        pruneEmpty(abs);
        if (fs.readdirSync(abs).length === 0) fs.rmdirSync(abs);
      }
    };
    pruneEmpty(target);

    for (const rel of sourceFiles) {
      const src = path.join(DIST_DIR, rel);
      const dst = path.join(target, rel);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
    }
  }

  console.log(
    `[deploy] ${target}: ${sourceFiles.length} files mirrored ` +
      `(${added.length} new, ${changed.length} updated, ${removed.length} stale removed)` +
      (dryRun ? ' [dry run]' : '')
  );
}
console.log('[deploy] done');
