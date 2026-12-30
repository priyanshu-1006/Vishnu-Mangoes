import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { Pool } from "pg";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("Set DATABASE_URL before running database setup.");
if (process.argv.includes("--hosted")) {
  if ((process.env.ADMIN_PASSWORD?.length ?? 0) < 16) throw new Error("Set an ADMIN_PASSWORD of at least 16 characters in your hosting dashboard.");
  if ((process.env.ADMIN_SESSION_SECRET?.length ?? 0) < 32) throw new Error("Set an ADMIN_SESSION_SECRET of at least 32 characters in your hosting dashboard.");
}
const pool = new Pool({ connectionString, connectionTimeoutMillis: 8000 });
try {
  await pool.query(await readFile(new URL("../db/schema.sql", import.meta.url), "utf8"));
  console.log("Vishnu Mangoes database schema is ready.");
} finally {
  await pool.end();
}
