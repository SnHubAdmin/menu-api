// src/infrastructure/http/controllers/bootstrap-admin.controller.ts
import type { BootstrapTenantAdminCommand } from "@/core/use-cases/tenants/commands/bootstrap-tenant-admin.command";
import type { Context } from "hono";
import type { Variables } from "../../types";
import { env } from "@/infrastructure/config/env";

export async function bootstrapAdminController(c: Context<{ Variables: Variables }>) {
  if (env.NODE_ENV !== "development") {
    return c.json({ message: "Not Found" }, 404);
  }

  const slug = c.req.param("slug");
  const body = await c.req.json();

  const cmd = c.get("bootstrapTenantAdminCommand") as BootstrapTenantAdminCommand;
  const user = await cmd.execute({ slug, ...body });

  return c.json({ user }, 201);
}