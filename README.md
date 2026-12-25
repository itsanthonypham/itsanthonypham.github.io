# itsanthonypham.github.io

Trang cá nhân song ngữ Việt/Anh, dựng bằng [Eleventy](https://www.11ty.dev/).

## Sửa nội dung

- Giới thiệu, dự án, link liên hệ: `src/_data/profile.json`. Chỗ cần điền nằm trong ngoặc vuông `[...]`.
- Kỹ năng: mục `skills` trong `profile.json`. `icon` nhận: html, css, js, react, vscode, git, github, bootstrap. Thêm logo mới ở `src/_includes/icons.njk`.
- Tên, chân dung, CV: `src/_data/site.json`. Đặt tệp vào `src/assets/` rồi ghi đường dẫn vào `photo` (ví dụ `/assets/toi.png`) và `cv` (ví dụ `/assets/cv.pdf`). Chân dung nên là ảnh dọc, nửa người, mặt ở phần trên của ảnh.
- Ảnh dự án: ghi đường dẫn vào `image` của từng dự án. Để trống thì trang dùng hình minh họa `mock-*.svg`.
- Chữ trên menu và nút: `src/_data/ui.json`
- Màu và bố cục: `src/assets/style.css` (đổi `--brand` là đổi màu cả trang)

## Viết bài

Tạo `src/vi/blog/YYYY-MM-DD-ten-bai.md`:

    ---
    title: "Tiêu đề"
    description: "Một câu tóm tắt."
    ---

    Nội dung Markdown.

Muốn có ảnh bìa, thêm dòng `image: /assets/ten-anh.jpg` vào phần đầu.

Bản tiếng Anh đặt **cùng tên tệp** trong `src/en/blog/` để nút đổi ngôn ngữ nối đúng hai bài.

## Xem thử

    npm install
    npm run dev

Mở http://localhost:8137.

## Xuất bản

Vào Settings → Pages → Source, chọn **GitHub Actions** (một lần). Sau đó mỗi lần push lên `main`, trang tự cập nhật.
