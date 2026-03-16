// src/infrastructure/db/kysely/repositories/commands/category/categories.commands.repository.ts
import type { Transaction } from "kysely";
import type { TenantDB } from "../../../client/tenant-db";

export class CategoriesCommandsRepository {
  async create(trx: Transaction<TenantDB>, input: { name: string }) {
    const row = await trx
      .insertInto("categories")
      .values({ name: input.name, is_active: true })
      .returning(["id", "name", "is_active", "created_at"])
      .executeTakeFirstOrThrow();

    return row;
  }

  async update(trx: Transaction<TenantDB>, input: { id: string; name: string }) {
    const row = await trx
      .updateTable("categories")
      .set({ name: input.name })
      .where("id", "=", input.id)
      .returning(["id", "name", "is_active", "created_at"])
      .executeTakeFirst();

    return row ?? null;
  }

  async softDelete(trx: Transaction<TenantDB>, input: { id: string }) {
    const row = await trx
      .updateTable("categories")
      .set({ is_active: false })
      .where("id", "=", input.id)
      .returning(["id"])
      .executeTakeFirst();

    return !!row;
  }
}