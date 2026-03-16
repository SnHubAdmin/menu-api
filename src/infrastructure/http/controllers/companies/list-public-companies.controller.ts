// src/infrastructure/http/controllers/companies/list-public-companies.controller.ts
import type { Context } from "hono";

export async function listPublicCompaniesController(c: Context) {
  const publicDb = c.get("publicDb") as any; // seu publicDb (Kysely) já está no context no server.ts

  // Ajuste os campos conforme seu schema public.tenants
  const items = await publicDb
    .selectFrom("tenants")
    .select([
      "id",
      "name",
      "slug",
      "schema_name",
      "is_active",
      "created_at",
      "updated_at",
    ])
    .where("is_active", "=", true)
    .orderBy("created_at", "desc")
    .execute();

  // Retorna em formato “directory”
  return c.json({
    items: items.map((t: any) => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
      schemaName: t.schema_name,
      isActive: t.is_active,
      createdAt: t.created_at,
      updatedAt: t.updated_at,
      // útil pro frontend montar o link:
      host: `${t.slug}.localhost:3000`,
      url: `http://${t.slug}.localhost:3000`,
    })),
  });
}