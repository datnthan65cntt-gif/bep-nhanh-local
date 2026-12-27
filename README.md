# Bếp Nhanh Local

Website đặt món giao hàng nội khu phục vụ đồ án học tập. Chỉ sử dụng HTML, CSS và JavaScript thuần; không cần Node.js hay bước build.

## Mở website

- Nhấp đúp `index.html` để chạy trực tiếp bằng `file://`.
- Hoặc tại thư mục dự án chạy `python -m http.server 8000`, sau đó mở `http://localhost:8000`.

## Cấu trúc

- `index.html`: khung trang và thứ tự nạp script.
- `css/styles.css`: giao diện mobile-first.
- `js/config.js`: thương hiệu, khu vực giao hàng, ngân hàng demo và mã giảm giá.
- `js/data.js`: danh mục, thực đơn, topping và câu hỏi hỗ trợ.
- `js/illustrations.js`: minh họa món ăn SVG nội tuyến.
- `js/storage.js`, `js/utils.js`: localStorage an toàn và tiện ích.
- `js/qr.js`: khung QR minh họa; chưa tạo mã QR quét được.
- `js/policy-content.js`, `js/app.js`: chính sách và luồng ứng dụng.

## Dữ liệu demo

Mã giảm giá: `FREESHIP` (đơn từ 120.000đ), `GIAM20K` (đơn từ 100.000đ), `COMBO15` (đơn từ 150.000đ, giảm 15%, tối đa 35.000đ). Tài khoản ngân hàng và hotline đều là thông tin mẫu, không dùng để chuyển tiền thật. Dữ liệu đơn hàng được lưu trong localStorage của trình duyệt hiện tại.

| Bản mô phỏng cục bộ | Triển khai thực tế cần bổ sung |
| --- | --- |
| Tạo và lưu đơn trên trình duyệt | Backend, cơ sở dữ liệu và phân quyền |
| QR là khung minh họa, xác nhận bằng nút demo | Tích hợp VietQR/ngân hàng, webhook và đối soát giao dịch |
| Hotline/kênh liên hệ mẫu | Kênh hỗ trợ đã xác minh và vận hành thật |
| Không gửi OTP hoặc dữ liệu lên máy chủ | HTTPS, SMS/OTP, chính sách lưu trữ và bảo vệ dữ liệu |

Không nhập thông tin ngân hàng thật. Nút xác nhận thanh toán chỉ đổi trạng thái trong bản demo.
