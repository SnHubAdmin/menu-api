// src/infrastructure/db/kysely/repositories/commands/companies/companies.commands.repository.ts
import type { Transaction } from "kysely";
import type { TenantDB } from "../../../client/tenant-db";
import type { CreateCompanyInput, UpdateCompanyInput } from "@/application/dto/company.dto";

export class CompaniesCommandsRepository {
  async create(trx: Transaction<TenantDB>, input: CreateCompanyInput) {
    const now = new Date();

    const row = await trx
      .insertInto("companies")
      .values({
        name: input.name,
        cnpj: input.cnpj ?? null,
        cep: input.cep ?? null,
        address: input.address as any,
        contact: (input.contact ?? null) as any,
        primary: input.primary,
        extra: (input.extra ?? null) as any,
        is_active: true,
        updated_at: now,
      })
      .returning([
        "id",
        "name",
        "cnpj",
        "cep",
        "address",
        "contact",
        "primary",
        "extra",
        "is_active",
        "created_at",
        "updated_at",
      ])
      .executeTakeFirstOrThrow();

    return row;
  }

  async update(trx: Transaction<TenantDB>, input: UpdateCompanyInput) {
    const now = new Date();

    const row = await trx
      .updateTable("companies")
      .set({
        name: input.name,
        cnpj: input.cnpj ?? null,
        cep: input.cep ?? null,
        address: input.address as any,
        contact: (input.contact ?? null) as any,
        primary: input.primary,
        extra: (input.extra ?? null) as any,
        updated_at: now,
      })
      .where("id", "=", input.id)
      .returning([
        "id",
        "name",
        "cnpj",
        "cep",
        "address",
        "contact",
        "primary",
        "extra",
        "is_active",
        "created_at",
        "updated_at",
      ])
      .executeTakeFirst();

    return row ?? null;
  }

  async setActive(trx: Transaction<TenantDB>, input: { id: string; isActive: boolean }) {
    const now = new Date();

    const row = await trx
      .updateTable("companies")
      .set({ is_active: input.isActive, updated_at: now })
      .where("id", "=", input.id)
      .returning(["id", "is_active"])
      .executeTakeFirst();

    return row ?? null;
  }
}