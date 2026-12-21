import { Pool } from 'pg';

let pool: Pool | undefined;
export function getPool() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
  const configuredMax = Number.parseInt(process.env.DB_POOL_MAX ?? '2', 10);
  const max = Number.isFinite(configuredMax) ? Math.min(Math.max(configuredMax, 1), 5) : 2;
  pool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    max,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 5_000,
  });
  return pool;
}
