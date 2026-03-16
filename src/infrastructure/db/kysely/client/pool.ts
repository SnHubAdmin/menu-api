// src/infrastructure/db/kysely/client/pool.ts

import { Pool } from "pg";
import { env } from "../../../config/env";

export function createPgPool() {
  const pool = new Pool({
    connectionString: env.DATABASE_URL,
    min: env.PG_POOL_MIN,
    max: env.PG_POOL_MAX,
    connectionTimeoutMillis: env.PG_CONN_TIMEOUT_MS,
    idleTimeoutMillis: env.PG_IDLE_TIMEOUT_MS,

    // ✅ só seta ssl quando for usar de verdade
    ...(env.PG_SSL ? { ssl: { rejectUnauthorized: true } } : {}),

    application_name: "cardapio-online",
  });

  pool.on("error", (err) => console.error("❌ PG Pool error", err));
  return pool;
}