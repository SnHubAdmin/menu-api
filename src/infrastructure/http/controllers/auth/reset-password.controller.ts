// src/infrastructure/http/controllers/auth/reset-password.controller.ts
import type { Context } from "hono";
import type { Variables } from "../../types";
import { z } from "zod";
import type { ResetPasswordCommand } from "@/core/use-cases/tenants/users/reset-password.command";

const BodySchema = z.object({
  token: z.string().min(20),
  newPassword: z.string().min(8).max(200),
});

export async function resetPasswordController(c: Context<{ Variables: Variables }>) {
  const tenant = c.get("tenant");
  if (!tenant) return c.json({ message: "Tenant required", code: "TENANT_REQUIRED" }, 400);

  const body = BodySchema.parse(await c.req.json());
  const cmd = c.get("resetPasswordCommand") as ResetPasswordCommand;

  const result = await cmd.execute({
    tenantId: tenant.id,
    token: body.token,
    newPassword: body.newPassword,
  });

  return c.json(result, 200);
}