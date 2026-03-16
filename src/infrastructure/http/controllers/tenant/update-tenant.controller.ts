// src/infrastructure/http/controllers/tenant/update-tenant.controller.ts
import type { Context } from "hono";
import { z } from "zod";
import type { Variables } from "../../types";
import type { UpdateTenantCommand } from "@/core/use-cases/tenants/commands/update-tenant.command";

const BodySchema = z.object({
  isActive: z.boolean().optional(),
});

export async function updateTenantController(c: Context<{ Variables: Variables }>) {
  const slug = c.req.param("slug");
  const body = BodySchema.parse(await c.req.json());

  // regra: ativar só via /activate
  if (body.isActive === true) {
    return c.json(
      { message: "Use /tenants/:slug/activate to activate", code: "TENANT_ACTIVATE_ROUTE_REQUIRED" },
      400
    );
  }

  const cmd = c.get("updateTenantCommand") as UpdateTenantCommand;
  const tenant = await cmd.execute({ slug, isActive: body.isActive });

  return c.json({ tenant }, 200);
}