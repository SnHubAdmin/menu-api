// src/shared/http/pagination.ts
import { z } from "zod";

export const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type Pagination = z.infer<typeof PaginationSchema>;

export function toOffset(p: Pagination) {
  return (p.page - 1) * p.limit;
}

export function buildListMeta(input: { page: number; limit: number; total: number }) {
  const hasNext = input.page * input.limit < input.total;
  return { ...input, hasNext };
}