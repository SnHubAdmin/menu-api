// src/infrastructure/http/controllers/categories/list-categories.controller.ts
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CategoriesQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/category/categories.queries.repository";

import type { Context } from "hono";


export async function listCategoriesController(c: Context) {
  const repo = new CategoriesQueriesRepository();
  const items = await withTenantDb<any, TenantDB>(c, async (trx) => repo.list(trx, { includeInactive: false }));
  return c.json({ items });
}