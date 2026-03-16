// src/infrastructure/db/kysely/repositories/queries/products/products.queries.repository.ts
import type { Transaction } from "kysely";
import type { TenantDB } from "../../../client/tenant-db";

export class ProductsQueriesRepository {
  async list(
    trx: Transaction<TenantDB>,
    input: {
      page: number;
      limit: number;
      query?: string;
      categoryId?: string;
      includeInactive?: boolean;
      orderBy?: "created_at" | "name" | "price";
      dir?: "asc" | "desc";
    }
  ) {
    const offset = (input.page - 1) * input.limit;

    let q = trx
      .selectFrom("products as p")
      .leftJoin("categories as c", "c.id", "p.category_id")
      // ✅ LATERAL: pega 1 imagem primária por produto
      .leftJoinLateral(
        (eb) =>
          eb
            .selectFrom("product_images as pi")
            .select(["pi.id as image_id", "pi.url as image_url", "pi.key as image_key", "pi.is_primary as image_is_primary"])
            .whereRef("pi.product_id", "=", "p.id")
            .where("pi.is_primary", "=", true)
            .orderBy("pi.created_at", "desc")
            .limit(1)
            .as("img"),
        (join) => join.onTrue()
      )
      .select([
        "p.id",
        "p.name",
        "p.description",
        "p.tag",
        "p.price",
        "p.is_active",
        "p.created_at",
        "p.updated_at",
        "p.category_id",
        "c.name as category_name",

        // ✅ campos imagem (podem vir null)
        "img.image_id",
        "img.image_url",
        "img.image_key",
        "img.image_is_primary",
      ]);

    if (!input.includeInactive) q = q.where("p.is_active", "=", true);
    if (input.categoryId) q = q.where("p.category_id", "=", input.categoryId);
    if (input.query) q = q.where("p.name", "ilike", `%${input.query}%`);

    const orderBy = input.orderBy ?? "created_at";
    const dir = input.dir ?? "desc";

    const items = await q.orderBy(`p.${orderBy}` as any, dir).limit(input.limit).offset(offset).execute();

    let cq = trx.selectFrom("products as p").select(({ fn }) => fn.countAll<number>().as("count"));
    if (!input.includeInactive) cq = cq.where("p.is_active", "=", true);
    if (input.categoryId) cq = cq.where("p.category_id", "=", input.categoryId);
    if (input.query) cq = cq.where("p.name", "ilike", `%${input.query}%`);
    const countRow = await cq.executeTakeFirst();
    const total = Number(countRow?.count ?? 0);

    // ✅ normaliza imagem para o shape { image: {...} | null }
    const normalized = items.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      tags: p.tag ?? [],
      price: p.price,
      isActive: p.is_active,
      createdAt: p.created_at,
      updatedAt: p.updated_at,
      category: p.category_id
        ? { id: p.category_id, name: (p as any).category_name ?? null }
        : null,
      image: p.image_id
        ? {
            id: p.image_id,
            url: p.image_url,
            key: p.image_key,
            is_primary: p.image_is_primary,
          }
        : null,
    }));

    return { items: normalized, page: input.page, limit: input.limit, total };
  }

  async getById(trx: Transaction<TenantDB>, productId: string) {
    const row = await trx
      .selectFrom("products as p")
      .leftJoin("categories as c", "c.id", "p.category_id")
      .leftJoinLateral(
        (eb) =>
          eb
            .selectFrom("product_images as pi")
            .select(["pi.id as image_id", "pi.url as image_url", "pi.key as image_key", "pi.is_primary as image_is_primary"])
            .whereRef("pi.product_id", "=", "p.id")
            .where("pi.is_primary", "=", true)
            .orderBy("pi.created_at", "desc")
            .limit(1)
            .as("img"),
        (join) => join.onTrue()
      )
      .select([
        "p.id",
        "p.name",
        "p.description",
        "p.tag",
        "p.price",
        "p.is_active",
        "p.created_at",
        "p.updated_at",
        "p.category_id",
        "c.name as category_name",
        "img.image_id",
        "img.image_url",
        "img.image_key",
        "img.image_is_primary",
      ])
      .where("p.id", "=", productId)
      .executeTakeFirst();

    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      description: row.description,
      tags: row.tag ?? [],
      price: row.price,
      isActive: row.is_active,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      category: row.category_id ? { id: row.category_id, name: (row as any).category_name ?? null } : null,
      image: row.image_id
        ? { id: row.image_id, url: row.image_url, key: row.image_key, is_primary: row.image_is_primary }
        : null,
    };
  }
}