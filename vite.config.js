import { defineConfig } from 'vite';

export default defineConfig({
  // Keep asset paths compatible with GitHub Pages project hosting.
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
