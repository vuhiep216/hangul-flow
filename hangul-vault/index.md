---
title: Index
type: meta
verified_commit: 54a8679
verified_at: 2026-12-14
status: verified
---

# hangul-vault — Index

Bộ não thứ hai của **HangulFlow** (`hangul-flow`, React 19 + TypeScript + Vite 6 + `vite-plugin-pwa`). Luật: [CLAUDE.md](CLAUDE.md). Nhật ký: [[log]].
Khi query: đọc trang này trước → mở trang liên quan → chỉ đọc code khi wiki thiếu.
**Trước khi sửa code, chạy `generate:audio`, build hoặc push: đọc [[overview/pitfalls]].**

Định dạng dòng: `[[slug]]` — tóm tắt · confidence · verified_commit

## Tổng quan
- [[overview/pitfalls]] — ⭐ Checklist bẫy thật đã gặp: `say` sandbox ra file 572B, GitHub Pages subpath, xung đột `hiepvhnstage` vs `vuhiep216` trong Keychain/Fork, lặp bài SRS, `blind_write`, Node v25 · high · 54a8679
- [[overview/baseline]] — Số đo nền tại `54a8679`: 36 file `src/` (11.141 dòng), 2 script (455 dòng), 268 audio (2.1M), 26 tests, precache 4734.92 KiB · high · 54a8679
- [[overview/architecture]] — Bản đồ kiến trúc 3 lớp (UI 5 tab / Lõi xử lý & dữ liệu / PWA Workbox) và luồng điều hướng · high · 54a8679

## Systems
- [[systems/offline-audio-pwa]] — Pipeline sinh 268 `.m4a` (macOS Yuna), `audioEngine.ts` + Web Speech fallback, 4 font Hàn `korean-*.css`, `generate-icons.mjs`, PWA + GitHub Pages · high · 54a8679
- [[systems/stroke-evaluation]] — Đường nét SVG đa biến thể (`strokePaths.ts`), `StrokeAnimator`, `WritingCanvas`, chấm nét khắt khe & đa biến thể (`strokeEvaluator.ts`) · high · 54a8679
- [[systems/practice-srs-queue]] — SM-2 (`srs.ts`), hàng đợi chống lặp & shuffle-bag (`practiceQueue.ts`), `PracticeView`, lưu tiến độ `hangulflow_v1` & JSON Backup (`storage.ts`) · high · 54a8679

## Flows
_(chưa có)_

## Nợ kỹ thuật
- [[debt/debt-register]] — Sổ nợ D-001…D-008 (LLM đánh giá): kích thước `PracticeView.tsx`, CI thiếu `vitest run`, fallback audio câu dài, `isClosedLoop`... · high · 54a8679

## ADR
- [[adr/adr-0001-pwa-offline-bundled-audio]] — (người dùng quyết) Web PWA đa nền tảng + đóng gói sẵn 268 `.m4a` & 4 font offline + fallback Web Speech · high · 54a8679
- [[adr/adr-0002-github-pages-subpath-and-repo-git-auth]] — (người dùng quyết) Deploy `vuhiep216.github.io/hangul-flow/` với `VITE_BASE_PATH` và tách `credential.helper` riêng trong `.git/config` · high · 54a8679

## Queries
_(chưa có)_

## Sổ sách
- [[glossary]] — Thuật ngữ / định danh code → trang
- [[source-map]] — File/thư mục code → trang wiki + độ phủ
- [[log]] — Nhật ký thao tác (append-only)

## Backlog ingest (đề xuất, thứ tự do LLM đánh giá)
1. `systems/starter-course` — Giáo trình 8 bài (`src/data/starterCourse.ts`, 1.129 dòng), trọng âm Seoul (`PitchRulesSection`), 9 quy tắc biến âm (`PronunciationRulesSection`), hội thoại & lớp học (`ConversationsSection`).
2. `systems/syllable-lab` — Toán Hangul Unicode `0xAC00 + I*588 + M*28 + F`, `vietnameseSyllableApprox`, `SyllableLabView` (498 dòng).
3. `systems/curriculum-data` — Kiểm kê chi tiết 40 chữ (`hangulLetters.ts`, 794 dòng), 7 nhóm Batchim & 40 từ mẫu (`batchimAndWords.ts`, 305 dòng).
