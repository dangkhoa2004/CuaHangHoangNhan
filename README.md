# Gạch men Hoàng Nhân

Website tĩnh xây dựng bằng Vue 3, Vite, TypeScript, Vue Router, Tailwind CSS 4 và Font Awesome. Nội dung hiển thị được quản lý trong `src/data.ts`; dự án không cần backend, CMS hay database.

## Chạy local

Yêu cầu Node.js 20+ và npm.

```powershell
npm install
npm run dev
```

Mở URL do Vite hiển thị trong terminal (mặc định `http://localhost:4321`).

## Build

```powershell
npm run build
npm run preview
```

Bundle deploy nằm trong `dist/`.

## Cập nhật nội dung

Sửa dữ liệu trong `src/data.ts` (hero, bộ sưu tập, sản phẩm, dự án, bài viết, hỏi đáp và giá trị cốt lõi). Tệp ảnh/logo đặt trong `public/img`, dùng đường dẫn bắt đầu bằng `/img/`. Một số hình demo còn tham chiếu Unsplash; thay bằng ảnh đã được cấp quyền trước khi public.

Form tư vấn mở ứng dụng email mặc định với nội dung đã nhập sẵn. Trang tĩnh không lưu lead vào database.

## Route

- `/` — trang chủ.
- `/san-pham`, `/san-pham/:slug` — danh sách và chi tiết sản phẩm.
- `/bo-suu-tap`, `/bo-suu-tap/:slug` — bộ sưu tập.
- `/du-an`, `/du-an/:slug` — dự án.
- `/blog`, `/blog/:slug` — tin tức, cẩm nang.
- `/showroom`, `/catalog`, `/lien-he` — showroom, catalog, liên hệ.

## Nginx

Cấu hình mẫu ở `deploy/nginx.conf` nếu thư mục deploy còn được giữ. Đặt web root tới `dist/` và giữ SPA fallback để Vue Router mở được đường dẫn trực tiếp:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

## SEO

Metadata theo route nằm trong `src/router.ts`. Metadata mặc định, Open Graph, JSON-LD, favicon, manifest, robots và sitemap nằm trong `index.html` và `public/`. Đây là SPA nên metadata route được cập nhật sau khi JavaScript chạy; cần prerender hoặc SSR/SSG nếu muốn HTML SEO riêng cho từng route.

## GitHub Pages

The deployment workflow at `.github/workflows/pages.yml` builds and publishes the site whenever changes are pushed to `main`. It deploys to `https://dangkhoa2004.github.io/CuaHangHoangNhan/`. Vue Router direct links are supported by publishing a `404.html` fallback, and Vite uses the repository subpath as its production base.

To publish an update, commit and push to `main`. In the GitHub repository, Pages must use **GitHub Actions** as its deployment source. The workflow has the required Pages and OIDC permissions.
