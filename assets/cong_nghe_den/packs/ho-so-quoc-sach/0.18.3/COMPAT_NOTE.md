# Lưu ý tương thích tiếng Việt — Hồ Sơ Quốc Sách `ho-so-quoc-sach@0.18.3`

## 1. Cấu trúc gói (Script + Regex, không có Lorebook tĩnh)

- Phiên bản giữ nguyên tuyệt đối theo bản gốc: **`0.18.3`**.
- Gói gồm đúng **6 tệp**:
  1. `manifest.json` — Khai báo gói không có mục `lorebook`, gồm 3 Regex (`scope: "character"`) và 1 Script (`scope: "character"`, `forceEnabled: true`).
  2. `script.json` — UUID `3f6c2a9e-5d41-4b8a-9e07-1c2d8b4f6a13`, ghép từ 5 phần (`part0_zod.js`, `part1_schemas_prompts.js`, `part2_yaml.js`, `part3_engine_mvu.js`, `part4_ui_canvas.js`).
  3. `regex-1-news-card.json` — UUID `5b0e3f5a-8f2d-4c21-9d0a-6f1c2e7a4b01`, hiển thị thẻ `<TinNhanhQuocSach/>` (`maxDepth: 4`, `markdownOnly: true`).
  4. `regex-2-hide-old.json` — UUID `5b0e3f5a-8f2d-4c21-9d0a-6f1c2e7a4b03`, ẩn thẻ ở tầng cũ (`minDepth: 5`, `markdownOnly: true`).
  5. `regex-3-strip-prompt.json` — UUID `5b0e3f5a-8f2d-4c21-9d0a-6f1c2e7a4b02`, gỡ thẻ khỏi ngữ cảnh gửi đi (`promptOnly: true`).
  6. `COMPAT_NOTE.md` — Tài liệu tương thích này.
- Tinh Bàn Astaria `1.1.0` (`src/loader-client.mjs` và `src/installer.mjs`) hỗ trợ gốc các gói không có Lorebook (khi có ít nhất 1 Script hoặc Regex).

## 2. Hợp đồng dữ liệu MVU Zod 1.2.5 & V4.3.4

- **Đường dẫn đọc/ghi:** `world.time`, `world.location`, `news`, và nhánh anh em `national_focus` (bao gồm `national_focus.news_bar`).
- **Loại bỏ khóa cũ tiếng Trung:** không còn tham chiếu khóa thời gian/địa điểm/quốc sách/tin nhanh cũ bằng CJK trong mã lệnh hay thẻ Regex.
- **Thẻ đồng bộ:** `<TinNhanhQuocSach/>` dùng thống nhất trên `script.json` và cả 3 tệp Regex.
- **Phân tích thời gian (`storyDay`):** chấp nhận định dạng ngày tiếng Việt V4.3.4 (ví dụ `Kỷ nguyên Phục Hưng, Năm ..., Tháng ..., Ngày ..., Thứ ...`, kèm giờ `HH:mm` tùy chọn) và định dạng chuẩn `YYYY-MM-DD`.
- **Thư viện động & thẻ chỉ dẫn:** `bookPrefix = "HoSoQuocSach-"`, `GUIDANCE_TAG = "ChiDanQuocSach"`.

## 3. Tương thích giao diện và độ dài tiếng Việt

- **Ngôn ngữ & phông chữ:** `host.lang = "vi"`, dùng `Be Vietnam Pro` (sans) và `Lora` (serif), không dùng phông CJK và giữ bố cục văn bản ngang chuẩn.
- **Nới rộng giới hạn độ dài:** đã cập nhật `.max()` trong schema và đối tượng `limits` (`description: 360`, `choice: 180`, `detailed: 4`, `resolvedEvents: 2`, `progress: 3`) để không cắt hoặc lỗi khi mô hình sinh tiếng Việt.
- **Khuyến nghị vận hành:** cần thiết lập đường dẫn thời gian truyện và kết nối API bên ngoài trong bảng cài đặt trước khi chạy diễn tiến tự động.

## 4. Danh sách kiểm tra khi cập nhật từ Raw mới

1. Giữ nguyên số phiên bản theo Raw, bảo toàn `0` ký tự CJK / dấu câu toàn giác / mã thoát `\uXXXX` CJK.
2. Bảo toàn ánh xạ MVU Zod 1.2.5 (`world.time`, `world.location`, `news`, `national_focus`, `news_bar`), `storyDay()` tiếng Việt, `limits`, `bookPrefix`, `GUIDANCE_TAG`, `host.lang = "vi"`, và thẻ `<TinNhanhQuocSach/>`.
3. Đồng bộ đủ 6 tệp giống hệt nhau (SHA-256) tới cả 3 đích và tạo lại `SHA256SUMS.txt` cùng `Server_Local/manifest.json`.
4. Chạy lại cả `verify-dot-40.cjs` (`7/7` cổng) và `verify-ctm.cjs` (`7/7` cổng).
