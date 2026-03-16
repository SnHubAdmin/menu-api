// src/infrastructure/http/controllers/companies/get-current-company.controller.ts
import type { Context } from "hono";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CompaniesQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/companies/companies.queries.repository";

export async function getCurrentCompanyController(c: Context) {
  const repo = new CompaniesQueriesRepository();

  const company = await withTenantDb<any, TenantDB>(c, (trx) => repo.getCurrent(trx));
  if (!company) return c.json({ company: null }, 200);

  return c.json({ company });
}