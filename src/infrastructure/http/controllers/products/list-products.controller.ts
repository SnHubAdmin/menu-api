// src/infrastructure/http/controllers/products/list-products.controller.ts
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { ProductsQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/products/products.queries.repository";
import type { Context } from "hono";
import { z } from "zod";

const QuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),

  query: z.string().trim().min(1).max(120).optional(),
  categoryId: z.string().uuid().optional(),

  includeInactive: z
    .preprocess((v) => (v === "true" ? true : v === "false" ? false : v), z.boolean().optional())
    .optional(),

  orderBy: z.enum(["created_at", "name", "price"]).default("created_at"),
  dir: z.enum(["asc", "desc"]).default("desc"),
});

export async function listProductsController(c: Context) {
  const q = QuerySchema.parse(c.req.query());
  const repo = new ProductsQueriesRepository();

  const result = await withTenantDb<any, TenantDB>(c, async (trx) =>
    repo.list(trx, {
      page: q.page,
      limit: q.limit,
      query: q.query,
      categoryId: q.categoryId,
      orderBy: q.orderBy,
      dir: q.dir,
      includeInactive: q.includeInactive ?? false,
    })
  );

  return c.json(result);
}