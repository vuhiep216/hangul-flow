---
title: Log
type: meta
verified_commit: 54a8679
verified_at: 2026-12-14
status: verified
---

# Log

Append-only. Mỗi mục: `## [YYYY-MM-DD] <ingest|query|lint|drift|adr|schema|change|setup> | <tiêu đề>`.
5 mục gần nhất: `grep "^## \[" hangul-vault/log.md | tail -5`.

## [2026-12-11] change | Khởi tạo HangulFlow PWA & phát hiện/sửa bẫy build đầu tiên (`ca31de0` → `0a8c7ee`)
- Khởi tạo React 19 + Vite 6 + Tailwind v4 + `vite-plugin-pwa` + 40 chữ Hangul (nhiều biến thể SVG đánh máy/viết tay), `StrokeAnimator`, `WritingCanvas`, `SyllableLabView`, `PracticeView`, `ProgressView`.
- Phát hiện 1: import `400.css` của `@fontsource` kéo hàng trăm file font; đổi sang `korean-400.css` / `korean-700.css` (~2.4 MB).
- Phát hiện 2: `say -v Yuna` chạy trong sandbox xuất ra 268 file `.m4a` rỗng 572B (trùng MD5); chạy lại ngoài sandbox ra file thật (`2.1M`), nâng ngưỡng kiểm tra trong `curriculum.test.ts` lên `> 1500` bytes và kiểm tra payload khác nhau.
- Phát hiện 3: nhầm tài khoản GitHub (`hiepvhnstage` vs `vuhiep216`); đẩy lên `vuhiep216/hangul-flow`, cấu hình `VITE_BASE_PATH="/hangul-flow/"`, bật GitHub Pages (`https://vuhiep216.github.io/hangul-flow/`).
- Phát hiện 4: Node v25 trong sandbox lỗi `SecItemCopyMatching failed -50` với `npx`/`vitest`/`vite` và stub `localStorage` trong `jsdom`.

## [2026-12-11] change | Phiên âm tiếng Việt & chấm nét khắt khe (`5dd5861`)
- Thêm `viApproxShort` / `viReading` cho 40 chữ, 7 nhóm Batchim, 40 từ mẫu và `vietnameseSyllableApprox()` trong `src/utils/hangul.ts`.
- Nâng cấp `src/utils/strokeEvaluator.ts`: kiểm tra số nét, thứ tự nét (`findBestPermutation`), chiều bút (`directedDist` vs `reversedDist`, trừ `isClosedLoop`), tỉ lệ ngang–dọc, độ phủ tối thiểu và nâng ngưỡng đạt lên `>= 74%`.

## [2026-12-13] change | Giáo trình nhập môn 8 bài, trọng âm & 9 quy tắc biến âm (`b8de6ed`)
- Thêm `src/data/starterCourse.ts` (1.129 dòng), `CourseRoadmapSection`, `PitchRulesSection`, `PronunciationRulesSection`, `ConversationsSection`, mở rộng `PracticeView` với 3 filter mới (`pitch_accent`, `pronunciation_rules`, `greetings_classroom`) và lưu `completedLessons` trong `storage.ts`.

## [2026-12-14] change | Sửa Git auth cho Fork/VSCode & chống lặp bài kiểm tra viết (`54a8679`)
- Khắc phục lỗi 403 khi push: cấu hình `credential.helper` cục bộ trong `.git/config` gọi `/opt/homebrew/bin/gh auth token -h github.com -u vuhiep216`, tách khỏi `osxkeychain` (`hiepvhnstage`).
- Thêm `src/utils/practiceQueue.ts` (`pickNextPracticeLetter`, `pickNonRepeatingFromPool`) thay cho `prioritized.slice(0, 6)` và `Math.random()` trần; bổ sung `evaluateDrawingAcrossVariants` + `alternateStrokeSets` để `blind_write` chấm đúng cả nét viết tay hợp lệ.

## [2026-12-14] setup | Khởi tạo hangul-vault (theo mẫu mart-vault)
- Tạo cấu trúc `hangul-vault/` tại repo root (`54a8679`): `CLAUDE.md`, `index.md`, `log.md`, `glossary.md`, `source-map.md`, `overview/{pitfalls,baseline,architecture}.md`, `systems/{offline-audio-pwa,stroke-evaluation,practice-srs-queue}.md`, `debt/debt-register.md`, `adr/adr-0001..0002`, `_templates/`, `_tools/drift.sh`.
- Mục tiêu chính: ghi lại mọi bẫy môi trường/Git/audio/UI đã gặp để các phiên sửa code sau không lặp lại.
