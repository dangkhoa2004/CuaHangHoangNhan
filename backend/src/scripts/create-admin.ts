import "dotenv/config";
import bcrypt from "bcryptjs";
import { db } from "../db/index.js";
import { users } from "../db/schema.js";

const [email, password] = process.argv.slice(2);
if (!email || !password || password.length < 12) {
  console.error("Usage: npm run create-admin -- admin@example.com 'at-least-12-characters'");
  process.exit(1);
}
const passwordHash = await bcrypt.hash(password, 12);
await db.insert(users).values({ email: email.toLowerCase(), passwordHash, role: "admin" });
console.log(`Created administrator ${email.toLowerCase()}`);
process.exit(0);
