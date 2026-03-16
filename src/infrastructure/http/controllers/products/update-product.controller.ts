// src/infrastructure/http/controllers/products/update-product.controller.ts
import type { Context } from "hono";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { UpdateProductSchema } from "@/application/dto/product.dto";
import { ProductsCommandsRepository } from "@/infrastructure/db/kysely/repositories/queries/products/products.commands.repository";

export async function updateProductController(c: Context) {
  const id = c.req.param("id");
  const body = UpdateProductSchema.parse(await c.req.json());

  const repo = new ProductsCommandsRepository();
  const updated = await withTenantDb<any, TenantDB>(c, (trx) =>
    repo.update(trx, {
      id,
      name: body.name,
      description: body.description ?? null,
      price: body.price,
      categoryId: body.categoryId ?? null,
      tag: body.tag ?? [],
    })
  );

  if (!updated) return c.json({ message: "Product not found" }, 404);
  return c.json({ product: updated });
}