// src/infrastructure/http/controllers/categories/create-category.controller.ts
import type { Context } from "hono";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CreateCategorySchema } from "@/application/dto/category.dto";
import { CategoriesCommandsRepository } from "@/infrastructure/db/kysely/repositories/commands/category/categories.commands.repository";

export async function createCategoryController(c: Context) {
  const body = CreateCategorySchema.parse(await c.req.json());
  const repo = new CategoriesCommandsRepository();

  const created = await withTenantDb<any, TenantDB>(c, (trx) =>
    repo.create(trx, { name: body.name })
  );

  return c.json({ category: created }, 201);
}