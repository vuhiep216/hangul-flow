---
title: Hệ thống SRS, Hàng đợi chống lặp & Luyện tập liên tục
type: system
sources:
  - src/utils/srs.ts
  - src/utils/practiceQueue.ts
  - src/utils/storage.ts
  - src/components/practice/PracticeView.tsx
  - src/components/progress/ProgressView.tsx
  - src/utils/__tests__/srs.test.ts
  - src/utils/__tests__/practiceQueue.test.ts
anchors:
  - 'src/utils/srs.ts :: export function reviewCard('
  - 'src/utils/srs.ts :: export function filterLettersForPractice('
  - 'src/utils/practiceQueue.ts :: export interface PracticeHistoryState {'
  - 'src/utils/practiceQueue.ts :: export function pickNonRepeatingFromPool<T>('
  - 'src/utils/practiceQueue.ts :: export function pickNextPracticeLetter('
  - 'src/utils/storage.ts :: export function importProgressJson(raw: string): UserProgressData {'
  - 'src/components/practice/PracticeView.tsx :: const FILTER_OPTIONS: { id: PracticeFilter; label: string }[] = ['
  - 'src/components/practice/PracticeView.tsx :: const [qState, setQState] = useState(() =>'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[overview/architecture]]", "[[overview/pitfalls]]", "[[systems/stroke-evaluation]]"]
---

# Hệ thống SRS, Hàng đợi chống lặp & Luyện tập liên tục

## TL;DR
- Thuật toán lặp lại ngắt quãng (`srs.ts`) theo dõi `interval`, `easeFactor`, `repetitions`, `nextReviewAt`, `correctCount`, `wrongCount` cho từng chữ cái; trả lời sai đẩy `nextReviewAt = now + 30s` để củng cố.
- `practiceQueue.ts` giải quyết lỗi lặp bài bằng `PracticeHistoryState`: giữ cửa sổ giãn cách động (`letterCooldown`, `recentBlindWriteIds`) cho chữ cái và shuffle-bag (`seenPoolKeys`) cho từ vựng / âm tiết / trọng âm / biến âm / giao tiếp.
- Toàn bộ tiến độ lưu tại `localStorage` khoá `hangulflow_v1` (`storage.ts`), có `exportProgressJson` / `importProgressJson` để chuyển máy không cần tài khoản.

## Vai trò
Điều phối việc ôn tập liên tục qua 9 chế độ lọc (`smart`, `handwriting`, `confusables`, `vowels`, `consonants`, `batchim_words`, `pitch_accent`, `pronunciation_rules`, `greetings_classroom`) sao cho chữ yếu quay lại hợp lý mà không lặp nhàm chán liên tiếp.

## Thành phần chính
| File | Dòng (đo) | Vai trò |
|---|---:|---|
| `src/utils/srs.ts` | 130 | SM-2 rút gọn (`createInitialCard`, `reviewCard`, `getMasteryLevel`, `filterLettersForPractice`) |
| `src/utils/practiceQueue.ts` | 170 | Hàng đợi chống lặp cho chữ cái SRS và shuffle-bag cho các pool câu hỏi |
| `src/utils/storage.ts` | 118 | Lưu/nạp `hangulflow_v1`, tính `streak`, sanitize `completedLessons`, Export/Import JSON |
| `src/components/practice/PracticeView.tsx` | 1.034 | Điều phối câu hỏi, phím tắt `1-4`/`Space`/`Enter`, phản hồi và cập nhật SRS |
| `src/components/progress/ProgressView.tsx` | 387 | Heatmap 40 chữ, thống kê, hướng dẫn cài PWA, Export/Import/Reset JSON |

## Luồng hoạt động
1. `PracticeView` giữ trạng thái `qState` (`{ question, nextHistory }`) được tạo thuần khiết bởi `buildQuestion(filter, cards, stepCount, history)` — an toàn với React 19 `StrictMode`.
2. Với câu hỏi bảng chữ cái: `pickNextPracticeLetter` loại trừ các chữ trong cửa sổ `letterCooldown` (và `recentBlindWriteIds` khi là `blind_write`), gom vào 4 nhóm (`dueWeak`, `dueNormal`, `brandNew`, `later`) và chọn ngẫu nhiên trong nhóm (trộn `30%` chữ mới khi có `dueWeak` để không bị kẹt).
3. Với `syllable_build` (140 âm), `batchim_words`, `pitch_accent`, `pronunciation_rules`, `greetings_classroom`: `pickNonRepeatingFromPool` đi hết toàn bộ danh sách rồi mới reset vòng, đồng thời chặn trùng giữa câu cuối vòng cũ và câu đầu vòng mới.

## Bẫy & điều bất ngờ
- **Nguyên nhân từng gây lặp bài**: `prioritized.slice(0, 6)` kết hợp điểm `500` đồng hạng cho chữ mới + `Math.random()` trần ở các pool khác. Không dùng lại `getPrioritizedLetters(...).slice(0, 6)` trong `PracticeView`.
- **Dữ liệu `hangulflow_v1` là vùng Mức 4**: đổi schema phải giữ tương thích ngược ở `loadProgress` và `importProgressJson` → xem [[overview/pitfalls]] mục C.

## Nợ kỹ thuật
- `PracticeHistoryState` chỉ sống trong bộ nhớ phiên hiện tại của `PracticeView` (chuyển sang tab khác rồi quay lại sẽ khởi tạo hàng đợi mới dù thẻ SRS trong `localStorage` vẫn giữ nguyên) — xem [[debt/debt-register]] D-005.
- `PracticeView.tsx` dài `1.034` dòng và chứa cả `SITUATIONAL_GREETING_QUESTIONS` nội tuyến (D-001).

## Câu hỏi mở
- Có cần tách `SITUATIONAL_GREETING_QUESTIONS` sang `src/data/starterCourse.ts` và lưu `PracticeHistoryState` nhẹ ở `App.tsx` (hoặc `sessionStorage`) để chuyển tab giữa chừng vẫn nhớ lịch sử câu vừa làm?

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Tạo trang mô tả SRS, hàng đợi chống lặp và lưu trữ tiến độ.
