// src/infrastructure/http/controllers/tenant/create-tenant.controller.ts
import type { Context } from "hono";
import type { Variables } from "../../types";
import { getDeps } from "../../di";
import { CreateTenantRequestSchema } from "@/application/dto/tenant.dto";

export async function createTenantController(c: Context<{ Variables: Variables }>) {
  const body = CreateTenantRequestSchema.parse(await c.req.json());
  const { createTenantCommand } = getDeps(c);

  const tenant = await createTenantCommand.execute({
    slug: body.slug,
    ownerEmail: body.ownerEmail,
    ownerContact: body.ownerContact,
  });

  return c.json({ ok: true, data: { tenant } }, 201);
}