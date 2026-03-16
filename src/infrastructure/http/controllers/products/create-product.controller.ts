// src/infrastructure/http/controllers/products/create-product.controller.ts
import type { Context } from "hono";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CreateProductSchema } from "@/application/dto/product.dto";

export async function createProductController(c: Context) {
  const body = CreateProductSchema.parse(await c.req.json());
  const createProductCommand = c.get("createProductCommand");

  const created = await withTenantDb<any, TenantDB>(c, (trx) =>
    createProductCommand.execute(trx, {
      name: body.name,
      description: body.description ?? null,
      price: body.price,
      categoryId: body.categoryId ?? null,
      tag: body.tag ?? [],
    })
  );

  return c.json({ ok: true, data: { product: created } }, 201);
}