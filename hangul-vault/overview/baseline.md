---
title: Baseline — số đo nền của codebase HangulFlow
type: overview
sources:
  - package.json
  - tsconfig.json
  - vite.config.ts
  - index.html
  - .github/workflows/deploy.yml
  - scripts/generate-audio.mjs
  - scripts/generate-icons.mjs
  - src/styles/fonts.css
anchors:
  - 'package.json :: "react": "^19.0.0",'
  - 'package.json :: "vite-plugin-pwa": "^0.21.1",'
  - 'tsconfig.json :: "types": ["vitest/globals", "vite-plugin-pwa/client"]'
  - 'vite.config.ts :: registerType: ''autoUpdate'','
  - 'index.html :: <meta name="apple-mobile-web-app-capable" content="yes" />'
  - '.github/workflows/deploy.yml :: VITE_BASE_PATH: /${{ github.event.repository.name }}/'
  - 'scripts/generate-audio.mjs :: const AUDIO_DIR = path.join(ROOT, ''public'', ''audio'');'
  - 'scripts/generate-icons.mjs :: const ICONS_DIR = path.join(ROOT, ''public'', ''icons'');'
  - 'src/styles/fonts.css :: @import ''@fontsource/gaegu/korean-400.css'';'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[overview/architecture]]", "[[overview/pitfalls]]", "[[source-map]]", "[[systems/offline-audio-pwa]]"]
---

# Baseline — số đo nền của codebase

> Đo trực tiếp tại commit `54a8679`, nhánh `main`, ngày 2026-12-14.

## TL;DR
- Ngăn xếp: **React 19** + **TypeScript 5.7 (strict)** + **Vite 6** + **Tailwind CSS v4** + **`vite-plugin-pwa`** (Workbox) + **Vitest 3 (`jsdom`)**.
- Quy mô mã nguồn đo tại `54a8679`: **36 file** trong `src/` (**11.141 dòng**), **2 script** trong `scripts/` (**455 dòng**).
- Tài nguyên đóng gói offline: **268 file `.m4a`** (**2.1 MB**) sinh từ macOS `say -v Yuna` + `afconvert`, **4 họ font tiếng Hàn** (`Noto Sans KR`, `Gowun Batang`, `Nanum Pen Script`, `Gaegu`) qua import đơn file `korean-*.css`, và **3 icon PNG** (`192`, `512`, `apple-touch-icon-180`).
- Kiểm thử tự động: **6 file test, 26 test case** đều pass (`tsc --noEmit`: 0 lỗi; `vite build`: 286 entries precache, `4734.92 KiB`).
- Triển khai: GitHub Pages (`https://vuhiep216.github.io/hangul-flow/`) qua `.github/workflows/deploy.yml` trên push `main`.

## 1. Phụ thuộc & Công cụ
- Runtime dependencies (`package.json`): `react`, `react-dom`, `lucide-react`, `@fontsource/noto-sans-kr`, `@fontsource/gowun-batang`, `@fontsource/nanum-pen-script`, `@fontsource/gaegu`.
- Dev dependencies: `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `vite-plugin-pwa`, `typescript`, `vitest`, `jsdom`.
- Môi trường kiểm chứng: `node v25.2.1`, `npm 11.6.2`, macOS `say -v Yuna (ko_KR)` + `/usr/bin/afconvert`.

## 2. Phân bổ mã nguồn (`src/` và `scripts/`)
Đo bằng `find src -type f \( -name '*.ts' -o -name '*.tsx' -o -name '*.css' \) -print0 | xargs -0 wc -l`:

| Nhóm | Số file | Số dòng | Ghi chú |
|---|---:|---:|---|
| `src/data/` (không tính test) | 4 | 3.278 | Gồm `audioManifest.ts` (510 dòng, sinh tự động), `hangulLetters.ts` (794), `strokePaths.ts` (844), `batchimAndWords.ts` (305), `starterCourse.ts` (1.129) — *5 file, tổng 3.583 dòng* |
| `src/components/` | 12 | 4.892 | `learn/` (5), `write/` (3), `practice/` (1: 1.034 dòng), `syllables/` (1: 498), `progress/` (1: 387), `layout/` (1: 224) |
| `src/utils/` (không tính test) | 6 | 1.386 | `strokeEvaluator.ts` (536), `hangul.ts` (297), `practiceQueue.ts` (170), `audioEngine.ts` (135), `srs.ts` (130), `storage.ts` (118) |
| `src/__tests__/` & `**/__tests__/` | 6 | 589 | 26 tests trong `hangul`, `srs`, `strokeEvaluator`, `practiceQueue`, `curriculum`, `App` |
| Entry, types, styles (`App.tsx`, `main.tsx`, `hangul.ts`, `css`, `vite-env.d.ts`) | 7 | 551 | `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true` |
| `scripts/` | 2 | 455 | `generate-audio.mjs` (279), `generate-icons.mjs` (176) |

*(Tổng `src/`: 36 file, 11.141 dòng; `scripts/`: 2 file, 455 dòng.)*

## 3. Tài nguyên offline & PWA Build
- `find public/audio -name '*.m4a' | wc -l` = **268**, `du -sh public/audio` = **2.1M**.
- `vite build` tạo `dist/sw.js`, `dist/workbox-9c191d2f.js`, `dist/manifest.webmanifest`, precache **286 entries (4734.92 KiB)**.
- Bảng chữ và biến thể: 40 chữ cái (10 nguyên âm đơn, 14 phụ âm đơn, 5 phụ âm căng, 11 nguyên âm ghép), 7 nhóm Batchim, 40 từ mẫu, giáo trình 8 bài (`COURSE_LESSONS`), trọng âm Seoul (`PITCH_ACCENT_RULES`), 9 quy tắc biến âm (`PRONUNCIATION_RULES`), hội thoại & từ vựng lớp học.

## 4. CI & Kiểm thử
- `.github/workflows/deploy.yml`: Node `22`, `npm ci`, `VITE_BASE_PATH="/${{ github.event.repository.name }}/" npm run build`, deploy lên GitHub Pages.
- Lưu ý: CI hiện chỉ chạy `npm run build` (`tsc --noEmit && vite build`), **chưa** chạy `npm test` (`vitest run`) tự động trên workflow (ghi nhận ở [[debt/debt-register]] D-002).

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Đo và lập baseline cho codebase tại HEAD `54a8679`.
