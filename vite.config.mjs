import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
export default defineConfig({
  base: './',
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    target: 'es2022',
    minify: true,
    outDir: 'glass-assets',
    emptyOutDir: true,
    lib: { entry: fileURLToPath(new URL('./src/glass-preview.jsx', import.meta.url)), formats: ['es'], fileName: () => 'ledger-glass.js', cssFileName: 'ledger-glass' }
  }
});
