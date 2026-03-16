// src/application/middlewares/tenant.middleware.ts
import { assertTenantSchemaName } from "@/core/value-objects/tenant-schema-name";
import type { MiddlewareHandler } from "hono";
import { sql } from "kysely";

function extractTenantSlug(host: string): string | null {
  // Ex: maria.localhost:3000 -> "maria"
  const cleanHost = host.split(":")[0]?.toLowerCase();
  const parts = cleanHost?.split(".");
  if (parts && parts.length < 2) return null;
  const subdomain = parts![0];
  if (!subdomain || subdomain === "www") return null;
  return subdomain;
}

export const tenantMiddleware: MiddlewareHandler = async (c, next) => {
  const host = c.req.header("host") ?? "";
  const tenantSlug = c.req.header("x-tenant") ?? extractTenantSlug(host) ?? null;

  if (!tenantSlug) {
    c.set("tenant", null);
    return next();
  }

  const publicDb = c.get("publicDb") as any;
  if (!publicDb) return c.json({ message: "Database not initialized" }, 500);

  try {
    // ✅ sanity: prova que o DB responde e qual database está conectado
    const ping = await sql<{ db: string }>`select current_database() as db`.execute(publicDb);
    c.set("dbName", ping.rows[0]?.db); // opcional

    const tenant = await publicDb
      .selectFrom("tenants")
      .select(["id", "slug", "schema_name", "is_active"])
      .where("slug", "=", tenantSlug)
      .executeTakeFirst();

    if (!tenant || !tenant.is_active) {
      return c.json({ message: "Empresa não encontrada ou inativa" }, 404);
    }

    const schemaName = assertTenantSchemaName(tenant.schema_name);

    c.set("tenant", { id: tenant.id, slug: tenant.slug, schemaName });
    return next();
  } catch (err: any) {
    // ✅ retorna algo útil enquanto debuga
    console.error("TENANT_MIDDLEWARE_ERROR:", err?.message, err?.stack);
    return c.json(
      { message: "Tenant middleware failed", detail: err?.message ?? "unknown" },
      500
    );
  }
};