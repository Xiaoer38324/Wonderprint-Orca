import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  optimizeDeps: {
    // The path tracer and its BVH worker rely on `new URL(..., import.meta.url)` worker
    // resolution. Serving their ESM sources directly in dev avoids pre-bundle worker paths.
    exclude: ['three-gpu-pathtracer', 'three-mesh-bvh'],
  },
  worker: {
    format: 'es',
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
