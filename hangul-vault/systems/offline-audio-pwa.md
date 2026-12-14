---
title: Hệ thống âm thanh offline, Font & PWA
type: system
sources:
  - scripts/generate-audio.mjs
  - scripts/generate-icons.mjs
  - src/utils/audioEngine.ts
  - src/styles/fonts.css
  - vite.config.ts
  - index.html
  - .github/workflows/deploy.yml
  - src/data/__tests__/curriculum.test.ts
anchors:
  - 'scripts/generate-audio.mjs :: await execFileAsync(''say'', [''-v'', ''Yuna'', ''-r'', ''165'', ''-o'', aiffPath, task.spoken]);'
  - 'scripts/generate-audio.mjs :: ''/usr/bin/afconvert'','
  - 'scripts/generate-icons.mjs :: function encodePng(width, height, rgba) {'
  - 'src/utils/audioEngine.ts :: export function playAudioKey(key: string, rate = 1.0, fallbackText?: string): Promise<void> {'
  - 'src/utils/audioEngine.ts :: function speakFallback(text: string, rate = 1.0): Promise<void> {'
  - 'src/styles/fonts.css :: @import ''@fontsource/nanum-pen-script/korean-400.css'';'
  - 'vite.config.ts :: globPatterns: [''**/*.{js,css,html,svg,png,woff2,m4a}''],'
  - '.github/workflows/deploy.yml :: uses: actions/deploy-pages@v4'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[overview/architecture]]", "[[overview/pitfalls]]", "[[adr/adr-0001-pwa-offline-bundled-audio]]", "[[adr/adr-0002-github-pages-subpath-and-repo-git-auth]]"]
---

# Hệ thống âm thanh offline, Font & PWA

## TL;DR
- Toàn bộ 268 file phát âm tiếng Hàn (`.m4a`, 48kbps AAC, tổng `2.1M`) được tạo sẵn lúc dev bằng macOS `say -v Yuna` + `afconvert` và commit thẳng vào repo (`public/audio/`) để GitHub Actions Linux build được mà không cần macOS.
- Runtime (`audioEngine.ts`) ưu tiên phát `.m4a` cục bộ qua `resolveAssetUrl()` (hỗ trợ cả `/` lẫn subpath `/hangul-flow/`), cache `HTMLAudioElement`, và fallback sang `window.speechSynthesis` (`ko-KR`) cho tổ hợp tự ghép hiếm.
- 4 bộ font tiếng Hàn đóng gói cục bộ qua `@fontsource/*/korean-400.css` (và `noto-sans-kr/korean-700.css`) giữ tổng gói precache Workbox ở mức `4734.92 KiB` (286 entries).
- `generate-icons.mjs` tự vẽ PNG (`180`, `192`, `512`) bằng Node thuần + `zlib` để không phụ thuộc `qlmanage` (bị sandbox chặn).

## Vai trò
Đảm bảo người học trên iPhone, Android, Windows và Mac có đầy đủ phát âm tiếng Hàn chuẩn, 4 kiểu font đánh máy/viết tay và khả năng cài app chạy **100% offline** sau lần tải đầu tiên qua HTTPS.

## Thành phần chính
| File | Dòng (đo) | Vai trò |
|---|---:|---|
| `scripts/generate-audio.mjs` | 279 | Sinh 268 file `.m4a` + xuất `src/data/audioManifest.ts` |
| `scripts/generate-icons.mjs` | 176 | Render icon PNG chữ `한` bằng Node thuần (`zlib.deflateSync`) |
| `src/utils/audioEngine.ts` | 135 | Phát `.m4a`, đổi tốc độ `0.7x`/`1.0x`, unlock audio iOS, fallback Web Speech |
| `src/styles/fonts.css` | 21 | Import 4 bộ font Hàn bản đơn file (`korean-*.css`) |
| `vite.config.ts` | 50 | Cấu hình `base` động (`VITE_BASE_PATH`) và Workbox `VitePWA` |
| `.github/workflows/deploy.yml` | 56 | CI build với `VITE_BASE_PATH="/hangul-flow/"` và deploy GitHub Pages |

## Luồng hoạt động
1. `playAudioKey(key, rate, fallbackText)` tra `AUDIO_KEY_TO_PATH[key]` trong `audioManifest.ts`.
2. Nếu có URL: `resolveAssetUrl()` ghép `import.meta.env.BASE_URL` với đường dẫn tương đối (`audio/...`) rồi phát bằng `HTMLAudioElement` (đã unlock `AudioContext` ở lần chạm đầu trên iOS Safari).
3. Nếu không có trong bộ 268 file thu sẵn (vd tổ hợp vần hiếm tự ghép trong `SyllableLabView` hoặc câu dài ở Bài 7–8): `playKoreanText` chuyển qua `speakFallback` (`SpeechSynthesisUtterance` giọng `ko-KR`).

## Bẫy & điều bất ngờ
- **Không chạy `generate-audio.mjs` trong sandbox**: `say -v Yuna` không truy cập được daemon âm thanh macOS và xuất ra file 572B rỗng giống hệt nhau.
- **Giữ nguyên tên file ASCII và `resolveAssetUrl()`**: tránh lỗi Unicode NFD/NFC và lỗi 404 trên subpath `/hangul-flow/`.
- **Chi tiết đầy đủ các bẫy build/iOS Safari**: xem [[overview/pitfalls]] mục A.

## Nợ kỹ thuật
- Các câu dài trong giáo trình 8 bài (`starterCourse.ts`) và hội thoại dài hiện phụ thuộc fallback `Web Speech API` khi online/trên thiết bị có gói giọng Hàn (đăng ký ở [[debt/debt-register]] D-003).

## Câu hỏi mở
- Có cần thu thêm `.m4a` cho toàn bộ câu Bài 6–8 và ma trận mở rộng 19×8 = 152 âm tiết (`CourseRoadmapSection`) hay giữ như hiện tại để khống chế dung lượng precache dưới 5 MB?

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Tạo trang mô tả hệ thống âm thanh offline, font và PWA.
