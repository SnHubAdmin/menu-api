// src/infrastructure/db/kysely/repositories/queries/companies/companies.queries.repository.ts
import type { Transaction } from "kysely";
import type { TenantDB } from "../../../client/tenant-db";

export class CompaniesQueriesRepository {
  async getById(trx: Transaction<TenantDB>, id: string) {
    const row = await trx
      .selectFrom("companies as co")
      .leftJoinLateral(
        (eb) =>
          eb
            .selectFrom("company_logos as cl")
            .select(["cl.id as logo_id", "cl.url as logo_url", "cl.key as logo_key", "cl.is_primary as logo_is_primary"])
            .whereRef("cl.company_id", "=", "co.id")
            .where("cl.is_primary", "=", true)
            .orderBy("cl.created_at", "desc")
            .limit(1)
            .as("logo"),
        (join) => join.onTrue()
      )
      .select([
        "co.id",
        "co.name",
        "co.cnpj",
        "co.address",
        "co.primary",
        "co.extra",
        "co.cep",
"co.contact",
        "co.is_active",
        "co.created_at",
        "co.updated_at",
        "logo.logo_id",
        "logo.logo_url",
        "logo.logo_key",
        "logo.logo_is_primary",
      ])
      .where("co.id", "=", id)
      .executeTakeFirst();

    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      cnpj: row.cnpj,
      address: row.address ?? {},
      primary: row.primary,
      cep: row.cep,
    contact: row.contact ?? null,
      extra: row.extra ?? null,
      isActive: row.is_active,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      logo: row.logo_id
        ? { id: row.logo_id, url: row.logo_url, key: row.logo_key, is_primary: row.logo_is_primary }
        : null,
    };
  }

  // “empresa do tenant” (pega a primeira ativa)
  async getCurrent(trx: Transaction<TenantDB>) {
    const row = await trx
      .selectFrom("companies as co")
      .select(["co.id"])
      .where("co.is_active", "=", true)
      .orderBy("co.created_at", "asc")
      .limit(1)
      .executeTakeFirst();

    if (!row) return null;
    return this.getById(trx, row.id);
  }
}