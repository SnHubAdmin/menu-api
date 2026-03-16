// src/infrastructure/db/kysely/client/search-path.ts
import type { Kysely, Transaction } from "kysely";
import { sql } from "kysely";
import { env } from "../../../config/env";

export async function withTenantSearchPath<T, DB>(
  db: Kysely<DB>,
  tenantSchema: string,
  fn: (trx: Transaction<DB>) => Promise<T>
): Promise<T> {
  return db.transaction().execute(async (trx) => {
    // ✅ timeouts via set_config (parametrizado)
    await sql`select set_config('statement_timeout', ${String(env.DB_STATEMENT_TIMEOUT_MS)}, true)`.execute(trx);
    await sql`select set_config('lock_timeout', ${String(env.DB_LOCK_TIMEOUT_MS)}, true)`.execute(trx);

    // ✅ search_path via set_config (parametrizado)
    await sql`select set_config('search_path', ${`${tenantSchema},public`}, true)`.execute(trx);

    return fn(trx);
  });
}