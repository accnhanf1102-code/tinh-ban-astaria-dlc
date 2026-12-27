# Ghi chú tương thích — Kirino — Ma Pháp Thiếu Nữ Băng Giá (v1.0.0)

Tài liệu này lưu lại các điều chỉnh tương thích đã áp dụng khi đóng gói **Kirino — Ma Pháp Thiếu Nữ Băng Giá** vào **Tinh Bàn Astaria** (tương thích Thiên Chương Định Mệnh V4.3.4 & Frontend 1.2.5). Khi cập nhật lên phiên bản mới từ Workshop, cần áp dụng lại đầy đủ các hạng mục dưới đây.

## 1. Hợp đồng dữ liệu MVU Zod 1.2.5
- Chuyển toàn bộ khóa biến quan hệ nhân vật và thông tin đồng hành sang cấu trúc `stat_data.partners_list`.
- Không sử dụng bất kỳ khóa dữ liệu cũ hoặc chuỗi fallback ngoại ngữ nào.
- Địa danh gặp gỡ được chuẩn hóa theo hệ thống V4.3.4 (Valentia, Aethergard).

## 2. CharInfo-Manager v2
- Sử dụng cấu trúc `char-info-ejs-builder:start:v2` với trường `'Đài từ xuất hiện'` chuẩn tiếng Việt.
- Tác giả gốc: `MengxinOvO` (phiên bản giữ nguyên `1.0.0`).

## 3. Xử lý liên kết ảnh bị hỏng
- Đã loại bỏ **2** liên kết `i.ibb.co` không còn phản hồi:
  - `fVnttsFW` (`nai-2026-12-11-T184925-266.png`)
  - `qYGgpMp2` (`nai-2026-12-11-T203619-766.png`)
- Giữ lại **3** ảnh `i.ibb.co` còn hoạt động trong bộ sưu tập (`Dạng Biến Thân`, `Công Chúa Băng`, `Iyaa——`):
  - `https://i.ibb.co/8nfSFpdL/nai-2026-12-11-T184517-509.png`
  - `https://i.ibb.co/mFyccZy1/nai-2026-12-11-T185913-273.png`
  - `https://i.ibb.co/spBpD0QN/nai-2026-12-11-T202307-171.png`
- Ảnh bìa danh mục (`thumbnail` / `cover`) sử dụng ảnh bìa Workshop đã xác minh.

## 4. Định danh & phân vùng Lorebook
- `uid`: `390101` (1 mục bật mặc định).
- `managedNamePrefix`: `[DLC][Nhân Vật][Kirino]`.
