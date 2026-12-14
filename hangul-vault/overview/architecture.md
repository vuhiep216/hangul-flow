---
title: Kiến trúc tổng quan (bản đồ hệ thống)
type: overview
sources:
  - src/App.tsx
  - src/components/layout/AppShell.tsx
  - src/components/learn/LearnView.tsx
  - src/components/write/WriteView.tsx
  - src/components/syllables/SyllableLabView.tsx
  - src/components/practice/PracticeView.tsx
  - src/components/progress/ProgressView.tsx
anchors:
  - 'src/App.tsx :: export function App() {'
  - 'src/App.tsx :: registerSW({'
  - 'src/components/layout/AppShell.tsx :: const NAV_ITEMS:'
  - 'src/components/learn/LearnView.tsx :: export const LearnView:'
  - 'src/components/write/WriteView.tsx :: export const WriteView:'
  - 'src/components/syllables/SyllableLabView.tsx :: export const SyllableLabView:'
  - 'src/components/practice/PracticeView.tsx :: export const PracticeView:'
  - 'src/components/progress/ProgressView.tsx :: export const ProgressView:'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[overview/baseline]]", "[[overview/pitfalls]]", "[[systems/offline-audio-pwa]]", "[[systems/stroke-evaluation]]", "[[systems/practice-srs-queue]]", "[[source-map]]"]
---

# Kiến trúc tổng quan

> Bản đồ kiến trúc 3 lớp của **HangulFlow** (Giao diện 5 tab → Lõi xử lý & Dữ liệu cục bộ → PWA Offline Service Worker) tại commit `54a8679`.

## TL;DR
- Toàn bộ trạng thái người học (`UserProgressData` gồm thẻ SRS, streak, thống kê, theme) do `App.tsx` giữ và đồng bộ xuống `localStorage` (`hangulflow_v1`).
- 5 màn hình điều hướng qua `AppShell` (Bottom Tab Bar trên Mobile / Sidebar trên Desktop): **Học** (`LearnView`), **Tập Viết** (`WriteView`), **Ghép Vần** (`SyllableLabView`), **Luyện Tập** (`PracticeView`), **Tiến Độ** (`ProgressView`).
- Dữ liệu giáo trình thuần TypeScript (`hangulLetters.ts`, `strokePaths.ts`, `batchimAndWords.ts`, `starterCourse.ts`) được đóng gói thẳng vào JS bundle, kết hợp 268 file `.m4a` và 4 font `@fontsource` được Workbox precache cho chế độ 100% offline.
- Trước khi sửa code hoặc deploy: xem [[overview/pitfalls]].

## Luồng điều hướng & luồng dữ liệu

```
App.tsx (state UserProgressData + PWA registerSW + cross-tab handoff)
 ├── LearnView ──(onOpenWrite)─────────────────────────▶ WriteView
 │     ├── CourseRoadmapSection (8 bài)
 │     ├── CharacterDetailModal (4 font + biến thể nét)
 │     ├── PitchRulesSection / PronunciationRulesSection / ConversationsSection
 ├── WriteView ──(StrokeAnimator + WritingCanvas)──────▶ strokeEvaluator
 ├── SyllableLabView (ghép CV/CVC + ma trận 14×10)────▶ hangul.ts + audioEngine
 ├── PracticeView (SRS + anti-repeat queue + 5+ dạng)──▶ practiceQueue + srs + strokeEvaluator
 └── ProgressView (Heatmap 40 chữ + JSON Backup)───────▶ storage.ts + onStartPractice
```

## Bản đồ hệ thống (trạng thái ingest)

| Hệ thống | Vị trí chính | Trang | Trạng thái |
|---|---|---|---|
| Âm thanh offline, Font & PWA | `scripts/generate-audio.mjs`, `src/utils/audioEngine.ts`, `vite.config.ts`, `.github/workflows/deploy.yml` | [[systems/offline-audio-pwa]] | ✅ verified (54a8679) |
| Dữ liệu nét viết & Chấm điểm Canvas | `src/data/strokePaths.ts`, `src/utils/strokeEvaluator.ts`, `src/components/write/` | [[systems/stroke-evaluation]] | ✅ verified (54a8679) |
| SRS, Hàng đợi chống lặp & Luyện tập | `src/utils/srs.ts`, `src/utils/practiceQueue.ts`, `src/utils/storage.ts`, `src/components/practice/PracticeView.tsx` | [[systems/practice-srs-queue]] | ✅ verified (54a8679) |
| Giáo trình 8 bài, trọng âm & biến âm | `src/data/starterCourse.ts`, `src/components/learn/` | — (chưa tách trang riêng) | ⏳ backlog (xem [[source-map]]) |
| Toán Hangul & Ghép vần | `src/utils/hangul.ts`, `src/components/syllables/SyllableLabView.tsx` | — (chưa tách trang riêng) | ⏳ backlog (xem [[source-map]]) |

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Tạo bản đồ kiến trúc tổng quan cho `hangul-flow`.
