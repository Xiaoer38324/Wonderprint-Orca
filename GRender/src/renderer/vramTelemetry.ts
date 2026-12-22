/**
 * System GPU memory telemetry exposed by the Wonderprint-Orca host over its same-origin
 * loopback HTTP server (`<token>/api/vram`). Browsers/WebGL do not provide system-wide VRAM
 * counters, so in a standalone browser this returns null and the UI falls back to the clearly
 * labelled working-set estimate. The host reads Windows GPU Process/Adapter Memory counters.
 */
export interface VramTelemetry {
  available: true;
  source: string;
  adapter: string;
  /** Total GPU memory visible to the OS = dedicated VRAM + shared GPU memory. */
  totalBytes: number;
  /** This host process plus its WebView2 descendants (renderer + GPU process). */
  programBytes: number;
  /** All other processes' GPU memory usage. */
  otherBytes: number;
  systemUsedBytes: number;
  remainingBytes: number;
}

/** Preflight warning threshold: estimated peak / currently remaining VRAM. */
export const VRAM_PREFLIGHT_WARN_RATIO = 0.9;

function finiteNonNegative(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export async function fetchVramTelemetry(): Promise<VramTelemetry | null> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return null;
  try {
    const endpoint = new URL('api/vram', window.location.href);
    if (endpoint.origin !== window.location.origin) return null;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 1200);
    try {
      const response = await fetch(endpoint.href, {
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!response.ok) return null;
      const data = (await response.json()) as Partial<VramTelemetry> & {
        available?: boolean;
        error?: string;
      };
      if (
        data.available !== true ||
        !finiteNonNegative(data.totalBytes) ||
        data.totalBytes <= 0 ||
        !finiteNonNegative(data.programBytes) ||
        !finiteNonNegative(data.otherBytes) ||
        !finiteNonNegative(data.systemUsedBytes) ||
        !finiteNonNegative(data.remainingBytes)
      ) {
        return null;
      }
      return {
        available: true,
        source: typeof data.source === 'string' ? data.source : 'host',
        adapter: typeof data.adapter === 'string' ? data.adapter : '',
        totalBytes: data.totalBytes,
        programBytes: data.programBytes,
        otherBytes: data.otherBytes,
        systemUsedBytes: data.systemUsedBytes,
        remainingBytes: data.remainingBytes,
      };
    } finally {
      window.clearTimeout(timeout);
    }
  } catch {
    return null;
  }
}

/** Returns the peak-vs-remaining ratio; Infinity means no VRAM is currently free. */
export function vramPeakRatio(peakBytes: number, remainingBytes: number): number {
  if (remainingBytes <= 0) return Number.POSITIVE_INFINITY;
  return peakBytes / remainingBytes;
}
