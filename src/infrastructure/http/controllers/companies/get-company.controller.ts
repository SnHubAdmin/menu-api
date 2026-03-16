// src/infrastructure/http/controllers/companies/get-company.controller.ts
import type { Context } from "hono";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CompaniesQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/companies/companies.queries.repository";

export async function getCompanyController(c: Context) {
  const tenant = c.get("tenant") as { schemaName: string; slug: string } | null;

  // ✅ root host: lista lojas do public
  if (!tenant) {
    const publicDb = c.get("publicDb") as any;

    const items = await publicDb
      .selectFrom("tenants")
      .select(["id", "slug", "schema_name", "is_active", "created_at"])
      .where("is_active", "=", true)
      .orderBy("created_at", "desc")
      .execute();

    return c.json({ items });
  }

  // ✅ tenant host: pega company do schema do tenant
  const repo = new CompaniesQueriesRepository();
  const company = await withTenantDb<any, TenantDB>(c, (trx) => repo.getCurrent(trx));
  return c.json({ company: company ?? null }, 200);
}