# itsanthonypham.github.io

Trang cá nhân song ngữ Việt/Anh, dựng bằng [Eleventy](https://www.11ty.dev/).

## Sửa nội dung

- Giới thiệu, kỹ năng, dự án, link liên hệ: `src/_data/profile.json`. Chỗ cần điền nằm trong ngoặc vuông `[...]`.
- Tên hiển thị: `src/_data/site.json`
- Ảnh của bạn và ảnh dự án: đặt tệp vào `src/assets/`, rồi ghi đường dẫn (ví dụ `/assets/toi.jpg`) vào `photo` trong `site.json` hoặc `image` của từng dự án. Để trống thì trang dùng tranh vẽ sẵn.
- Tranh minh họa: `src/_includes/art.njk`
- Chữ trên menu và nút: `src/_data/ui.json`
- Màu và bố cục: `src/assets/style.css`

## Viết bài

Tạo `src/vi/blog/YYYY-MM-DD-ten-bai.md`:

    ---
    title: "Tiêu đề"
    description: "Một câu tóm tắt."
    ---

    Nội dung Markdown.

Muốn có ảnh bìa, thêm dòng `image: /assets/ten-anh.jpg` vào phần đầu. Không có thì trang dùng tranh vẽ sẵn.

Bản tiếng Anh đặt **cùng tên tệp** trong `src/en/blog/` để nút đổi ngôn ngữ nối đúng hai bài.

## Xem thử

    npm install
    npm run dev

Mở http://localhost:8137.

## Xuất bản

Vào Settings → Pages → Source, chọn **GitHub Actions** (một lần). Sau đó mỗi lần push lên `main`, trang tự cập nhật.
