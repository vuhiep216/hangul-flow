---
title: Source map (file & thư mục code → trang wiki)
type: meta
verified_commit: 54a8679
verified_at: 2026-12-14
status: verified
---

# Source map

Bản đồ nguồn tại `54a8679`: mỗi file/thư mục code → trang wiki đã phủ + độ phủ. Dùng để biết khi sửa file nào thì phải cập nhật trang nào (luật §1.3).

| File / Thư mục | Dòng (đo) | Trang wiki | Độ phủ |
|---|---:|---|---|
| `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html` | — | [[overview/baseline]], [[systems/offline-audio-pwa]], [[adr/adr-0002-github-pages-subpath-and-repo-git-auth]] | ✅ đầy đủ |
| `.github/workflows/deploy.yml` | 56 | [[overview/baseline]], [[systems/offline-audio-pwa]], [[adr/adr-0002-github-pages-subpath-and-repo-git-auth]] | ✅ đầy đủ |
| `scripts/generate-audio.mjs`, `scripts/generate-icons.mjs` | 455 | [[systems/offline-audio-pwa]], [[overview/pitfalls]] | ✅ đầy đủ |
| `public/audio/**/*.m4a` (268 file), `public/icons/*.png` (3 file) | — (2.1M audio) | (tài nguyên sinh) [[systems/offline-audio-pwa]] | — không neo |
| `src/data/audioManifest.ts` | 510 | (code sinh) [[systems/offline-audio-pwa]] | — không neo |
| `src/App.tsx`, `src/main.tsx`, `src/components/layout/AppShell.tsx` | 442 | [[overview/architecture]] | 🟡 điều hướng & PWA init |
| `src/styles/fonts.css`, `src/index.css` | 60 | [[systems/offline-audio-pwa]], [[overview/pitfalls]] | ✅ `fonts.css` |
| `src/utils/audioEngine.ts` | 135 | [[systems/offline-audio-pwa]], [[overview/pitfalls]] | ✅ đầy đủ |
| `src/utils/strokeEvaluator.ts` | 536 | [[systems/stroke-evaluation]], [[overview/pitfalls]] | ✅ đầy đủ |
| `src/data/strokePaths.ts` | 844 | [[systems/stroke-evaluation]] | 🟡 cơ chế & danh sách chữ đa biến thể |
| `src/components/write/` (`StrokeAnimator`, `WritingCanvas`, `WriteView`) | 843 | [[systems/stroke-evaluation]], [[overview/pitfalls]] | ✅ đầy đủ |
| `src/utils/srs.ts`, `src/utils/practiceQueue.ts`, `src/utils/storage.ts` | 418 | [[systems/practice-srs-queue]], [[overview/pitfalls]] | ✅ đầy đủ |
| `src/components/practice/PracticeView.tsx`, `src/components/progress/ProgressView.tsx` | 1.421 | [[systems/practice-srs-queue]], [[debt/debt-register]] | 🟡 luồng & chống lặp |
| `src/utils/hangul.ts`, `src/components/syllables/SyllableLabView.tsx` | 795 | [[overview/architecture]], [[index]] (backlog) | ⬜ |
| `src/data/hangulLetters.ts`, `src/data/batchimAndWords.ts`, `src/types/hangul.ts` | 1.364 | [[overview/baseline]], [[index]] (backlog) | 🟡 một phần |
| `src/data/starterCourse.ts` | 1.129 | [[overview/baseline]], [[index]] (backlog) | ⬜ (chưa ingest) |
| `src/components/learn/` (5 file) | 1.689 | [[overview/architecture]], [[index]] (backlog) | ⬜ (chưa ingest) |
| `src/**/__tests__/*.test.ts(x)` (6 file, 26 test) | 589 | [[overview/baseline]], [[overview/pitfalls]] | 🟡 đã kiểm chạy |

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Tạo source map ban đầu cho `hangul-flow` tại `54a8679`.
