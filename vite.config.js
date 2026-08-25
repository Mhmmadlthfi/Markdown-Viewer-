import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { localDocsPlugin } from './vite-plugin-local-docs.js';

export default defineConfig({
  // base: './',
  base: '/mockup/docs-md/',
  plugins: [
    react(),
    tailwindcss(),
    localDocsPlugin()
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    port: 3000,
    open: true,
  }
});
