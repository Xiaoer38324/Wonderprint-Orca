#!/usr/bin/env node
/**
 * Pure unit checks for the path-tracing memory budget estimator.
 * Run with: node scripts/test_pathtrace_memory.mjs
 */
import assert from 'node:assert/strict';
import {
  PATH_TRACE_PREFLIGHT_MEMORY_RATIO,
  PATH_TRACE_MEMORY_STOP_RATIO,
  estimatePathTraceMemory,
  formatPathTraceBytes,
  isPathTracePreflightMemoryRisk,
} from '../src/renderer/pathTraceMemory.ts';
import {
  VRAM_PREFLIGHT_WARN_RATIO,
  vramPeakRatio,
} from '../src/renderer/vramTelemetry.ts';

// Typical Edge/WebView2 value observed on the test machine (~3.76 GB jsHeapSizeLimit).
const EDGE_BUDGET = 3_760_000_000;
assert.equal(PATH_TRACE_PREFLIGHT_MEMORY_RATIO, 0.9, 'preflight detection threshold must be 90%');
assert.equal(PATH_TRACE_MEMORY_STOP_RATIO, 0.92, 'render stop threshold must stay 92%');
assert.equal(isPathTracePreflightMemoryRisk({ ratio: 0.899, overLimit: false }), false);
assert.equal(isPathTracePreflightMemoryRisk({ ratio: 0.9, overLimit: false }), true);
assert.equal(isPathTracePreflightMemoryRisk({ ratio: 0.05, overLimit: true }), true);
assert.equal(VRAM_PREFLIGHT_WARN_RATIO, 0.9, 'real-VRAM warning threshold must be 90% of remaining');
assert.equal(vramPeakRatio(900, 1000), 0.9);
assert.equal(vramPeakRatio(899, 1000) < VRAM_PREFLIGHT_WARN_RATIO, true);
assert.equal(Number.isFinite(vramPeakRatio(1, 0)), false, 'zero remaining VRAM is an infinite risk');

const sample = estimatePathTraceMemory(12_875 * 12, 12_875 * 36, 1280, 800, EDGE_BUDGET);
assert.equal(sample.overLimit, false);
assert.ok(sample.ratio < 0.1, 'sample tower should use a small fraction of the budget');

// The previous fixed 3,000,000-vertex ceiling was well below the memory-based threshold.
const oldCap = estimatePathTraceMemory(3_000_000, 9_000_000, 1280, 800, EDGE_BUDGET);
assert.equal(oldCap.overLimit, false, '3M expanded vertices must now be allowed');
assert.ok(oldCap.ratio < 0.4, '3M vertices should be comfortably within the budget');

// Larger slicing models should pass until the projected working set approaches the budget.
const sixMillion = estimatePathTraceMemory(6_000_000, 18_000_000, 1280, 800, EDGE_BUDGET);
assert.equal(sixMillion.overLimit, false, '6M expanded vertices must be allowed on this budget');
assert.ok(sixMillion.usedBytes > oldCap.usedBytes);

const nineMillion = estimatePathTraceMemory(9_000_000, 27_000_000, 1280, 800, EDGE_BUDGET);
assert.equal(nineMillion.overLimit, true, '9M expanded vertices should approach the 3.76GB budget');
assert.ok(nineMillion.ratio > PATH_TRACE_MEMORY_STOP_RATIO);

// The forced-stop point is by bytes, not an arbitrary vertex count.
const lowerBudget = 2 * 1024 ** 3;
const threeMillionOnLowBudget = estimatePathTraceMemory(3_000_000, 9_000_000, 1280, 800, lowerBudget);
assert.ok(threeMillionOnLowBudget.ratio > oldCap.ratio, 'smaller budget increases reported usage ratio');
const stopBytes = lowerBudget * PATH_TRACE_MEMORY_STOP_RATIO;
assert.equal(threeMillionOnLowBudget.stopThresholdBytes, Math.floor(stopBytes));

// Formatting used by the modal.
assert.match(formatPathTraceBytes(162 * 1024 * 1024), /^162 MB$/);
assert.match(formatPathTraceBytes(EDGE_BUDGET), /^3\.50 GB$/);
assert.equal(formatPathTraceBytes(0), '0 MB');

console.log(
  JSON.stringify(
    {
      budget: formatPathTraceBytes(EDGE_BUDGET),
      stopRatio: PATH_TRACE_MEMORY_STOP_RATIO,
      sample: { used: formatPathTraceBytes(sample.usedBytes), percent: +(sample.ratio * 100).toFixed(1) },
      old3M: { used: formatPathTraceBytes(oldCap.usedBytes), percent: +(oldCap.ratio * 100).toFixed(1), overLimit: oldCap.overLimit },
      sixM: { used: formatPathTraceBytes(sixMillion.usedBytes), percent: +(sixMillion.ratio * 100).toFixed(1), overLimit: sixMillion.overLimit },
      nineM: { used: formatPathTraceBytes(nineMillion.usedBytes), percent: +(nineMillion.ratio * 100).toFixed(1), overLimit: nineMillion.overLimit },
    },
    null,
    2
  )
);
console.log('PATH-TRACE MEMORY UNIT CHECKS PASSED');
