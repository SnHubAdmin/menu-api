// src/infrastructure/http/controllers/products/soft-delete-product.controller.ts
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { ProductsCommandsRepository } from "@/infrastructure/db/kysely/repositories/queries/products/products.commands.repository";
import type { Context } from "hono";
import { z } from "zod";

const ParamsSchema = z.object({
  id: z.string().uuid(),
});

export async function softDeleteProductController(c: Context) {
  const { id } = ParamsSchema.parse({ id: c.req.param("id") });

  const repo = new ProductsCommandsRepository();

  const updated = await withTenantDb<any, TenantDB>(c, async (trx) =>
    repo.setActive(trx, { id, isActive: false })
  );

  if (!updated) return c.json({ message: "Product not found" }, 404);

  return c.json({
    product: updated,
    deleted: true,
  });
}