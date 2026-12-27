# Website tuyển dụng Điểm Khởi - SK (bản tĩnh, free)

Giao diện + nội dung + video chạy trên GitHub Pages. Hồ sơ ứng viên gửi về Google Sheet qua Google Apps Script.

## 1. Nối form với Google Sheet (5 phút)
1. Tạo một Google Sheet mới (đặt tên "Hồ sơ ứng viên Điểm Khởi").
2. Menu **Tiện ích mở rộng > Apps Script**, xóa code mẫu, dán toàn bộ nội dung file `apps-script/Code.gs`, bấm Lưu.
3. **Triển khai > Tùy chọn triển khai mới** > loại **Ứng dụng web**: Thực thi bằng "Tôi", Ai có quyền truy cập "Bất kỳ ai". Bấm Triển khai và cấp quyền (Sheet + Drive).
4. Copy **URL ứng dụng web** (dạng https://script.google.com/macros/s/.../exec), dán vào `runtime-config.js` ở dòng `DK_APPS_SCRIPT_URL`.
5. Mỗi khi sửa Code.gs phải Triển khai > Quản lý triển khai > Sửa > Phiên bản mới.

## 2. Đưa lên GitHub Pages
Đẩy cả thư mục này lên một repo GitHub, vào Settings > Pages > Deploy from branch (main, thư mục root). Có thể gắn tên miền riêng trong cùng mục.

## 3. Chỉnh sửa
- Chữ, FAQ, câu hỏi sàng lọc: `data/content.json` (sửa `revision` tăng 1 mỗi lần đổi).
- Video: bỏ file mp4 (dưới 30 MB) vào `media/videos/`, thêm ảnh bìa jpg cùng tên, khai báo trong `data/videos.json`.
- Màu, bố cục: `style.css`.
- Hồ sơ ứng viên xem, lọc, đổi cột "Trạng thái" ngay trong Google Sheet; ảnh nằm trong thư mục Drive "Điểm Khởi - Ảnh ứng viên".

## 4. Chống spam
- Có sẵn, không cần cấu hình: ô ẩn chống bot, mỗi số điện thoại chỉ gửi 1 lần/10 phút, tối đa 40 hồ sơ/giờ (đổi `MAX_PER_HOUR` trong Code.gs).
- Nên bật thêm Cloudflare Turnstile (free): vào dash.cloudflare.com > Turnstile > Add widget, Widget Mode chọn **Invisible**, Hostname thêm `ntvinh982.github.io` (và tên miền riêng nếu có). Dán **Site key** vào `DK_TURNSTILE_SITEKEY` trong `runtime-config.js`. Dán **Secret key** vào Apps Script: Project Settings > Script properties > thêm `TURNSTILE_SECRET`. Sau đó Triển khai phiên bản mới.

## Nhận email khi có hồ sơ mới
Vào Apps Script > Project Settings (bánh răng) > Script properties > thêm `NOTIFY_EMAIL` = email nhận thông báo (nhiều email cách nhau bằng dấu phẩy). Dán Code.gs bản mới rồi Triển khai > Quản lý triển khai > Sửa > Phiên bản mới; lần đầu Google sẽ hỏi cấp quyền gửi email, bấm Cho phép. Email không nằm trong mã nguồn công khai.
