// src/infrastructure/http/controllers/tenant/activate-tenant.controller.ts
import type { Context } from "hono";
import type { Variables } from "../../types";
import type { ActivateTenantCommand } from "@/core/use-cases/tenants/commands/activate-tenant.command";

export async function activateTenantController(c: Context<{ Variables: Variables }>) {
  const slug = c.req.param("slug");
  const cmd = c.get("activateTenantCommand") as ActivateTenantCommand;
  const tenant = await cmd.execute({ slug });
  return c.json({ tenant }, 200);
}