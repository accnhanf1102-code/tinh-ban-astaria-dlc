# Ghi chú tương thích — Orika · Morfelit (v1.00)

Tài liệu này lưu lại các điều chỉnh tương thích đã áp dụng khi đóng gói **Orika · Morfelit** vào **Tinh Bàn Astaria** (tương thích Thiên Chương Định Mệnh V4.3.4 & Frontend 1.2.5). Khi cập nhật lên phiên bản mới từ Workshop, cần áp dụng lại đầy đủ các hạng mục dưới đây.

## 1. Hợp đồng dữ liệu MVU Zod 1.2.5
- Toàn bộ 5 mục chuyển sang đọc/ghi `stat_data.partners_list`, `life_tier`, `skills`, `equipment`.
- Đã loại bỏ các khóa cấu trúc dữ liệu cũ và chuỗi fallback ngoại ngữ.
- Cờ ẩn hiện kỹ năng tự động chuyển hoàn toàn sang `_hidden: true`.

## 2. Cơ chế tự ẩn kỹ năng, nâng cấp Đệ Lục Giai & Bài Aro
- Mục `390302`: nạp bộ kỹ năng khởi đầu khi số lượng chưa đủ 11 mục, đồng thời tự động ẩn kỹ năng chủ động (trừ `Bị động` / `Tình huống`) bằng `_hidden: true` khi ngoài chiến đấu.
- Mục `390303`: phân tích `life_tier` theo chữ số và từ tiếng Việt (`nhất`..`thất`, `một`..`bảy`) để nâng cấp bộ kỹ năng và pháp khí bậc Thần Thoại (`Thiên Tượng Dung Lô`, `Tinh Thiên Khai Môn`).
- Mục `390304`: rút Bài Aro động theo lượt khi phát hiện giao tranh đang diễn ra qua bộ thẻ chiến đấu V4.3.4.
- Mục `390305`: sinh khối `<tarot_divination>` kèm mặt bài ngẫu nhiên và đồ giám 18 lá chủ Bài Aro chỉ khi **ngoài** chiến đấu.

## 3. Nhận diện thẻ tiêu đề chiến đấu V4.3.4
- Biểu thức nhận diện dùng bộ thẻ tiếng Việt chuẩn:
  - `{Suy diễn tài nguyên tiền chiến}`
  - `{Tổng quan chiến huống}` / `{Tổng quan chiến sự}`
  - `{Thứ tự hành động}`
  - `{Hành động chiến thuật}` / `{Hành động tấn công}`
  - `{Kết toán chiến đấu}`

## 4. Thay thế liên kết ảnh bị hỏng
- Đã gỡ bỏ **4** liên kết `i.ibb.co` không còn phản hồi:
  - `xqKd8k4Y` (`SDXL-08150.png`)
  - `b5PnGLVv` (`SDXL-08136.png`)
  - `20Kx0G6S` (`SDXL-08154.png`)
  - `jqvgcLc` (`SDXL-08158.png`)
- Thay bằng ảnh bìa Workshop đã xác minh:
  - `https://poemofdestinycreativeworkshop.1528779666.workers.dev/api/files/projects/0aea5d49-dbce-4d8f-916a-7ba0d3bc0713/cover.png?v=2026-12-11T10%3A03%3A15.143Z`
- CharInfo-Manager v2 sử dụng trường `'Đài từ xuất hiện'`.

## 5. Định danh & phân vùng Lorebook
- `uid`: `390301`..`390305` (5/5 mục bật mặc định; 3 mục EJS chạy nền `constant: true`).
- `managedNamePrefix`: `[DLC][Nhân Vật][Orika]`.
- Phiên bản giữ nguyên định dạng gốc Workshop `1.00`.
- Lưu ý: gói có dung lượng ngữ cảnh cao (**high-token**), dù kỹ năng chủ động đã tự ẩn ngoài giao tranh.
