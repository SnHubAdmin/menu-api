import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CategoriesQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/category/categories.queries.repository";
import { ok } from "@/shared/types/response";
import type { Context } from "hono";

export async function getCategoryByIdController(c: Context) {
  const id = c.req.param("id");
  const repo = new CategoriesQueriesRepository();

  const item = await withTenantDb<any, TenantDB>(c, (trx) => repo.getById(trx, id));
  if (!item) return c.json({ message: "Category not found" }, 404);

  return c.json(ok(item));
}