// src/infrastructure/http/controllers/products/set-product-active.controller.ts
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { ProductsCommandsRepository } from "@/infrastructure/db/kysely/repositories/queries/products/products.commands.repository";
import type { Context } from "hono";
import { z } from "zod";


const BodySchema = z.object({ isActive: z.boolean() });

export async function setProductActiveController(c: Context) {
  const id = c.req.param("id");
  const body = BodySchema.parse(await c.req.json());

  const repo = new ProductsCommandsRepository();
  const updated = await withTenantDb<any, TenantDB>(c, async (trx) =>
    repo.setActive(trx, { id, isActive: body.isActive })
  );

  if (!updated) return c.json({ message: "Product not found" }, 404);
  return c.json({ product: updated });
}