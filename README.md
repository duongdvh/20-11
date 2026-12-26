# 20.11 · Gieo mầm

**Website:** [Mở thiệp 20.11](https://duongdvh.github.io/20-11/)

## Giới thiệu

Một tấm thiệp số tri ân thầy cô, được thiết kế như một trải nghiệm tương tác: giao diện đêm công nghệ, hộp quà 3D, lời nhắn cá nhân và âm thanh tùy chọn. Bố cục hoạt động trên điện thoại và máy tính.

## Cách sử dụng

Mở website rồi chạm vào hộp quà hoặc chọn **Mở lời nhắn**. Có thể dùng phím Enter hoặc Space khi hộp quà đang được chọn. Nhạc nền chỉ phát sau khi người xem bật.

## Chỉnh lời chúc

Sửa các giá trị trong `config.js`:

- `nameGirl`: tên người nhận.
- `eventName`: tên sự kiện hiển thị trên quà.
- `titleCard` và `contentCard`: tiêu đề và nội dung lời chúc.
- `giftImage`: đường dẫn hình ảnh.

Ảnh nằm trong `images/`; nhạc nền là `nhacnen.mp3`. Giao diện nằm trong `index.css`, hộp quà và tương tác trong `present.js`, hiệu ứng nền nhẹ trong `canvas.js`.

## Built with

HTML, CSS và JavaScript.
