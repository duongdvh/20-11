<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# NhaGiaoVN · 20/11

Thiệp tương tác tri ân Ngày Nhà giáo Việt Nam với hộp quà 3D.


## Demo

<p align="center"><img src="images/nhagiaoVN.jpg" width="880" alt="NhaGiaoVN · 20/11"></p>

Hình ảnh có sẵn của dự án.

[Mở demo / xem bản phát hành](https://duongdvh.github.io/NhaGiaoVN/)

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Thiệp số dành cho học sinh, sinh viên và những người muốn gửi lời cảm ơn đến thầy cô.

## Tính năng chính

- Hộp quà 3D, phông nền Canvas.
- Lời chúc và ảnh tùy chỉnh.
- Nhạc nền bật theo thao tác người xem; sử dụng bàn phím hoặc cảm ứng.

## Công nghệ sử dụng

HTML, CSS, JavaScript, Canvas.

## Yêu cầu hệ thống và cài đặt

Cần trình duyệt hiện đại. Không cần npm hoặc build. Để thử qua HTTP cục bộ, cài Git và Python 3 rồi chạy:

```bash
git clone https://github.com/duongdvh/NhaGiaoVN.git
cd NhaGiaoVN
python -m http.server 8080
```

Mở http://localhost:8080/. Windows có thể dùng `py -m http.server 8080`.

## Cách dùng

Nhấn hộp quà hoặc **Mở lời nhắn**. Dùng Enter/Space khi hộp được focus; bật nhạc nếu muốn.

## Cấu hình và biến môi trường

Chỉnh `nameGirl`, `eventName`, `titleCard`, `contentCard`, `giftImage` trong `config.js`. Bản `docs/` có `docs/config.js` riêng; chỉnh đúng bản được xuất bản. Chỉ dùng ảnh/âm thanh có quyền.

## Cấu trúc thư mục

- `index.html`
- `config.js`
- `present.js`
- `canvas.js`
- `index.css`
- `images/`
- `docs/`

## Kiểm thử

Mở giao diện trên desktop và điện thoại, thực hiện luồng chính, kiểm tra console và đường dẫn tệp.

## Lộ trình

[CẦN BỔ SUNG] — lộ trình chính thức chưa xác nhận.

## Đóng góp

Hướng dẫn `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**Lời nhắn có riêng tư không?** Không; nội dung tĩnh công khai. Nhạc không tự phát nếu chưa có tương tác.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/NhaGiaoVN/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/NhaGiaoVN/blob/c5f3b7786079ddaa4d52ae6af6e3a2106228d838/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
