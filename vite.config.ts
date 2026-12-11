import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'HangulFlow — Học Tiếng Hàn Offline',
        short_name: 'HangulFlow',
        description:
          'Công cụ học và luyện tập bảng chữ cái Hangul, nhiều kiểu viết tay vs đánh máy, phát âm chuẩn và ghép vần 100% offline.',
        theme_color: '#1E3A5F',
        background_color: '#FAF7F2',
        display: 'standalone',
        orientation: 'any',
        start_url: base,
        scope: base,
        lang: 'vi',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,m4a}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
