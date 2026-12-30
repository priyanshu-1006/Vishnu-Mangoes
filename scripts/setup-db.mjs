import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { Pool } from "pg";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("Set DATABASE_URL before running database setup.");
const pool = new Pool({ connectionString, connectionTimeoutMillis: 8000 });
try {
  await pool.query(await readFile(new URL("../db/schema.sql", import.meta.url), "utf8"));
  console.log("Vishnu Mangoes database schema is ready.");
} finally {
  await pool.end();
}
