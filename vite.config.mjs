// vite.config.mjs
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: '.',            // root folder
  base: './',           // relative paths for Vercel
  server: {
    port: 5173,
    open: true,
    host: true           // allows access from other devices
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
