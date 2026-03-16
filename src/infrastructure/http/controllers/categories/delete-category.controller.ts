// src/infrastructure/http/controllers/categories/delete-category.controller.ts
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CategoriesCommandsRepository } from "@/infrastructure/db/kysely/repositories/commands/category/categories.commands.repository";
import type { Context } from "hono";

export async function deleteCategoryController(c: Context) {
  const id = c.req.param("id");
  const repo = new CategoriesCommandsRepository();

  const ok = await withTenantDb<any, TenantDB>(c, async (trx) => repo.softDelete(trx, { id }));
  if (!ok) return c.json({ message: "Category not found" }, 404);
  return c.json({ ok: true });
}