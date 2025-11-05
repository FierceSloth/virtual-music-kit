import { defineConfig } from 'vite';

export default defineConfig({
  base: '/fiercesloth-JSFE2025Q3/',
  root: 'virtual-music-kit',
  build: {
    outDir: '../dist',
    minify: false,
    cssMinify: false,
    sourcemap: true,
  },
  css: {
    devSourcemap: true,
  },
  server: {
    port: 5173,
    open: true,
  },
});
