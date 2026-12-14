---
title: Hệ thống nét viết đa biến thể & Chấm điểm Canvas
type: system
sources:
  - src/data/strokePaths.ts
  - src/utils/strokeEvaluator.ts
  - src/components/write/StrokeAnimator.tsx
  - src/components/write/WritingCanvas.tsx
  - src/components/write/WriteView.tsx
  - src/utils/__tests__/strokeEvaluator.test.ts
anchors:
  - 'src/data/strokePaths.ts :: export const STROKE_VARIANTS: Record<string, WritingVariant[]> = {'
  - 'src/utils/strokeEvaluator.ts :: export function sampleSvgPath(d: string, samplesPerSegment = 18): Point[] {'
  - 'src/utils/strokeEvaluator.ts :: export function evaluateDrawing('
  - 'src/utils/strokeEvaluator.ts :: export function evaluateDrawingAcrossVariants('
  - 'src/components/write/StrokeAnimator.tsx :: export const StrokeAnimator: React.FC<StrokeAnimatorProps> = ({'
  - 'src/components/write/WritingCanvas.tsx :: alternateStrokeSets?: StrokePath[][];'
  - 'src/components/write/WriteView.tsx :: if (res.score >= 74 && (res.grade === ''good'' || res.grade === ''excellent'')) {'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[overview/architecture]]", "[[overview/pitfalls]]", "[[systems/practice-srs-queue]]"]
---

# Hệ thống nét viết đa biến thể & Chấm điểm Canvas

## TL;DR
- Các chữ có khác biệt rõ giữa đánh máy và viết tay (`ㅎ, ㅈ, ㅊ, ㄹ, ㅅ, ㅂ, ㅁ, ㄱ, ㅋ, ㄲ, ㅃ, ㅆ, ㅉ, ㅏ, ㅑ, ㅓ, ㅕ, ㅗ, ㅜ`) có 2–3 `WritingVariant` độc lập trong `src/data/strokePaths.ts`, trong hệ toạ độ chuẩn `0..100`.
- `strokeEvaluator.ts` dùng bộ parse SVG thuần TypeScript (`sampleSvgPath` hỗ trợ `M/L/Q/C/Z`), chạy giống hệt nhau trên trình duyệt và `jsdom`/Vitest.
- Chế độ chấm khắt khe phạt rõ: lệch số nét, sai thứ tự nét (`findBestPermutation`), ngược chiều bút (`directedDist` vs `reversedDist`, bỏ qua vòng tròn khép kín như `ㅇ`), méo tỉ lệ ngang–dọc, và nét viết quá nhỏ.
- Trong `blind_write` (`PracticeView`), `WritingCanvas` truyền `alternateStrokeSets` để `evaluateDrawingAcrossVariants` chấm công bằng cả kiểu đánh máy lẫn viết tay hợp lệ.

## Vai trò
Giúp người mới học phân biệt đúng các cách viết khác nhau của cùng 1 âm (tránh bỡ ngỡ khi gặp `ㅎ`/`ㅈ`/`ㅊ` viết tay ngoài đời), đồng thời rèn đúng số nét, thứ tự nét và chiều bút hoàn toàn offline.

## Thành phần chính
| File | Dòng (đo) | Vai trò |
|---|---:|---|
| `src/data/strokePaths.ts` | 844 | Định nghĩa đường nét SVG và biến thể đánh máy / viết tay cho 40 chữ |
| `src/utils/strokeEvaluator.ts` | 536 | Parse SVG thuần TS, chuẩn hoá chặt, chấm đơn biến thể & đa biến thể |
| `src/components/write/StrokeAnimator.tsx` | 204 | Trình diễn SVG tuần tự từng nét có đánh số `1, 2, 3...` và mô tả tiếng Việt |
| `src/components/write/WritingCanvas.tsx` | 356 | Bảng vẽ HTML5 Canvas Retina DPR, PointerEvents, 3 chế độ (`trace`/`faint`/`blind`) |
| `src/components/write/WriteView.tsx` | 283 | Phòng tập viết chuyên biệt, chỉ ghi điểm SRS khi đạt `>= 74` (`good`/`excellent`) |

## Luồng hoạt động
1. Người dùng vẽ bằng `PointerEvents` trên `WritingCanvas` (toạ độ chuẩn hoá `0..100`).
2. `handleEvaluate`: nếu có `alternateStrokeSets` (như `blind_write`) thì gọi `evaluateDrawingAcrossVariants`, ngược lại gọi `evaluateDrawing` theo đúng `WritingVariant` đang tập ở `WriteView`.
3. `evaluateDrawing` kiểm tra độ dài tối thiểu (`totalUserArcLen >= 15`) và kích thước (`>= 38%` span mẫu), chuẩn hoá biên độ hẹp (`scale` trong `[0.84, 1.2]`, `shift` trong `[-7, 7]`), phạt sai số nét / thứ tự / chiều bút / tỉ lệ, rồi trả về `score`, `grade`, `feedback`, `strokeFeedback`, `coverage`, `precision`, và danh sách `issues`.

## Bẫy & điều bất ngờ
- **Đừng bỏ `alternateStrokeSets` ở `blind_write`**: chỉ chấm theo `variants[0]` sẽ đánh trượt các nét viết tay đúng, dẫn tới vòng lặp SRS.
- **Giữ `touch-none` trên `<canvas>` và tránh `SVGPathElement.getPointAtLength()`**: chi tiết ở [[overview/pitfalls]] mục C.

## Nợ kỹ thuật
- Vòng lặp khép kín (`isClosedLoop`) miễn kiểm tra chiều bút (thuận hay ngược chiều kim đồng hồ đều được tính theo hình tròn) — chấp nhận được cho người mới học, ghi chú trong [[debt/debt-register]] D-004.

## Câu hỏi mở
- Có cần thêm chế độ hiển thị đường nét viết lệch màu đỏ trực tiếp lên Canvas khi `issues` chỉ ra nét số `k` bị sai?

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Tạo trang mô tả hệ thống nét viết đa biến thể và chấm điểm Canvas.
