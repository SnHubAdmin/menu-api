// src/infrastructure/http/controllers/tenant/debug-tenant.controller.ts
import type { Context } from "hono";
import { sql } from "kysely";
import { withTenantDb } from "@/application/factories/tenant-db";

export async function debugTenantController(c: Context) {
  const searchPath = await withTenantDb(c, async (trx) => {
    const r = await sql<{ search_path: string }>`show search_path`.execute(trx);
    return r.rows[0]?.search_path ?? "unknown";
  });

  return c.json({ searchPath });
}