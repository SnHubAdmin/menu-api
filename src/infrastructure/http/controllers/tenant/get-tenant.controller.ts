// src/infrastructure/http/controllers/tenant/get-tenant.controller.ts
import type { Context } from "hono";
import type { Variables } from "../../types";
import type { GetTenantBySlugQuery } from "@/core/use-cases/tenants/queries/get-tenant-by-slug.query";

export async function getTenantController(c: Context<{ Variables: Variables }>) {
  const slug = c.req.param("slug");
  const q = c.get("getTenantBySlugQuery") as GetTenantBySlugQuery;
  const tenant = await q.execute({ slug });
  return c.json({ tenant }, 200);
}