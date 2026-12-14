---
title: "ADR-0002: Triển khai GitHub Pages trên tài khoản vuhiep216 và cấu hình credential.helper riêng cho repo"
type: adr
origin: user
sources:
  - vite.config.ts
  - index.html
  - .github/workflows/deploy.yml
  - src/utils/audioEngine.ts
anchors:
  - 'vite.config.ts :: start_url: base,'
  - 'index.html :: <link rel="icon" type="image/svg+xml" href="favicon.svg" />'
  - '.github/workflows/deploy.yml :: name: Deploy HangulFlow to GitHub Pages'
  - 'src/utils/audioEngine.ts :: const cleanBase = base.endsWith(''/'') ? base : `${base}/`;'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[overview/pitfalls]]", "[[systems/offline-audio-pwa]]"]
---

# ADR-0002: Triển khai GitHub Pages trên tài khoản `vuhiep216` và cấu hình `credential.helper` riêng cho repo

## Bối cảnh
Người dùng muốn gửi link HTTPS cho người khác mở/cài đặt trên mọi thiết bị thông qua tài khoản GitHub cá nhân **`vuhiep216`**, quản lý bằng ứng dụng **Fork.app**. Trên máy Mac dev, cấu hình Git hệ thống (`/opt/homebrew/etc/gitconfig`) giữ `osxkeychain` đang đăng nhập tài khoản công ty **`hiepvhnstage`**, gây lỗi `403` khi push lên `vuhiep216/hangul-flow`.

## Quyết định
1. Host sản phẩm miễn phí tại `https://vuhiep216.github.io/hangul-flow/` thông qua GitHub Actions (`.github/workflows/deploy.yml`), truyền `VITE_BASE_PATH="/${{ github.event.repository.name }}/"` lúc build để mọi asset PWA, icon và `.m4a` chạy đúng ở subpath `/hangul-flow/`.
2. Cấu hình `credential.helper` **cục bộ trong `.git/config` của repo `hangul-flow`** (xóa kế thừa `osxkeychain` và gọi `/opt/homebrew/bin/gh auth token -h github.com -u vuhiep216`), không sửa cấu hình toàn máy để giữ nguyên repo công ty `hiepvhnstage`.

## Phương án đã cân nhắc
- **Đổi tài khoản mặc định trong `osxkeychain`**: sẽ làm gãy quyền push các repo công ty thuộc `hiepvhnstage`.
- **Dùng SSH riêng**: cần cấu hình `Host` alias trong `~/.ssh/config` và đổi remote từ HTTPS sang SSH.

## Hệ quả
- Terminal, VSCode và **Fork.app** đều `git push` thẳng lên `vuhiep216/hangul-flow` bình thường mà không đụng Keychain công ty.
- Không hardcode đường dẫn bắt đầu bằng `/` cho asset tĩnh hoặc URL fetch; luôn đi qua Vite `base` hoặc `resolveAssetUrl()`.
- Nếu clone mới repo sang máy/thư mục khác, cần chạy lại 2 lệnh `git config --local credential.helper` (`.git/config` không được commit).

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Ghi lại ADR triển khai GitHub Pages và phân tách credential đa tài khoản.
