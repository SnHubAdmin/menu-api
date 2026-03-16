// src/core/repositories/categories/categories.queries.repository.interface.ts
export interface ICategoriesQueriesRepository {
  getById(trx: unknown, id: string): Promise<{ id: string; is_active: boolean } | undefined>;
}