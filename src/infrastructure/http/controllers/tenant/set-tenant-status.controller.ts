// src/infrastructure/http/controllers/tenant/set-tenant-status.controller.ts
import type { Context } from "hono";
import type { Variables } from "../../types";
import { SetTenantStatusSchema } from "@/application/dto/system-tenant.dto";
import { getDeps } from "../../di";

export async function setTenantStatusController(c: Context<{ Variables: Variables }>) {
  const slug = c.req.param("slug");
  const body = SetTenantStatusSchema.parse(await c.req.json());

  const { setTenantStatusCommand } = getDeps(c);
  const tenant = await setTenantStatusCommand.execute({ slug, isActive: body.isActive });

  return c.json({ ok: true, data: { tenant } }, 200);
}