import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: '127.0.0.1',
    port: 8770,
    open: false
  },
  preview: {
    host: '127.0.0.1',
    port: 8770
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    sourcemap: true
  }
});
