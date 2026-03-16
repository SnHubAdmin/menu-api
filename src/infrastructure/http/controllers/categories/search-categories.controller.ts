// src/infrastructure/http/controllers/categories/search-categories.controller.ts
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CategoriesQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/category/categories.queries.repository";
import { buildListMeta, PaginationSchema, toOffset } from "@/shared/types/pagination";
import { okList } from "@/shared/types/response";
import type { Context } from "hono";
import { z } from "zod";

type SearchResult = Awaited<ReturnType<CategoriesQueriesRepository["search"]>>;

const QuerySchema = PaginationSchema.extend({
  q: z.string().optional(),
  includeInactive: z.coerce.boolean().default(false),
  orderBy: z.enum(["created_at", "name"]).default("name"),
  dir: z.enum(["asc", "desc"]).default("asc"),
});

export async function searchCategoriesController(c: Context) {
  const qp = QuerySchema.parse(c.req.query());
  const repo = new CategoriesQueriesRepository();

const { items, total }: any = await withTenantDb<SearchResult, TenantDB>(c, (trx) =>
  repo.search(trx, {
    offset: toOffset(qp),
    limit: qp.limit,
    q: qp.q,
    includeInactive: qp.includeInactive,
    orderBy: qp.orderBy,
    dir: qp.dir,
  })
);
  return c.json(
    okList({
      items,
      meta: buildListMeta({ page: qp.page, limit: qp.limit, total }),
    })
  );
}