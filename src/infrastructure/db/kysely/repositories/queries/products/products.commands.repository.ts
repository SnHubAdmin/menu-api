// src/infrastructure/db/kysely/repositories/queries/products/products.commands.repository.ts
import type { Transaction } from "kysely";
import type { TenantDB } from "../../../client/tenant-db";
import type { CreateProductInput } from "@/core/repositories/products/products.types";
import type { IProductsCommandsRepository } from "./interfaces/products.commands.repository.interface";

export class ProductsCommandsRepository implements IProductsCommandsRepository {
  async existsByName(trx: Transaction<TenantDB>, input: { name: string }) {
    const row = await trx
      .selectFrom("products")
      .select(["id"])
      .where("name", "ilike", input.name)
      .executeTakeFirst();

    return !!row;
  }

  async create(trx: Transaction<TenantDB>, input: CreateProductInput) {
    const now = new Date();

    const row = await trx
      .insertInto("products")
      .values({
        name: input.name,
        description: input.description ?? null,
        price: input.price,
        category_id: input.categoryId ?? null,
        tag: input.tag ?? [],
        is_active: true,
        updated_at: now,
      })
      .returning([
        "id",
        "name",
        "description",
        "price",
        "category_id",
        "tag",
        "is_active",
        "created_at",
        "updated_at",
      ])
      .executeTakeFirstOrThrow();

    // ✅ garante contrato do core: tag nunca null
    return {
      ...row,
      tag: row.tag ?? [],
    };
  }
}