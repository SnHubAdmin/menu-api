// src/infrastructure/db/kysely/repositories/queries/categories.queries.repository.ts
import type { Transaction } from "kysely";
import type { TenantDB } from "../../../client/tenant-db";
import type { ICategoriesQueriesRepository } from "./interfaces/categories.queries.repository.interface";

export class CategoriesQueriesRepository  implements ICategoriesQueriesRepository {
async search(
    trx: Transaction<TenantDB>,
    input: {
      offset: number;
      limit: number;
      q?: string;
      includeInactive?: boolean;
      orderBy?: "created_at" | "name";
      dir?: "asc" | "desc";
    }
  ): Promise<{ items: Array<{ id: string; name: string; is_active: boolean; created_at: Date }>; total: number }> {
    let q = trx.selectFrom("categories").select(["id", "name", "is_active", "created_at"]);

    if (!input.includeInactive) q = q.where("is_active", "=", true);
    if (input.q) q = q.where("name", "ilike", `%${input.q}%`);

    const items = await q
      .orderBy(input.orderBy ?? "name", input.dir ?? "asc")
      .limit(input.limit)
      .offset(input.offset)
      .execute();

    let cq = trx.selectFrom("categories").select(({ fn }) => fn.countAll<number>().as("count"));
    if (!input.includeInactive) cq = cq.where("is_active", "=", true);
    if (input.q) cq = cq.where("name", "ilike", `%${input.q}%`);

    const totalRow = await cq.executeTakeFirst();
    const total = Number(totalRow?.count ?? 0);

    return { items, total };
  }

  async getById(trx: Transaction<TenantDB>, id: string) {
    return trx
      .selectFrom("categories")
      .select(["id", "name", "is_active", "created_at"])
      .where("id", "=", id)
      .executeTakeFirst();
  }
    async list(trx: Transaction<TenantDB>, input: { includeInactive?: boolean }) {
    let q = trx.selectFrom("categories").select(["id", "name", "is_active", "created_at"]);
    if (!input.includeInactive) q = q.where("is_active", "=", true);
    return q.orderBy("name", "asc").execute();
  }

    async existsByName(trx: Transaction<TenantDB>, input: { name: string }) {
    const row = await trx
      .selectFrom("categories")
      .select(["id"])
      .where("name", "ilike", input.name) // ilike = case-insensitive
      .where("is_active", "=", true)
      .executeTakeFirst();

    return !!row;
  }
}