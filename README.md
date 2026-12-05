# Mạch Nghề — Landing page

Landing page dự án **Mạch Nghề – Làng nghề Việt Nam**, viết bằng **Next.js (App Router) + Tailwind CSS**, font **Inter**, icon **lucide-react**.

## Chạy dự án

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build production
npm run start   # chạy bản build
```

Yêu cầu Node.js 18.18 trở lên.

## Cấu trúc

```
├── app/
│   ├── layout.js        # Font Inter (next/font), metadata/SEO
│   ├── page.js          # Toàn bộ 7 mục của trang
│   ├── globals.css      # Tailwind + class component (.btn-primary, .card, .form-control...)
│   └── icon.svg         # Favicon
├── components/          # Header (scrollspy), ArticleModal, VideoPlayer, Form, Footer, Avatar
├── lib/data.js          # Nội dung: menu, bài viết, đội ngũ, workshop, feedback...
├── public/images/       # Ảnh (Unsplash) — thay bằng ảnh thật của dự án
└── tailwind.config.js   # Design tokens (màu, cỡ chữ mobile/desktop...)
```

## Ghi chú

- Đổi nội dung: sửa `lib/data.js`. Đổi ảnh: thay file trong `public/images` (giữ nguyên tên) hoặc sửa đường dẫn trong `lib/data.js`.
- Video giới thiệu: đặt URL YouTube embed hoặc file `.mp4` vào `VIDEO_SRC` trong `components/VideoPlayer.jsx`.
- Form gửi dữ liệu: truyền prop `endpoint="https://..."` cho `<Form>` trong `app/page.js`. Chưa có endpoint thì form chỉ giả lập gửi thành công.
