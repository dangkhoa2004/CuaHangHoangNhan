import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import jwt from "@fastify/jwt";
import multipart from "@fastify/multipart";
import rateLimit from "@fastify/rate-limit";
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { createWriteStream } from "node:fs";
import { mkdir, unlink } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { randomUUID } from "node:crypto";
import { pipeline } from "node:stream/promises";
import { Transform } from "node:stream";
import { spawn } from "node:child_process";
import bcrypt from "bcryptjs";
import sharp from "sharp";
import { db } from "./db/index.js";
import * as s from "./db/schema.js";

const MiB = 1024 * 1024;
const MAX_UPLOAD = 200 * MiB;
const MEDIA_ROOT = resolve(process.env.MEDIA_DATA_DIR ?? "/var/data/gachmenhoangnhan-media");
const WEB_DIR = resolve(process.env.WEB_DIR ?? "../frontend");
const app = Fastify({ logger: true, bodyLimit: MAX_UPLOAD + MiB }).withTypeProvider<ZodTypeProvider>();
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);
await app.register(cors, { origin: process.env.CORS_ORIGIN?.split(",") ?? true });
await app.register(helmet, { contentSecurityPolicy: false });
await app.register(jwt, { secret: process.env.JWT_SECRET ?? "change-this-secret-before-production-minimum-32-characters" });
await app.register(rateLimit, { global: false });
await app.register(multipart, { limits: { fileSize: MAX_UPLOAD, files: 1, fields: 10 } });

const tables = { products: s.products, collections: s.collections, projects: s.projects, posts: s.posts, categories: s.categories, qa: s.qaProofs, partners: s.partners } as const;
type ContentType = keyof typeof tables;
const publicRows = async (table: ContentType) => {
  const orderCol = "sortOrder" in tables[table] ? tables[table].sortOrder : undefined;
  if (table === "products") return db.select().from(s.products).where(eq(s.products.status, "published")).orderBy(desc(s.products.isNew2026), asc(s.products.name));
  if (table === "posts") return db.select().from(s.posts).where(eq(s.posts.status, "published")).orderBy(desc(s.posts.publishedAt));
  if (table === "collections") return db.select().from(s.collections).orderBy(asc(s.collections.sortOrder));
  if (table === "projects") return db.select().from(s.projects).orderBy(asc(s.projects.sortOrder));
  if (table === "categories") return db.select().from(s.categories).orderBy(asc(s.categories.sortOrder));
  if (table === "qa") return db.select().from(s.qaProofs).orderBy(asc(s.qaProofs.sortOrder));
  return db.select().from(s.partners).orderBy(asc(s.partners.sortOrder));
};
void publicRows;
let buildRunning = false;

app.get("/api/health", async () => ({ ok: true, service: "gachmenhoangnhan-api" }));
app.post("/api/admin/login", { schema: { body: z.object({ email: z.string().email(), password: z.string().min(1) }) } }, async (req, reply) => {
  const [user] = await db.select().from(s.users).where(eq(s.users.email, req.body.email)).limit(1);
  if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) return reply.code(401).send({ error: "Email hoặc mật khẩu không đúng" });
  return { token: app.jwt.sign({ sub: String(user.id), role: user.role }), user: { id: user.id, email: user.email, role: user.role } };
});

app.get("/api/public/home", async () => {
  const [products, collections, projects, posts, qa, partners, categories, settings, media, productLinks] = await Promise.all([
    db.select().from(s.products).where(eq(s.products.status, "published")).orderBy(desc(s.products.isNew2026), asc(s.products.name)).limit(8),
    db.select().from(s.collections).orderBy(asc(s.collections.sortOrder)), db.select().from(s.projects).orderBy(asc(s.projects.sortOrder)).limit(6),
    db.select().from(s.posts).where(eq(s.posts.status, "published")).orderBy(desc(s.posts.publishedAt)).limit(6),
    db.select().from(s.qaProofs).orderBy(asc(s.qaProofs.sortOrder)).limit(16), db.select().from(s.partners).orderBy(asc(s.partners.sortOrder)),
    db.select().from(s.categories).orderBy(asc(s.categories.sortOrder)), db.select().from(s.siteSettings), db.select().from(s.mediaAssets), db.select().from(s.productMedia).orderBy(asc(s.productMedia.sortOrder)),
  ]);
  const byId = new Map(media.map((m) => [m.id, m.urlPath]));
  const primaryByProduct = new Map<number, number>();
  for (const link of productLinks) if (link.isPrimary || !primaryByProduct.has(link.productId)) primaryByProduct.set(link.productId, link.mediaId);
  const productsWithMedia = products.map((product) => ({ ...product, coverUrl: byId.get(primaryByProduct.get(product.id) ?? -1) ?? null }));
  const withMedia = <T extends { coverMediaId?: number | null }>(row: T) => ({ ...row, coverUrl: row.coverMediaId ? byId.get(row.coverMediaId) ?? null : null });
  return { products: productsWithMedia, collections, projects: projects.map(withMedia), posts: posts.map(withMedia), qa, partners, categories, settings: Object.fromEntries(settings.map((x) => [x.settingKey, x.settingValue])), media: media.map(({ id, urlPath, type, altText }) => ({ id, urlPath, type, altText })) };
});

app.get("/api/public/products", async (req) => {
  const { category, size, surface, pattern } = req.query as { category?: string; size?: string; surface?: string; pattern?: string };
  const filters = [eq(s.products.status, "published")];
  if (category) filters.push(eq(s.products.categoryId, Number(category)));
  if (size) filters.push(eq(s.products.sizeLabel, size));
  if (surface) filters.push(eq(s.products.surfaceType, surface));
  if (pattern) filters.push(eq(s.products.patternType, pattern));
  return db.select().from(s.products).where(and(...filters)).orderBy(desc(s.products.isNew2026), asc(s.products.name));
});
app.get("/api/public/products/:slug", async (req, reply) => {
  const { slug } = req.params as { slug: string };
  const [product] = await db.select().from(s.products).where(and(eq(s.products.slug, slug), eq(s.products.status, "published"))).limit(1);
  if (!product) return reply.code(404).send({ error: "Không tìm thấy sản phẩm" });
  const links = await db.select().from(s.productMedia).where(eq(s.productMedia.productId, product.id)).orderBy(asc(s.productMedia.sortOrder));
  const ids = links.map((x) => x.mediaId);
  const media = ids.length ? await db.select().from(s.mediaAssets).where(inArray(s.mediaAssets.id, ids)) : [];
  return { ...product, media: links.map((x) => ({ ...x, asset: media.find((m) => m.id === x.mediaId) })) };
});
app.get("/api/public/collections/:slug", async (req, reply) => {
  const { slug } = req.params as { slug: string };
  const [collection] = await db.select().from(s.collections).where(eq(s.collections.slug, slug)).limit(1);
  if (!collection) return reply.code(404).send({ error: "Không tìm thấy bộ sưu tập" });
  return { ...collection, products: await db.select().from(s.products).where(and(eq(s.products.collectionId, collection.id), eq(s.products.status, "published"))) };
});
app.get("/api/public/projects", async () => db.select().from(s.projects).orderBy(asc(s.projects.sortOrder)));
app.get("/api/public/projects/:slug", async (req, reply) => { const [x] = await db.select().from(s.projects).where(eq(s.projects.slug, (req.params as { slug: string }).slug)).limit(1); return x ?? reply.code(404).send({ error: "Không tìm thấy dự án" }); });
app.get("/api/public/posts", async () => db.select().from(s.posts).where(eq(s.posts.status, "published")).orderBy(desc(s.posts.publishedAt)));
app.get("/api/public/posts/:slug", async (req, reply) => { const [x] = await db.select().from(s.posts).where(and(eq(s.posts.slug, (req.params as { slug: string }).slug), eq(s.posts.status, "published"))).limit(1); return x ?? reply.code(404).send({ error: "Không tìm thấy bài viết" }); });

app.post("/api/public/leads", {
  config: { rateLimit: { max: 5, timeWindow: "1 minute" } },
  schema: { body: z.object({ fullName: z.string().max(190).optional(), phone: z.string().max(40).optional(), email: z.string().email().optional().or(z.literal("")), note: z.string().max(2000).optional(), sourcePage: z.string().max(500).optional() }).refine((x) => !!x.phone || !!x.email, "Cần số điện thoại hoặc email") },
}, async (req, reply) => { const [lead] = await db.insert(s.leads).values(req.body).$returningId(); return reply.code(201).send({ ok: true, id: lead?.id, message: "Cảm ơn bạn, Hoàng Nhân sẽ liên hệ sớm." }); });

app.addHook("preHandler", async (req, reply) => {
  if (!req.url.startsWith("/api/admin/") || req.url === "/api/admin/login") return;
  try { await req.jwtVerify(); } catch { return reply.code(401).send({ error: "Vui lòng đăng nhập quản trị" }); }
});
app.get("/api/admin/leads", async () => db.select().from(s.leads).orderBy(desc(s.leads.createdAt)).limit(500));
app.get("/api/admin/media", async () => db.select().from(s.mediaAssets).orderBy(desc(s.mediaAssets.createdAt)).limit(500));
app.post("/api/admin/products/:id/media", { schema: { body: z.object({ mediaId: z.number().int().positive(), isPrimary: z.boolean().optional(), sortOrder: z.number().int().optional() }) } }, async (req, reply) => {
  const productId = Number((req.params as { id: string }).id);
  if (!Number.isInteger(productId) || productId < 1) return reply.code(400).send({ error: "ID sản phẩm không hợp lệ" });
  const [product] = await db.select({ id: s.products.id }).from(s.products).where(eq(s.products.id, productId)).limit(1);
  const [asset] = await db.select({ id: s.mediaAssets.id, type: s.mediaAssets.type }).from(s.mediaAssets).where(eq(s.mediaAssets.id, req.body.mediaId)).limit(1);
  if (!product || !asset || asset.type !== "image") return reply.code(404).send({ error: "Không tìm thấy sản phẩm hoặc ảnh phù hợp" });
  if (req.body.isPrimary) await db.update(s.productMedia).set({ isPrimary: false }).where(eq(s.productMedia.productId, productId));
  const [created] = await db.insert(s.productMedia).values({ productId, mediaId: asset.id, isPrimary: req.body.isPrimary ?? false, sortOrder: req.body.sortOrder ?? 0 }).$returningId();
  return reply.code(201).send({ id: created?.id });
});
const adminTableNames: Record<ContentType, keyof typeof s> = { products: "products", collections: "collections", projects: "projects", posts: "posts", categories: "categories", qa: "qaProofs", partners: "partners" };
for (const type of Object.keys(adminTableNames) as ContentType[]) {
  const table = s[adminTableNames[type]] as any;
  app.get(`/api/admin/${type}`, async () => db.select().from(table));
  app.post(`/api/admin/${type}`, { schema: { body: z.record(z.string(), z.unknown()) } }, async (req, reply) => {
    const values = req.body as Record<string, unknown>;
    if (!values || typeof values !== "object") return reply.code(400).send({ error: "Nội dung không hợp lệ" });
    const [created] = await (db.insert(table) as any).values(values).$returningId();
    return reply.code(201).send({ id: created.id });
  });
  app.patch(`/api/admin/${type}/:id`, { schema: { body: z.record(z.string(), z.unknown()) } }, async (req, reply) => {
    const id = Number((req.params as { id: string }).id); const values = req.body as Record<string, unknown>;
    if (!Number.isInteger(id) || id < 1 || !values || typeof values !== "object") return reply.code(400).send({ error: "Yêu cầu không hợp lệ" });
    await (db.update(table) as any).set(values).where(eq(table.id, id)); return { ok: true };
  });
  app.delete(`/api/admin/${type}/:id`, async (req, reply) => {
    const id = Number((req.params as { id: string }).id); if (!Number.isInteger(id) || id < 1) return reply.code(400).send({ error: "ID không hợp lệ" });
    await (db.delete(table) as any).where(eq(table.id, id)); return reply.code(204).send();
  });
}

const allowed = new Map<string, { mime: string; ext: string; type: "image" | "video" }>([
  ["image/jpeg", { mime: "image/jpeg", ext: ".jpg", type: "image" }], ["image/png", { mime: "image/png", ext: ".png", type: "image" }],
  ["image/webp", { mime: "image/webp", ext: ".webp", type: "image" }], ["image/avif", { mime: "image/avif", ext: ".avif", type: "image" }],
  ["video/mp4", { mime: "video/mp4", ext: ".mp4", type: "video" }], ["video/webm", { mime: "video/webm", ext: ".webm", type: "video" }],
]);
function validMagic(mime: string, b: Buffer) {
  if (mime === "image/jpeg") return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  if (mime === "image/png") return b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (mime === "image/webp") return b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP";
  if (mime === "image/avif") return b.toString("ascii", 4, 8) === "ftyp" && /avif|avis/.test(b.toString("ascii", 8, 16));
  if (mime === "video/mp4") return b.toString("ascii", 4, 8) === "ftyp";
  if (mime === "video/webm") return b.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]));
  return false;
}
app.post("/api/admin/media/upload", async (req, reply) => {
  const part = await req.file();
  if (!part) return reply.code(400).send({ error: "Chưa chọn tệp" });
  const meta = allowed.get(part.mimetype);
  if (!meta) { part.file.resume(); return reply.code(415).send({ error: "Chỉ hỗ trợ JPEG, PNG, WebP, AVIF, MP4 và WebM" }); }
  const now = new Date();
  const folder = join(MEDIA_ROOT, meta.type === "image" ? "images" : "videos", String(now.getUTCFullYear()), String(now.getUTCMonth() + 1).padStart(2, "0"));
  await mkdir(folder, { recursive: true });
  const id = randomUUID(); const fileName = `${id}${meta.ext}`; const diskPath = join(folder, fileName);
  let size = 0; let prefix = Buffer.alloc(0); const output = createWriteStream(diskPath, { flags: "wx" });
  const inspectStream = new Transform({
    transform(raw: Buffer, _encoding, callback) {
      const chunk = Buffer.isBuffer(raw) ? raw : Buffer.from(raw);
      if (prefix.length < 32) prefix = Buffer.concat([prefix, chunk.subarray(0, 32 - prefix.length)]);
      size += chunk.length;
      if (size > MAX_UPLOAD) callback(Object.assign(new Error("Tệp vượt giới hạn 200 MiB"), { statusCode: 413 }));
      else callback(null, chunk);
    },
  });
  try {
    await pipeline(part.file, inspectStream, output);
    if (part.file.truncated) throw Object.assign(new Error("Tệp vượt giới hạn 200 MiB"), { statusCode: 413 });
    if (!validMagic(meta.mime, prefix)) throw Object.assign(new Error("Nội dung tệp không khớp MIME type đã khai báo"), { statusCode: 415 });
    let width: number | null = null; let height: number | null = null;
    if (meta.type === "image") {
      const info = await sharp(diskPath, { failOn: "error" }).metadata(); width = info.width ?? null; height = info.height ?? null;
      const optimized = join(folder, `${id}-optimized.webp`); const thumb = join(folder, `${id}-thumb.webp`);
      await sharp(diskPath).rotate().webp({ quality: 84, effort: 4 }).toFile(optimized);
      await sharp(diskPath).rotate().resize({ width: 640, height: 800, fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toFile(thumb);
    }
    const relative = `${meta.type === "image" ? "images" : "videos"}/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${fileName}`;
    const urlPath = `/media/${relative}`;
    const [inserted] = await db.insert(s.mediaAssets).values({ type: meta.type, originalName: part.filename.slice(0, 255), filePath: relative, urlPath, mimeType: meta.mime, sizeBytes: size, width, height, altText: part.filename.slice(0, 255) }).$returningId();
    return reply.code(201).send({ id: inserted?.id, type: meta.type, urlPath, mimeType: meta.mime, sizeBytes: size, width, height, optimizedUrl: meta.type === "image" ? urlPath.replace(extname(urlPath), "-optimized.webp") : null, thumbnailUrl: meta.type === "image" ? urlPath.replace(extname(urlPath), "-thumb.webp") : null });
  } catch (error) {
    output.destroy(); await unlink(diskPath).catch(() => undefined);
    const e = error as Error & { statusCode?: number };
    return reply.code(e.statusCode ?? 400).send({ error: e.message || "Upload thất bại" });
  }
});

app.post("/api/admin/publish", async (_req, reply) => {
  if (buildRunning) return reply.code(409).send({ error: "Đang có một build chạy, vui lòng thử lại sau" });
  buildRunning = true;
  const child = spawn(process.platform === "win32" ? "npm.cmd" : "npm", ["run", "build"], { cwd: WEB_DIR, env: process.env, stdio: "ignore", shell: process.platform === "win32" });
  child.once("error", (e) => { app.log.error(e); buildRunning = false; });
  child.once("exit", (code) => { buildRunning = false; if (code) app.log.error({ code }, "Static frontend build failed"); else app.log.info("Static frontend published"); });
  return reply.code(202).send({ ok: true, message: "Đã bắt đầu build trang tĩnh" });
});

app.get("/api/admin/build-status", async () => ({ running: buildRunning }));
app.setErrorHandler((error, _req, reply) => {
  app.log.error(error);
  const status = (error as Error & { statusCode?: number }).statusCode ?? 500;
  reply.code(status).send({ error: status === 413 ? "Tệp vượt giới hạn 200 MiB" : (error as Error).message || "Lỗi máy chủ" });
});

const port = Number(process.env.PORT ?? 3000);
await app.listen({ port, host: process.env.HOST ?? "0.0.0.0" });
