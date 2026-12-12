import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.DEMO_BASE ?? '/',
  plugins: [tailwindcss()],
  // 5391 to 5395 belong to 掃街, Taste Quest, the gamifiedUI demo and the inkpaperUI demo.
  server: { port: 5396, strictPort: true },
  preview: { port: 5396, strictPort: true },
});
