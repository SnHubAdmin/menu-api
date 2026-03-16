// src/infrastructure/http/controllers/dev/tenant-migrations.controller.ts
import type { Context } from "hono";
import { env } from "../../../config/env";
import { withTenantDb } from "../../../../application/factories/tenant-db";
import { sql } from "kysely";
import type { TenantDB } from "../../../db/kysely/client/tenant-db";

export async function tenantMigrationsController(c: Context) {
  if (env.NODE_ENV !== "development") return c.json({ message: "Not Found" }, 404);

  const tenant = c.get("tenant");
  if (!tenant) return c.json({ message: "Tenant required" }, 400);

  const rows = await withTenantDb<any, TenantDB>(c, async (trx) => {
    // se não existir, retorna vazio sem quebrar
    try {
      const r = await sql`select * from __tenant_migrations order by applied_at desc`.execute(trx);
      return r.rows;
    } catch {
      return [];
    }
  });

  return c.json({ rows }, 200);
}