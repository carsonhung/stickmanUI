import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.DEMO_BASE ?? '/',
  plugins: [tailwindcss()],
  // Five pages: the kit's demo, the storyboard maker, the 三國演義 and 紅樓夢 books, and 聽陳蕾士的琴箏.
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        sango: fileURLToPath(new URL('./sango.html', import.meta.url)),
        hongloumeng: fileURLToPath(new URL('./hongloumeng.html', import.meta.url)),
        storyboard: fileURLToPath(new URL('./storyboard.html', import.meta.url)),
        zheng: fileURLToPath(new URL('./zheng.html', import.meta.url)),
      },
    },
  },
  // 5391 to 5395 belong to 掃街, Taste Quest, the gamifiedUI demo and the inkpaperUI demo.
  server: { port: 5396, strictPort: true },
  preview: { port: 5396, strictPort: true },
});
