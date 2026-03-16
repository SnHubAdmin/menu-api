// src/infrastructure/http/controllers/categories/update-category.controller.ts
import type { Context } from "hono";
import { z } from "zod";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { UpdateCategorySchema } from "@/application/dto/category.dto";
import { CategoriesCommandsRepository } from "@/infrastructure/db/kysely/repositories/commands/category/categories.commands.repository";
const ParamsSchema = z.object({ id: z.string().uuid() });

export async function updateCategoryController(c: Context) {
  const { id } = ParamsSchema.parse({ id: c.req.param("id") });
  const body = UpdateCategorySchema.parse(await c.req.json());

  const repo = new CategoriesCommandsRepository();
  const updated = await withTenantDb<any, TenantDB>(c, (trx) =>
    repo.update(trx, { id, name: body.name })
  );

  if (!updated) return c.json({ message: "Category not found" }, 404);
  return c.json({ category: updated });
}