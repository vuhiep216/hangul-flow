---
title: Sổ nợ kỹ thuật
type: debt
sources:
  - src/components/practice/PracticeView.tsx
  - .github/workflows/deploy.yml
  - src/utils/audioEngine.ts
  - src/utils/strokeEvaluator.ts
  - src/utils/srs.ts
  - src/utils/storage.ts
anchors:
  - 'src/components/practice/PracticeView.tsx :: const SITUATIONAL_GREETING_QUESTIONS = ['
  - '.github/workflows/deploy.yml :: run: npm run build'
  - 'src/utils/audioEngine.ts :: function speakFallback(text: string, rate = 1.0): Promise<void> {'
  - 'src/utils/strokeEvaluator.ts :: function isClosedLoop(pts: Point[]): boolean {'
  - 'src/utils/srs.ts :: export function getPrioritizedLetters('
  - 'src/utils/storage.ts :: window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[overview/baseline]]", "[[overview/pitfalls]]", "[[systems/offline-audio-pwa]]", "[[systems/stroke-evaluation]]", "[[systems/practice-srs-queue]]"]
---

# Sổ nợ kỹ thuật

> **Cột "Mức (LLM)" là đánh giá của LLM, chưa được người dùng chốt** (luật §7).
> Mức: **P0** chạm dữ liệu lưu/offline cốt lõi · **P1** gây bug/trải nghiệm xấu · **P2** cản trở bảo trì · **P3** vệ sinh/tối ưu.

| ID | Nợ | Vị trí / bằng chứng | Mức (LLM) | Chốt | Trang |
|---|---|---|---|---|---|
| D-001 | `PracticeView.tsx` (1.034 dòng) phình to vì chứa cả builder cho 9 filter + dữ liệu `SITUATIONAL_GREETING_QUESTIONS` nội tuyến; Vite báo chunk JS > 500 kB (532.74 kB) | `src/components/practice/PracticeView.tsx` | P2 | ⬜ | [[systems/practice-srs-queue]] |
| D-002 | CI `.github/workflows/deploy.yml` chỉ chạy `npm run build` (`tsc --noEmit && vite build`), chưa chạy `npm test` (`vitest run`) trước khi deploy | `.github/workflows/deploy.yml` | P2 | ⬜ | [[overview/baseline]] |
| D-003 | Các câu dài trong `starterCourse.ts` (Bài 6–8) và âm tiết hiếm ghép trong `SyllableLabView` chưa có file `.m4a` đóng gói sẵn, dựa vào `Web Speech API` (`speakFallback`) — một số máy Windows/iOS thiếu giọng Hàn offline sẽ im | `src/utils/audioEngine.ts` | P2 | ⬜ | [[systems/offline-audio-pwa]] |
| D-004 | `isClosedLoop` trong `strokeEvaluator.ts` bỏ qua kiểm tra chiều bút (ngược/thuận kim đồng hồ) cho nét vòng tròn như `ㅇ`, `ㅎ` | `src/utils/strokeEvaluator.ts` | P3 | ⬜ | [[systems/stroke-evaluation]] |
| D-005 | `PracticeHistoryState` chỉ lưu trong state nội bộ `PracticeView`, chuyển sang tab khác rồi quay lại sẽ tạo lại hàng đợi mới | `src/components/practice/PracticeView.tsx` | P3 | ⬜ | [[systems/practice-srs-queue]] |
| D-006 | `getPrioritizedLetters` trong `src/utils/srs.ts` không còn được `PracticeView` gọi sau khi chuyển sang `practiceQueue.ts` (chỉ còn test `srs.test.ts` gọi) | `src/utils/srs.ts` | P3 | ⬜ | [[systems/practice-srs-queue]] |
| D-007 | Gói font `.woff` dự phòng vẫn được Vite copy vào `dist/assets/` cùng `.woff2` từ `@fontsource/*/korean-*.css` khiến `dist/` nặng hơn mức chỉ dùng `.woff2` | `src/styles/fonts.css` | P3 | ⬜ | [[systems/offline-audio-pwa]] |
| D-008 | `localStorage` trên Safari iOS có thể bị dọn nếu người dùng không mở app trong thời gian dài khi chưa cài ra Màn hình chính; hiện mới có nút Export/Import JSON thủ công | `src/utils/storage.ts` | P2 | ⬜ | [[systems/practice-srs-queue]] |

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Lập sổ nợ kỹ thuật D-001…D-008 (LLM đánh giá).
