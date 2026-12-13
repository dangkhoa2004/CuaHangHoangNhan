import { collections, posts, products, projects } from './data';

export type SeoPage = { path: string; title?: string; description?: string; image?: string; type?: string; schema?: Record<string, unknown> };

export const pages: SeoPage[] = [
  { path: '/' }, { path: '/san-pham' }, { path: '/so-sanh' }, { path: '/bo-suu-tap' }, { path: '/du-an' },
  { path: '/blog' }, { path: '/showroom' }, { path: '/catalog' }, { path: '/lien-he' },
  ...products.map((item) => ({ path: `/san-pham/${item.slug}`, title: `${item.name} | Gạch men Hoàng Nhân`, description: `Mẫu gạch ${item.name}, kích thước ${item.sizeLabel || 'liên hệ tư vấn'}. Xem thông tin sản phẩm và nhận tư vấn từ Hoàng Nhân.`, image: item.image, schema: { '@type': 'Product', name: item.name, image: item.image, sku: item.sku, description: `Mẫu gạch ${item.name}` } })),
  ...collections.map((item) => ({ path: `/bo-suu-tap/${item.slug}`, title: `${item.title} | Bộ sưu tập Hoàng Nhân`, description: `Khám phá bộ sưu tập ${item.title.toLowerCase()} tại Gạch men Hoàng Nhân.`, image: item.image })),
  ...projects.filter((item) => item.slug).map((item) => ({ path: `/du-an/${item.slug}`, title: `${item.title} | Dự án Hoàng Nhân`, description: item.summary, image: item.image })),
  ...posts.map((item) => ({ path: `/blog/${item.slug}`, title: `${item.title} | Cẩm nang Hoàng Nhân`, description: item.excerpt, image: item.image, type: 'article', schema: { '@type': 'Article', headline: item.title, image: item.image, description: item.excerpt } })),
];
