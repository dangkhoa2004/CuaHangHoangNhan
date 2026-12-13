import { createRouter, createMemoryHistory, createWebHistory } from 'vue-router';
import SiteLayout from './layouts/SiteLayout.vue';
import HomePage from './pages/HomePage.vue';
import ProductsPage from './pages/ProductsPage.vue';
import ProductDetailPage from './pages/ProductDetailPage.vue';
import ComparePage from './pages/ComparePage.vue';
import CollectionsPage from './pages/CollectionsPage.vue';
import CollectionDetailPage from './pages/CollectionDetailPage.vue';
import ProjectsPage from './pages/ProjectsPage.vue';
import ProjectDetailPage from './pages/ProjectDetailPage.vue';
import BlogPage from './pages/BlogPage.vue';
import BlogDetailPage from './pages/BlogDetailPage.vue';
import ShowroomPage from './pages/ShowroomPage.vue';
import CatalogPage from './pages/CatalogPage.vue';
import ContactPage from './pages/ContactPage.vue';
import NotFoundPage from './pages/NotFoundPage.vue';
import { collections, posts, products, projects } from './data';
import { pages } from './seo';

// Detail routes only accept slugs that exist; anything else shows the 404 page
// instead of silently falling back to the first item.
const slugExists = (items: { slug?: string }[]) => (slug: string) => items.some((item) => item.slug === slug);

// Include the repository subpath: this is a GitHub Pages project site, not a
// user site at the account-domain root.
const siteUrl = import.meta.env.VITE_SITE_URL || 'https://dangkhoa2004.github.io/CuaHangHoangNhan/';
const siteOrigin = new URL(siteUrl).origin;
const siteBaseUrl = new URL(import.meta.env.BASE_URL, siteOrigin);
const defaultTitle = 'Gạch men Hoàng Nhân | Gạch ốp lát & Vật liệu xây dựng Hải Phòng';
const defaultDescription = 'Gạch men Hoàng Nhân cung cấp gạch ốp lát và vật liệu xây dựng tuyển chọn cho nhà ở, công trình và dự án tại Hải Phòng cùng các tỉnh thành.';
const socialImage = new URL('og-hoangnhan.png', siteBaseUrl).toString();

const router = createRouter({
  // Keep Vue Router mounted under the GitHub Pages project path when deployed.
  // Without this, opening the project root after leaving a nested route can
  // resolve routes and static assets against the account domain root.
  history: typeof window === 'undefined' ? createMemoryHistory(import.meta.env.BASE_URL) : createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: SiteLayout,
      children: [
        { path: '', component: HomePage, meta: { title: defaultTitle, description: defaultDescription } },
        { path: 'san-pham', component: ProductsPage, meta: { title: 'Gạch ốp lát cao cấp | Sản phẩm Hoàng Nhân', description: 'Khám phá các mẫu gạch lát nền, gạch ốp tường, gạch sân và gạch trang trí được tuyển chọn tại Gạch men Hoàng Nhân.' } },
        { path: 'so-sanh', component: ComparePage, meta: { title: 'So sánh gạch ốp lát | Gạch men Hoàng Nhân', description: 'So sánh kích thước, hệ vân, bề mặt và thông tin kỹ thuật của các mẫu gạch tại Gạch men Hoàng Nhân.' } },
        { path: 'san-pham/:slug', component: ProductDetailPage, meta: { slugExists: slugExists(products), title: 'Chi tiết sản phẩm gạch ốp lát | Hoàng Nhân', description: 'Xem hình ảnh, kích thước, bề mặt và thông số sản phẩm gạch ốp lát. Liên hệ Hoàng Nhân để được tư vấn và nhận báo giá.' } },
        { path: 'bo-suu-tap', component: CollectionsPage, meta: { title: 'Bộ sưu tập gạch ốp lát | Hoàng Nhân', description: 'Khám phá bộ sưu tập gạch ốp lát Hoàng Nhân với nhiều sắc độ, kích thước và bề mặt cho từng phong cách kiến trúc.' } },
        { path: 'bo-suu-tap/:slug', component: CollectionDetailPage, meta: { slugExists: slugExists(collections), title: 'Chi tiết bộ sưu tập gạch | Hoàng Nhân', description: 'Khám phá các mẫu gạch trong bộ sưu tập Hoàng Nhân và tìm cảm hứng hoàn thiện không gian sống.' } },
        { path: 'du-an', component: ProjectsPage, meta: { title: 'Dự án tiêu biểu | Gạch men Hoàng Nhân', description: 'Một số công trình nhà ở, khách sạn và dự án Hoàng Nhân đồng hành tư vấn, tuyển chọn vật liệu hoàn thiện.' } },
        { path: 'du-an/:slug', component: ProjectDetailPage, meta: { slugExists: slugExists(projects), title: 'Chi tiết dự án | Gạch men Hoàng Nhân', description: 'Xem chi tiết công trình và giải pháp vật liệu gạch ốp lát được tuyển chọn cùng Gạch men Hoàng Nhân.' } },
        { path: 'blog', component: BlogPage, meta: { title: 'Tin tức & Cẩm nang vật liệu | Hoàng Nhân', description: 'Cập nhật kiến thức chọn gạch, xu hướng vật liệu và cảm hứng thiết kế từ Gạch men Hoàng Nhân.' } },
        { path: 'blog/:slug', component: BlogDetailPage, meta: { slugExists: slugExists(posts), title: 'Cẩm nang vật liệu | Gạch men Hoàng Nhân', description: 'Bài viết tư vấn chọn gạch và vật liệu hoàn thiện cho nhà ở, công trình và dự án.', ogType: 'article' } },
        { path: 'showroom', component: ShowroomPage, meta: { title: 'Showroom gạch ốp lát | Hoàng Nhân Hải Phòng', description: 'Ghé showroom Gạch men Hoàng Nhân để trải nghiệm vật liệu, xem mẫu gạch và nhận tư vấn trực tiếp.' } },
        { path: 'catalog', component: CatalogPage, meta: { title: 'Catalog gạch ốp lát | Gạch men Hoàng Nhân', description: 'Đăng ký nhận catalog và tư vấn các bộ sưu tập gạch ốp lát, vật liệu xây dựng từ Hoàng Nhân.' } },
        { path: 'lien-he', component: ContactPage, meta: { title: 'Liên hệ & tư vấn | Gạch men Hoàng Nhân', description: 'Liên hệ Gạch men Hoàng Nhân để được tư vấn chọn gạch, phối mẫu, tính định mức và nhận báo giá.' } },
        { path: ':pathMatch(.*)*', name: 'not-found', component: NotFoundPage, meta: { title: 'Không tìm thấy trang | Gạch men Hoàng Nhân', robots: 'noindex,follow' } },
      ],
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  const exists = to.meta.slugExists as ((slug: string) => boolean) | undefined;
  if (exists && !exists(String(to.params.slug))) {
    return { name: 'not-found', params: { pathMatch: to.path.split('/').slice(1) }, query: to.query, hash: to.hash };
  }
});

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

router.afterEach((to) => {
  if (typeof document === 'undefined') return;
  const page = pages.find((item) => item.path === to.path.replace(/\/$/, '') || (item.path === '/' && to.path === '/'));
  const title = String(page?.title || to.meta.title || defaultTitle);
  const description = String(page?.description || to.meta.description || defaultDescription);
  const canonicalUrl = new URL(to.path === '/' ? '' : `${to.path.replace(/^\/+|\/+$/g, '')}/`, siteBaseUrl).toString();
  const robots = String(to.meta.robots || 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
  const type = String(page?.type || to.meta.ogType || 'website');
  const image = page?.image || socialImage;

  document.documentElement.lang = 'vi';
  document.title = title;

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[name="robots"]', 'name', 'robots', robots);
  setMeta('meta[name="googlebot"]', 'name', 'googlebot', robots);
  setMeta('meta[property="og:type"]', 'property', 'og:type', type);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:image"]', 'property', 'og:image', image);
  setMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', image);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.append(canonical);
  }
  canonical.href = canonicalUrl;
});

export default router;
