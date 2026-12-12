import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import * as schema from "./schema.js";

const pool = mysql.createPool(process.env.DATABASE_URL ?? "mysql://gachmenhoangnhan:gachmenhoangnhan@127.0.0.1:3306/gachmenhoangnhan");
export const db = drizzle(pool, { schema, mode: "default" });
