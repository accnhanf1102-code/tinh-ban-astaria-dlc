# Ghi chú tương thích — Timii — Vua Hút Thù Hận (v0.3)

Tài liệu này lưu lại các điều chỉnh tương thích đã áp dụng khi đóng gói **Timii — Vua Hút Thù Hận** vào **Tinh Bàn Astaria** (tương thích Thiên Chương Định Mệnh V4.3.4 & Frontend 1.2.5). Khi cập nhật lên phiên bản mới từ Workshop, cần áp dụng lại đầy đủ các hạng mục dưới đây.

## 1. Hợp đồng dữ liệu MVU Zod 1.2.5
- Khởi tạo và đọc/ghi trên `stat_data.partners_list`.
- Toàn bộ khóa con được chuẩn hóa theo schema tiếng Anh 1.2.5: `.skills`, `.equipment`, `.inventory`, `.attributes`.
- Các khóa thuộc tính cũ đã được loại bỏ hoàn toàn.

## 2. CharInfo-Manager v2 & siêu dữ liệu Workshop
- Sử dụng `char-info-ejs-builder:start:v2` với trường `'Đài từ xuất hiện'`.
- Việt hóa trường hiển thị `cw_project_name_display` trong khối `poem-workshop-meta:v1` thành `"Khiên Đỡ Đòn, Timii, Vua Hút Thù Hận"` (không còn ký tự CJK).
- Tác giả gốc: `1982`; giữ nguyên phiên bản nội dung gốc `0.3` (trong siêu dữ liệu Workshop từ xa là `1.0.1`).

## 3. Hình ảnh minh họa
- Giữ nguyên toàn bộ **6** liên kết ảnh `iili.io` còn hoạt động:
  - `https://iili.io/ozZpfIa.jpg`
  - `https://iili.io/ozZpqhJ.jpg`
  - `https://iili.io/oztOlF2.png`
  - `https://iili.io/ozZp271.jpg`
  - `https://iili.io/ozZpHrB.jpg`
  - `https://iili.io/ozZpBLv.jpg`
- Ảnh bìa danh mục (`thumbnail` / `cover`) sử dụng ảnh bìa Workshop đã xác minh.

## 4. Định danh & phân vùng Lorebook
- `uid`: `390401` (1 mục bật mặc định).
- `managedNamePrefix`: `[DLC][Nhân Vật][Timii]`.
