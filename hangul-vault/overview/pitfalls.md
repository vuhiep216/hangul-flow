---
title: Bẫy dễ quên, dễ lặp lại (checklist trước khi sửa, test và deploy)
type: overview
sources:
  - scripts/generate-audio.mjs
  - src/data/__tests__/curriculum.test.ts
  - vite.config.ts
  - index.html
  - package.json
  - src/utils/audioEngine.ts
  - src/styles/fonts.css
  - src/utils/strokeEvaluator.ts
  - src/components/write/WritingCanvas.tsx
  - src/utils/practiceQueue.ts
  - src/components/practice/PracticeView.tsx
  - src/__tests__/App.test.tsx
  - src/utils/storage.ts
anchors:
  - 'scripts/generate-audio.mjs :: if (stat.size > 1500) {'
  - 'src/data/__tests__/curriculum.test.ts :: expect(stat.size).toBeGreaterThan(1500);'
  - 'vite.config.ts :: const base = process.env.VITE_BASE_PATH || ''/'';'
  - 'vite.config.ts :: maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,'
  - 'package.json :: "build": "tsc --noEmit && vite build",'
  - 'src/utils/audioEngine.ts :: export function resolveAssetUrl(assetPath: string): string {'
  - 'src/styles/fonts.css :: @import ''@fontsource/noto-sans-kr/korean-400.css'';'
  - 'src/utils/strokeEvaluator.ts :: export function evaluateDrawingAcrossVariants('
  - 'src/components/write/WritingCanvas.tsx :: className="relative z-10 w-full h-full touch-none cursor-crosshair"'
  - 'src/utils/practiceQueue.ts :: export function pickNextPracticeLetter('
  - 'src/__tests__/App.test.tsx :: vi.mock(''virtual:pwa-register'', () => ({'
  - 'src/utils/storage.ts :: const STORAGE_KEY = ''hangulflow_v1'';'
verified_commit: 54a8679
verified_at: 2026-12-14
confidence: high
status: verified
related: ["[[overview/baseline]]", "[[overview/architecture]]", "[[systems/offline-audio-pwa]]", "[[systems/stroke-evaluation]]", "[[systems/practice-srs-queue]]", "[[adr/adr-0001-pwa-offline-bundled-audio]]", "[[adr/adr-0002-github-pages-subpath-and-repo-git-auth]]"]
---

# Bẫy dễ quên, dễ lặp lại

> Checklist các lỗi thật đã từng gặp khi xây dựng, kiểm thử, đóng gói offline và đẩy code **HangulFlow** lên GitHub Pages.
> **Đọc trang này trước mỗi phiên sửa code, chạy `generate:audio`, build hoặc push.**

## A. Âm thanh, Font chữ & Đóng gói PWA / GitHub Pages
- [ ] **`say -v Yuna` chạy trong môi trường sandbox tạo ra file `.m4a` rỗng (572 bytes, trùng MD5).** Khi chạy `scripts/generate-audio.mjs` trong sandbox bị chặn giao tiếp với speech daemon của macOS, cả 268 file đều thành header rỗng `572B` mà vẫn thoát code `0`. Phải chạy script sinh audio ngoài sandbox (`BypassSandbox`) khi tái tạo âm thanh, và luôn giữ kiểm tra `stat.size > 1500` + đối chiếu payload khác nhau trong `src/data/__tests__/curriculum.test.ts` → [[systems/offline-audio-pwa]].
- [ ] **Không dùng chữ Hangul trong tên file `.m4a` hoặc đường dẫn tĩnh.** macOS dùng Unicode NFD còn Linux/CDN/GitHub Pages dùng NFC; đặt tên Hangul sẽ làm vỡ URL `404` trên iOS/Windows. Mọi file trong `public/audio/` dùng khóa ASCII (`v_a.m4a`, `c_hieut_sound.m4a`, `syl_0_0.m4a`) và tra cứu qua `src/data/audioManifest.ts`.
- [ ] **GitHub Pages chạy ở subpath `/hangul-flow/`, không phải `/` gốc.** Nếu dùng đường dẫn tuyệt đối `/audio/...`, `/favicon.svg` hay `/icons/...` thì lên GitHub Pages sẽ `404` toàn bộ âm thanh và icon PWA. Giữ nguyên `VITE_BASE_PATH` trong `vite.config.ts` (workflow `.github/workflows/deploy.yml` tự truyền `/${{ github.event.repository.name }}/`), giữ href tương đối (`favicon.svg`, `icons/apple-touch-icon-180.png`) trong `index.html`, và mọi URL asset động phải đi qua `resolveAssetUrl()` (`import.meta.env.BASE_URL`) trong `src/utils/audioEngine.ts` → [[adr/adr-0002-github-pages-subpath-and-repo-git-auth]].
- [ ] **Import font `@fontsource` phải trỏ tới `korean-400.css` / `korean-700.css`, KHÔNG import `400.css`.** `400.css` kéo hàng trăm file `.woff2` unicode-range (> 25 MB, `@fontsource/noto-sans-kr` riêng thư mục `files/` tới 52M). Dùng `korean-400.css` chỉ đóng gói 1 file/font (tổng 4 bộ font ~2.4 MB) để Service Worker precache nhanh gọn trên iPhone; đồng thời giữ `maximumFileSizeToCacheInBytes: 5 * 1024 * 1024` trong `vite.config.ts`.
- [ ] **`package.json` dùng `"build": "tsc --noEmit && vite build"`, không dùng `tsc -b`.** `tsconfig.json` không bật chế độ project references `composite`, nên `tsc -b` không phù hợp.
- [ ] **iPhone Safari bắt buộc chạy qua HTTPS mới kích hoạt Service Worker 100% Offline.** Chạy `vite preview --host` qua HTTP LAN chỉ dùng thử khi có Wi-Fi. Khi đã push bản mới lên `https://vuhiep216.github.io/hangul-flow/`, máy đang mở bản cũ từ cache cần **tải lại trang 1–2 lần khi có mạng** để Workbox `autoUpdate` kích hoạt bản mới.

## B. Git, Fork.app & Đa tài khoản GitHub (`hiepvhnstage` vs `vuhiep216`)
- [ ] **Xung đột tài khoản Git trong macOS Keychain (`403 Permission denied to hiepvhnstage`).** `/opt/homebrew/etc/gitconfig` đặt `credential.helper=osxkeychain` giữ token công ty `hiepvhnstage`, khiến `git push` từ Terminal/VSCode/Fork vào `vuhiep216/hangul-flow` bị từ chối `403`. Repo này đã cấu hình `.git/config` cục bộ: xóa kế thừa `credential.helper=` và gọi `/opt/homebrew/bin/gh auth token -h github.com -u vuhiep216` (phải ghi đường dẫn tuyệt đối `/opt/homebrew/bin/gh` để ứng dụng GUI như Fork.app tìm thấy). Nếu clone lại repo ở thư mục mới thì phải cài lại 2 dòng config cục bộ đó → [[adr/adr-0002-github-pages-subpath-and-repo-git-auth]].
- [ ] **Mở repo trong Fork.app không dùng `open -a Fork <dir>`.** `open -a Fork` chỉ làm nổi cửa sổ đang mở sẵn repo cũ của bạn; phải dùng `/Applications/Fork.app/Contents/Resources/fork_cli -C <đường-dẫn> open`. Ngoài ra `.gemini` là thư mục ẩn trong Finder (bấm `Cmd + Shift + .` nếu chọn tay).
- [ ] **Quyền `gh repo delete` đòi scope `delete_repo`.** Token `gh` mặc định chỉ có `gist`, `read:org`, `repo`, `workflow`, gọi xoá repo sẽ báo `HTTP 403`. Cần chạy `gh auth refresh -h github.com -s delete_repo` trước khi xoá.

## C. Logic ứng dụng (Luyện tập, Chấm nét, Lưu tiến độ)
- [ ] **Không chọn câu hỏi luyện tập từ `prioritized.slice(0, 6)` hoặc `Math.random()` trần.** `getPrioritizedLetters` xếp tất cả chữ chưa học cùng điểm `500` theo thứ tự chữ cái, khiến người học bị kẹt ở đúng 6 chữ đầu (`ㅏ, ㅑ, ㅓ, ㅕ, ㅗ, ㅛ`/`ㅜ`) và bị lặp liên tiếp khi trả lời sai `blind_write`. Mọi câu hỏi trong `PracticeView.tsx` phải đi qua `pickNextPracticeLetter` và `pickNonRepeatingFromPool` của `src/utils/practiceQueue.ts` → [[systems/practice-srs-queue]].
- [ ] **`blind_write` phải truyền cả các biến thể viết tay (`alternateStrokeSets`).** Trước đây chỉ chấm theo `variants[0]` (đánh máy), nên người học viết đúng kiểu viết tay (`ㅈ` 2 nét, `ㅎ` nét dọc trên) vẫn bị đánh trượt và bị SRS đẩy lặp lại liên tục. `WritingCanvas` nhận `alternateStrokeSets` và gọi `evaluateDrawingAcrossVariants` → [[systems/stroke-evaluation]].
- [ ] **`strokeEvaluator.ts` phải parse SVG bằng TypeScript thuần.** Cấm gọi `SVGPathElement.getPointAtLength()` vì `jsdom` trong Vitest không implement API này.
- [ ] **Canvas tập viết trên điện thoại bắt buộc giữ `touch-none` (`touch-action: none`), `select-none` và `PointerEvents` (`setPointerCapture`).** Thiếu `touch-none` thì vuốt dọc trên iPhone Safari sẽ kéo cuộn cả trang thay vì vẽ nét.
- [ ] **Khoá lưu tiến độ `hangulflow_v1` trong `localStorage` là dữ liệu người học (Mức 4).** Khi đổi cấu trúc `UserProgressData` hoặc `SrsCardState`, phải giữ tương thích ngược trong `loadProgress()` và `importProgressJson()` tại `src/utils/storage.ts`.

## D. Tài nguyên sinh tự động (không sửa tay)
- `src/data/audioManifest.ts` và `public/audio/**/*.m4a` ← sinh bởi `scripts/generate-audio.mjs`.
- `public/icons/*.png` ← sinh bởi `scripts/generate-icons.mjs`.

## E. Môi trường Dev & Kiểm thử (macOS Node v25 + Vitest + jsdom)
- [ ] **Node v25 trong sandbox gặp lỗi `SecItemCopyMatching failed -50` (exit 139)** khi chạy `npx`, `vitest`, `vite` hoặc `say`. Trong sandbox chỉ chạy được `./node_modules/.bin/tsc --noEmit` và script Node thuần; chạy `vitest run`, `vite build`, `generate-audio.mjs`, `git push` cần quyền ngoài sandbox (`BypassSandbox`) và ưu tiên gọi thẳng `./node_modules/.bin/...` thay vì `npx`.
- [ ] **Node v25 chèn `globalThis.localStorage` dạng stub thiếu `.clear()` vào `jsdom`.** Mọi test UI trong `jsdom` (như `src/__tests__/App.test.tsx`) phải mock `window.localStorage` đầy đủ (`getItem`/`setItem`/`removeItem`/`clear`) và mock `virtual:pwa-register`.
- [ ] **Chrome DevTools MCP cần Chrome bật remote debugging (`DevToolsActivePort`).** Nếu Chrome trên máy không mở cờ remote debugging thì công cụ browser QA sẽ không kết nối được — phải báo trung thực kết quả kiểm tra thay vì đoán.

## Lịch sử thay đổi
- 2026-12-14 · 54a8679 · [tự chủ] Khởi tạo trang pitfalls tổng hợp toàn bộ bẫy audio, PWA/GH Pages, Git/Fork, anti-repeat practice, stroke evaluator và Node v25 từ quá trình xây dựng & sửa lỗi.
