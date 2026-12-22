import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base so the built dist/ folder works seamlessly on
// Vercel, Netlify, Cloudflare Pages, GitHub Pages subpaths, or local previews.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
