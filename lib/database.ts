import { Pool, type PoolClient } from "pg";

let pool: Pool | undefined;

export function databaseOrNull() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 4,
      connectionTimeoutMillis: 5000,
      statement_timeout: 8000,
      idleTimeoutMillis: 10000,
      allowExitOnIdle: true,
    });
    pool.on("error", () => console.error("An idle PostgreSQL connection failed."));
  }
  return pool;
}

export async function transaction<T>(db: Pool, run: (client: PoolClient) => Promise<T>) {
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const result = await run(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

export async function attempt(db: Pool, bucket: string, minutes: number, limit: number) {
  await db.query("DELETE FROM request_limits WHERE expires_at <= now()");
  const { rows } = await db.query<{ attempts: number }>(
    `INSERT INTO request_limits (bucket, expires_at, attempts) VALUES ($1, now() + make_interval(mins => $2), 1)
     ON CONFLICT (bucket) DO UPDATE SET
       attempts = CASE WHEN request_limits.expires_at <= now() THEN 1 ELSE LEAST(request_limits.attempts + 1, $3 + 1) END,
       expires_at = CASE WHEN request_limits.expires_at <= now() THEN EXCLUDED.expires_at ELSE request_limits.expires_at END
     RETURNING attempts`,
    [bucket, minutes, limit],
  );
  return rows[0].attempts <= limit;
}
