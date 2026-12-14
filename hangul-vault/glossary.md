---
title: Glossary
type: meta
verified_commit: 54a8679
verified_at: 2026-12-14
status: verified
---

# Glossary

Thuật ngữ / định danh code → nghĩa → trang. Sắp theo ABC. Thêm mục trong cùng lượt ingest nhắc tới nó.

| Thuật ngữ | Nghĩa | Trang |
|---|---|---|
| `alternateStrokeSets` | Prop của `WritingCanvas` truyền các biến thể nét khác ngoài `variants[0]` để `blind_write` chấp nhận cả viết tay | [[systems/stroke-evaluation]] |
| `audioManifest.ts` | File sinh tự động bởi `scripts/generate-audio.mjs` ánh xạ khóa ASCII & chữ Hàn sang đường dẫn `.m4a` (không sửa tay) | [[systems/offline-audio-pwa]], [[overview/pitfalls]] |
| Batchim (받침) | Phụ âm cuối đứng dưới đáy âm tiết Hangul; 27 cách viết quy về 7 âm đóng đại diện | [[overview/baseline]] |
| `blind_write` | Dạng bài tự viết không nhìn mẫu trong `PracticeView`, chấm khắt khe qua `evaluateDrawingAcrossVariants` | [[systems/stroke-evaluation]], [[systems/practice-srs-queue]] |
| `credential.helper` | Cấu hình cục bộ trong `.git/config` ép `hangul-flow` dùng token `vuhiep216` từ `/opt/homebrew/bin/gh` thay cho `osxkeychain` (`hiepvhnstage`) | [[adr/adr-0002-github-pages-subpath-and-repo-git-auth]], [[overview/pitfalls]] |
| `evaluateDrawingAcrossVariants` | Hàm chấm nét chạy `evaluateDrawing` qua mọi `StrokePath[]` hợp lệ và chọn kết quả cao nhất | [[systems/stroke-evaluation]] |
| `fork_cli` | CLI bên trong `/Applications/Fork.app/Contents/Resources/fork_cli` để mở đúng repo vào tab Fork (thay cho `open -a Fork`) | [[overview/pitfalls]] |
| `hangulflow_v1` | Khoá `localStorage` lưu toàn bộ `UserProgressData` (SRS cards, `completedLessons`, `streak`, `theme`) | [[systems/practice-srs-queue]], [[overview/pitfalls]] |
| `isClosedLoop` | Kiểm tra nét khép kín (`ㅇ`, bụng `ㅎ`) để không phạt ngược chiều kim đồng hồ | [[systems/stroke-evaluation]], [[debt/debt-register]] |
| `korean-400.css` | File CSS đơn của `@fontsource` chỉ tải 1 file `.woff2`/font tiếng Hàn (~2.4 MB cho 4 họ font) | [[systems/offline-audio-pwa]], [[overview/pitfalls]] |
| `pickNextPracticeLetter` | Hàm chọn chữ cái trong `practiceQueue.ts` dùng cửa sổ cooldown & phân tầng SRS không thiên vị thứ tự chữ | [[systems/practice-srs-queue]] |
| `pickNonRepeatingFromPool` | Hàm chọn kiểu shuffle-bag trong `practiceQueue.ts` đi hết danh sách mới lặp và tránh trùng qua ranh giới vòng | [[systems/practice-srs-queue]] |
| `PracticeHistoryState` | Trạng thái lịch sử phiên luyện tập (`recentLetterIds`, `recentBlindWriteIds`, `seenPoolKeys`) | [[systems/practice-srs-queue]] |
| `resolveAssetUrl` | Hàm ghép `import.meta.env.BASE_URL` với đường dẫn audio để chạy đúng cả ở `/` và `/hangul-flow/` | [[systems/offline-audio-pwa]], [[adr/adr-0002-github-pages-subpath-and-repo-git-auth]] |
| `sampleSvgPath` | Bộ parse & lấy mẫu đường SVG (`M/L/Q/C/Z`) bằng TypeScript thuần để chạy được cả trong `jsdom` | [[systems/stroke-evaluation]], [[overview/pitfalls]] |
| `say -v Yuna` | Giọng TTS tiếng Hàn tích hợp trên macOS; phải chạy ngoài sandbox khi sinh `.m4a` | [[systems/offline-audio-pwa]], [[overview/pitfalls]] |
| `VITE_BASE_PATH` | Biến môi trường truyền `/hangul-flow/` cho `vite.config.ts` khi build GitHub Pages | [[adr/adr-0002-github-pages-subpath-and-repo-git-auth]] |
| `WritingVariant` | Một biến thể cách viết của chữ Hangul (`print`, `handwriting_common`, `handwriting_fast`, `serif`) kèm bộ `strokes` riêng | [[systems/stroke-evaluation]] |

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Tạo glossary ban đầu cho `hangul-flow`.
