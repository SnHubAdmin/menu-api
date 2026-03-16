// src/infrastructure/http/controllers/auth/login.controller.ts
import type { Context } from "hono";
import type { Variables } from "../../types";
import { LoginBodySchema } from "@/application/dto/auth.dto";
import { AppError } from "@/shared/errors/app-error";
import { ok } from "@/shared/types/response";
import { assertTenantSchemaName } from "@/core/value-objects/tenant-schema-name";

export async function loginController(c: Context<{ Variables: Variables }>) {
  const tenant = c.get("tenant");
  if (!tenant) return c.json({ message: "Tenant required", code: "TENANT_REQUIRED" }, 400);

  // ✅ guardrail: impede schema suspeito mesmo se tenant vier malformado
  try {
    assertTenantSchemaName(tenant.schemaName);
  } catch {
    throw new AppError("Tenant schema invalid", 400, "TENANT_SCHEMA_INVALID");
  }

  const body = LoginBodySchema.parse(await c.req.json());
  const cmd = c.get("loginCommand");

  const result = await cmd.execute({
    tenantId: tenant.id,
    tenantSlug: tenant.slug,
    tenantSchema: tenant.schemaName,
    email: body.email,
    password: body.password,
  });

  return c.json(ok(result), 200);
}