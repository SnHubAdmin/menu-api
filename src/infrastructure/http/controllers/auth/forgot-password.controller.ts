// src/infrastructure/http/controllers/auth/forgot-password.controller.ts
import type { Context } from "hono";
import type { Variables } from "../../types";
import { z } from "zod";
import type { RequestPasswordResetCommand } from "@/core/use-cases/tenants/users/request-password-reset.command";

const BodySchema = z.object({ email: z.string().email() });

export async function forgotPasswordController(c: Context<{ Variables: Variables }>) {
  const tenant = c.get("tenant");
  if (!tenant) return c.json({ message: "Tenant required", code: "TENANT_REQUIRED" }, 400);

  const body = BodySchema.parse(await c.req.json());
  const cmd = c.get("requestPasswordResetCommand") as RequestPasswordResetCommand;

  const result = await cmd.execute({ tenantId: tenant.id, tenantSlug: tenant.slug, email: body.email });
  return c.json(result, 200);
}