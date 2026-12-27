# Ghi chú tương thích — Yoizuki Chie · Lycoris (v1.0.0)

Tài liệu này lưu lại các điều chỉnh tương thích đã áp dụng khi đóng gói **Yoizuki Chie · Lycoris** vào **Tinh Bàn Astaria** (tương thích Thiên Chương Định Mệnh V4.3.4 & Frontend 1.2.5). Khi cập nhật lên phiên bản mới từ Workshop, cần áp dụng lại đầy đủ các hạng mục dưới đây.

## 1. Hợp đồng dữ liệu MVU Zod 1.2.5
- Toàn bộ 4 mục EJS chuyển sang đọc/ghi `stat_data.partners_list`, `life_tier`, `skills`, `equipment`, và `status_effects`.
- Đã loại bỏ hoàn toàn các khóa cấu trúc dữ liệu cũ và chuỗi fallback ngoại ngữ.
- Cơ chế cờ ẩn kỹ năng sử dụng trường `_hidden: true` (xóa trường khi cần hiển thị lại).

## 2. Đồng bộ song hình thái & nâng cấp Đệ Lục Giai
- Mục `390202`: khởi tạo cấu hình ban đầu khi bộ kỹ năng chưa đủ 13 mục.
- Mục `390203`: theo dõi trạng thái `Ngụy Trang Xích Quỷ` và `Quan Tài Huyết` để tự động đồng bộ hình thái `oni` <-> `flower`, đồng thời ẩn/hiện kỹ năng bằng `_hidden`.
- Mục `390204`: phân tích `life_tier` theo cả chữ số lẫn từ tiếng Việt (`nhất`..`thất`, `một`..`bảy`) để nâng cấp bộ kỹ năng và trang bị lên bậc Thần Thoại khi đạt Đệ Lục Giai.

## 3. Nhận diện thẻ tiêu đề chiến đấu V4.3.4
- Biểu thức kiểm tra trạng thái giao tranh sử dụng trọn bộ thẻ tiếng Việt chuẩn:
  - `{Suy diễn tài nguyên tiền chiến}`
  - `{Tổng quan chiến huống}` / `{Tổng quan chiến sự}`
  - `{Thứ tự hành động}`
  - `{Hành động chiến thuật}` / `{Hành động tấn công}`
  - `{Kết toán chiến đấu}`

## 4. Hình ảnh & CharInfo-Manager v2
- Sử dụng `char-info-ejs-builder:start:v2` với trường `'Đài từ xuất hiện'`.
- Giữ nguyên 2 ảnh `i.ibb.co` hoạt động bình thường (`PGkjc3CS/SDXL-08569.png`, `GS7dg2x/SDXL-08563.png`).
- Ảnh bìa danh mục (`thumbnail` / `cover`) sử dụng ảnh bìa Workshop đã xác minh.

## 5. Định danh & phân vùng Lorebook
- `uid`: `390201`, `390202`, `390203`, `390204` (4/4 mục bật mặc định; 3 mục EJS chạy nền `constant: true`).
- `managedNamePrefix`: `[DLC][Nhân Vật][Yoizuki Chie]`.
- Lưu ý: gói có dung lượng ngữ cảnh cao (**high-token**), dù phần lớn kỹ năng không thuộc hình thái hiện tại đã được ẩn bằng `_hidden`.
