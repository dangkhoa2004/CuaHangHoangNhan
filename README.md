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

`npm run build` tạo HTML tĩnh cho các trang danh mục và trang chi tiết từ `src/seo.ts`, cùng `dist/sitemap.xml` và `dist/robots.txt`. Mỗi trang có title, description, canonical và Open Graph riêng ngay trong HTML; trang sản phẩm và bài viết có thêm JSON-LD. Vue tiếp tục xử lý điều hướng phía trình duyệt sau khi tải trang. Cập nhật danh sách SEO trong `src/seo.ts` khi thêm loại trang mới.

Chạy `npm run lint`, `npm test` và `npm run test:e2e` để kiểm tra mã, phép tính và các luồng cơ bản trên Chromium. Kiểm thử trình duyệt cần chạy sau khi build với `GITHUB_PAGES=true` (PowerShell: `$env:GITHUB_PAGES='true'; npm run build`) và cài Chromium bằng `npx playwright install chromium`.

## GitHub Pages

The deployment workflow at `.github/workflows/pages.yml` builds and publishes the site whenever changes are pushed to `main`. It deploys to `https://dangkhoa2004.github.io/CuaHangHoangNhan/`. Vue Router direct links are supported by publishing a `404.html` fallback, and Vite uses the repository subpath as its production base.

To publish an update, commit and push to `main`. In the GitHub repository, Pages must use **GitHub Actions** as its deployment source. The workflow has the required Pages and OIDC permissions.

## Form liên hệ

Form ở trang Liên hệ và Catalog gửi yêu cầu tới `VITE_LEAD_ENDPOINT` nếu được cấu hình (bất kỳ dịch vụ nhận JSON qua POST, ví dụ Formspree: `https://formspree.io/f/<mã-form>`).

- Chạy local: tạo file `.env.local` với dòng `VITE_LEAD_ENDPOINT=...`.
- GitHub Pages: vào Settings > Secrets and variables > Actions > Variables, thêm biến `VITE_LEAD_ENDPOINT`.

Khi chưa cấu hình hoặc gửi không thành công, form sao chép nội dung yêu cầu và hiện ba cách gửi: nhắn Zalo, gọi điện hoặc gửi email.

## Định mức thùng gạch

Máy tính ước lượng số viên theo kích thước danh nghĩa và phần trăm hao hụt. Số thùng chỉ xuất hiện khi người dùng nhập định mức m²/thùng trên bao bì hoặc sản phẩm có `boxCoverage` đã xác minh trong `src/data.ts`. Cần đối chiếu quy cách và hao hụt thực tế trước khi đặt hàng.
