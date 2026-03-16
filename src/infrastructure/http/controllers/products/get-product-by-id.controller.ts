// src/infrastructure/http/controllers/products/get-product-by-id.controller.ts
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { ProductsQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/products/products.queries.repository";
import type { Context } from "hono";
import { z } from "zod";

const ParamsSchema = z.object({
  id: z.string().uuid(),
});

export async function getProductByIdController(c: Context) {
  const { id } = ParamsSchema.parse({ id: c.req.param("id") });

  const repo = new ProductsQueriesRepository();
  const product = await withTenantDb<any, TenantDB>(c, (trx) => repo.getById(trx, id));

  if (!product) return c.json({ message: "Product not found" }, 404);
  return c.json({ product });
}