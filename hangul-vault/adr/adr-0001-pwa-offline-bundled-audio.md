---
title: "ADR-0001: Kiến trúc PWA + Âm thanh đóng gói sẵn + Dự phòng Web Speech"
type: adr
origin: user
sources:
  - vite.config.ts
  - scripts/generate-audio.mjs
  - src/utils/audioEngine.ts
  - src/styles/fonts.css
anchors:
  - 'vite.config.ts :: display: ''standalone'','
  - 'scripts/generate-audio.mjs :: console.log(`Generating/verifying ${tasks.length} Korean audio files using macOS Yuna...`);'
  - 'src/utils/audioEngine.ts :: return speakFallback(text, rate);'
  - 'src/styles/fonts.css :: @import ''@fontsource/gowun-batang/korean-400.css'';'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[systems/offline-audio-pwa]]", "[[overview/pitfalls]]"]
---

# ADR-0001: Kiến trúc PWA + Âm thanh đóng gói sẵn + Dự phòng Web Speech

## Bối cảnh
Người dùng cần công cụ học tiếng Hàn cho người mới bắt đầu chạy được trên cả điện thoại (iOS/Android), Windows và Mac, ưu tiên hoạt động offline mọi lúc mọi nơi và đảm bảo phát âm chuẩn không phụ thuộc máy có cài sẵn gói giọng Hàn hay không.

## Quyết định
1. Xây dựng dạng **Web PWA** (`vite-plugin-pwa` + Workbox `autoUpdate`) cài được lên Màn hình chính iOS/Android và trình duyệt Windows/Mac.
2. Sinh sẵn và đóng gói **268 file `.m4a`** (48kbps AAC từ giọng macOS `Yuna ko_KR`) vào `public/audio/` cho 21 nguyên âm, 19 phụ âm (tên + âm), 140 âm tiết cơ bản 14×10, 14 âm Batchim mẫu và từ vỡ lòng; giữ `Web Speech API` làm lớp fallback cho tổ hợp ghép bất kỳ.
3. Đóng gói sẵn 4 họ font tiếng Hàn (`korean-400.css` / `korean-700.css`) để hiển thị đồng nhất đánh máy vs viết tay khi offline.

## Phương án đã cân nhắc
- **Chỉ dùng Web Speech API**: siêu nhẹ nhưng phụ thuộc hoàn toàn gói giọng `ko-KR` trên từng thiết bị Windows/Android/iOS và hay lỗi khi tắt mạng.
- **Đóng gói app native riêng (Capacitor/Tauri)**: nặng công cấu hình và phân phối qua Store/cài file cho từng HĐH.

## Hệ quả
- Tổng dung lượng precache hiện ở mức **4734.92 KiB** (286 entries) — cài 1 lần dùng offline 100%, gửi cho người khác chỉ cần 1 đường link HTTPS.
- Khi thay đổi danh sách từ/chữ cần audio mới, phải chạy `node scripts/generate-audio.mjs` trên macOS ngoài sandbox và commit file `.m4a` + `src/data/audioManifest.ts` mới.

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Ghi lại ADR từ quyết định kiến trúc ban đầu của người dùng.
