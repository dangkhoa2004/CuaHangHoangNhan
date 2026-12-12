import { boolean, decimal, index, int, json, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(), email: varchar("email", { length: 190 }).notNull(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(), role: varchar("role", { length: 32 }).notNull().default("editor"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => [uniqueIndex("users_email_uq").on(t.email)]);

export const categories = mysqlTable("categories", {
  id: int("id").autoincrement().primaryKey(), name: varchar("name", { length: 190 }).notNull(), slug: varchar("slug", { length: 190 }).notNull(),
  parentId: int("parent_id"), description: text("description"), sortOrder: int("sort_order").notNull().default(0),
}, (t) => [uniqueIndex("categories_slug_uq").on(t.slug)]);

export const mediaAssets = mysqlTable("media_assets", {
  id: int("id").autoincrement().primaryKey(), type: varchar("type", { length: 16 }).notNull(), originalName: varchar("original_name", { length: 255 }).notNull(),
  filePath: varchar("file_path", { length: 500 }).notNull(), urlPath: varchar("url_path", { length: 500 }).notNull(), mimeType: varchar("mime_type", { length: 100 }).notNull(),
  sizeBytes: int("size_bytes").notNull(), width: int("width"), height: int("height"), durationSec: int("duration_sec"), altText: varchar("alt_text", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => [index("media_type_idx").on(t.type)]);

export const collections = mysqlTable("collections", {
  id: int("id").autoincrement().primaryKey(), name: varchar("name", { length: 190 }).notNull(), slug: varchar("slug", { length: 190 }).notNull(),
  bannerMediaId: int("banner_media_id"), description: text("description"), isFeaturedHome: boolean("is_featured_home").notNull().default(false), sortOrder: int("sort_order").notNull().default(0),
}, (t) => [uniqueIndex("collections_slug_uq").on(t.slug)]);

export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(), sku: varchar("sku", { length: 80 }).notNull(), name: varchar("name", { length: 190 }).notNull(), slug: varchar("slug", { length: 190 }).notNull(),
  categoryId: int("category_id"), collectionId: int("collection_id"), sizeLabel: varchar("size_label", { length: 50 }), surfaceType: varchar("surface_type", { length: 100 }),
  patternType: varchar("pattern_type", { length: 100 }), origin: varchar("origin", { length: 100 }), price: decimal("price", { precision: 12, scale: 2 }), descriptionHtml: text("description_html"),
  specsJson: json("specs_json").$type<Record<string, string>>(), isNew2026: boolean("is_new_2026").notNull().default(false), status: varchar("status", { length: 24 }).notNull().default("draft"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => [uniqueIndex("products_slug_uq").on(t.slug), uniqueIndex("products_sku_uq").on(t.sku), index("products_status_idx").on(t.status)]);

export const productMedia = mysqlTable("product_media", {
  id: int("id").autoincrement().primaryKey(), productId: int("product_id").notNull(), mediaId: int("media_id").notNull(),
  isPrimary: boolean("is_primary").notNull().default(false), sortOrder: int("sort_order").notNull().default(0),
}, (t) => [index("product_media_product_idx").on(t.productId)]);

export const projects = mysqlTable("projects", {
  id: int("id").autoincrement().primaryKey(), title: varchar("title", { length: 190 }).notNull(), slug: varchar("slug", { length: 190 }).notNull(),
  location: varchar("location", { length: 190 }), summary: text("summary"), contentHtml: text("content_html"), coverMediaId: int("cover_media_id"),
  galleryJson: json("gallery_json").$type<number[]>(), isFeatured: boolean("is_featured").notNull().default(false), sortOrder: int("sort_order").notNull().default(0),
}, (t) => [uniqueIndex("projects_slug_uq").on(t.slug)]);

export const posts = mysqlTable("posts", {
  id: int("id").autoincrement().primaryKey(), title: varchar("title", { length: 190 }).notNull(), slug: varchar("slug", { length: 190 }).notNull(),
  excerpt: text("excerpt"), contentHtml: text("content_html"), coverMediaId: int("cover_media_id"), publishedAt: timestamp("published_at"), status: varchar("status", { length: 24 }).notNull().default("draft"),
}, (t) => [uniqueIndex("posts_slug_uq").on(t.slug), index("posts_status_idx").on(t.status)]);

export const qaProofs = mysqlTable("qa_proofs", {
  id: int("id").autoincrement().primaryKey(), question: text("question").notNull(), answer: text("answer").notNull(), screenshotMediaId: int("screenshot_media_id"), sortOrder: int("sort_order").notNull().default(0),
});

export const partners = mysqlTable("partners", {
  id: int("id").autoincrement().primaryKey(), name: varchar("name", { length: 190 }).notNull(), groupType: varchar("group_type", { length: 32 }).notNull(),
  logoMediaId: int("logo_media_id"), websiteUrl: varchar("website_url", { length: 500 }), sortOrder: int("sort_order").notNull().default(0),
});

export const leads = mysqlTable("leads", {
  id: int("id").autoincrement().primaryKey(), fullName: varchar("full_name", { length: 190 }), phone: varchar("phone", { length: 40 }), email: varchar("email", { length: 190 }),
  note: text("note"), sourcePage: varchar("source_page", { length: 500 }), status: varchar("status", { length: 24 }).notNull().default("new"), createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => [index("leads_created_idx").on(t.createdAt)]);

export const siteSettings = mysqlTable("site_settings", {
  id: int("id").autoincrement().primaryKey(), settingKey: varchar("setting_key", { length: 190 }).notNull(), settingValue: json("setting_value").$type<unknown>().notNull(),
}, (t) => [uniqueIndex("site_settings_key_uq").on(t.settingKey)]);
