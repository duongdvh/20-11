<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# NhaGiaoVN · Thiệp tri ân Ngày Nhà giáo Việt Nam 20/11
<p align="center"><strong>Thiệp tri ân 20/11 với hộp quà 3D và lời nhắn cá nhân.</strong></p>
<p align="center">[Mở ứng dụng / Bản phát hành](https://duongdvh.github.io/NhaGiaoVN/) · [GitHub](https://github.com/duongdvh/NhaGiaoVN)</p>
<p align="center"><img src="images/nhagiaoVN.jpg" width="880" alt="NhaGiaoVN"></p>
<p align="center"><sub>Hình ảnh đã có trong repository.</sub></p>

| Điểm nổi bật | Nội dung |
|---|---|
| 01 | Hộp quà 3D |
| 02 | Lời chúc chỉnh trong config.js |
| 03 | Nhạc nền tùy chọn |

---


**Website (sau khi cập nhật GitHub Pages):** [Mở thiệp 20.11](https://duongdvh.github.io/NhaGiaoVN/)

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


## Quy tắc đặt tên và commit

Những điểm bên dưới ghi nhận cấu trúc hiện có và đề xuất cách thống nhất cho thay đổi mới; không yêu cầu đổi tên tệp hoặc sửa commit cũ.

### Đặt tên

- Giữ các tên và đường dẫn hiện dùng như `config.js`, `present.js`, `index.css`, `images/` và `docs/`. Kiểm tra bản trong `docs/` khi thay đổi phần được xuất bản; không đổi tên hàng loạt tệp hoặc nhạc hiện có.
- Với tệp/thư mục mới, ưu tiên tên mô tả rõ, chữ thường và gạch ngang khi phù hợp với loại dự án; không áp dụng máy móc cho tên framework, file Python hoặc những tên đã có. Đường dẫn phân biệt chữ hoa/thường; khi đổi tên cần sửa mọi tham chiếu.
- Nhánh mới có thể đặt theo mục đích như `feat/mo-ta-ngan` hoặc `fix/mo-ta-ngan`; giữ nguyên nhánh mặc định hiện tại.

### Commit

Lịch sử gần đây chủ yếu dùng thông điệp mô tả trực tiếp bằng tiếng Anh. Với commit mới, dùng câu ngắn bắt đầu bằng động từ, ví dụ `Add image preview`, `Fix mobile layout`, `Update setup guide`. Một số commit cũ có thể khác; không viết lại lịch sử.

- Chỉ đưa một nhóm thay đổi liên quan vào mỗi commit; kiểm tra `git status`, `git diff`, phần đã chọn bằng `git diff --cached` và chạy kiểm tra phù hợp trước khi commit.
- Không commit mật khẩu, token, `.env` thật, dữ liệu riêng tư hoặc file sinh không cần thiết. Khi dùng mã/tài nguyên bên ngoài, kiểm tra giấy phép, giữ thông báo bản quyền và ghi nguồn theo yêu cầu.
- Nếu có đồng tác giả thật sự, chỉ thêm `Co-authored-by: Tên <email>` khi thông tin chính xác và được đồng ý; không sửa tác giả hay viết lại lịch sử đã chia sẻ.
- Trên GitHub dùng **Commit changes…**; trên máy có thể chọn tệp bằng `git add <đường-dẫn>`, xem `git diff --cached`, rồi dùng `git commit -m "Mô tả thay đổi"`. Đẩy lên nhánh đã chọn và tạo pull request khi cần xem lại.


## Naming and commit conventions

These notes describe the current structure and suggest a consistent approach for new changes; existing file names and history are not automatically renamed or rewritten.

### Naming

- Keep existing names such as `config.js`, `present.js`, `index.css`, `images/`, and `docs/`. Check the published `docs/` copy when updating shared site content.
- Prefer descriptive names for new files and folders; use lowercase kebab-case where appropriate, without overriding framework conventions or existing Python/module names. Paths are case-sensitive; update references if a rename is necessary.
- New branch names may describe their purpose, e.g. `feat/short-description` or `fix/short-description`; keep the existing default branch.

### Commits

Recent history mainly uses direct English descriptions. Use a concise imperative subject for new commits, e.g. `Add image preview`, `Fix mobile layout`, `Update setup guide`; do not rewrite existing history.

- Keep each commit focused; inspect `git status`, `git diff`, and `git diff --cached`, then run the checks relevant to the change.
- Never commit secrets, real `.env` files, private data, or unnecessary generated files. Check third-party licenses and retain required notices and attribution.
- Add a `Co-authored-by: Name <email>` trailer only for a real consenting co-author; do not rewrite shared history. On GitHub use **Commit changes…**, or stage specific files and use `git commit -m "Describe the change"`.

