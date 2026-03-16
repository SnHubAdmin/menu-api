// src/core/use-cases/products/commands/create-product.command.ts
import { AppError } from "@/shared/errors/app-error";
import type { CreateProductInput, ProductRow } from "@/core/repositories/products/products.types";
import type { IProductsCommandsRepository } from "@/infrastructure/db/kysely/repositories/queries/products/interfaces/products.commands.repository.interface";
import type { ICategoriesQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/category/interfaces/categories.queries.repository.interface";

type PgErr = { code?: string };

function normalizeName(name: string) {
  return name.trim();
}

export class CreateProductCommand {
  constructor(
    private readonly productsRepo: IProductsCommandsRepository,
    private readonly categoriesRepo: ICategoriesQueriesRepository
  ) {}

  async execute(trx: unknown, input: CreateProductInput): Promise<ProductRow> {
    const name = normalizeName(input.name);

    const exists = await this.productsRepo.existsByName(trx, { name });
    if (exists) {
      throw new AppError("Produto já cadastrado", 409, "PRODUCT_ALREADY_EXISTS");
    }

    const categoryId = input.categoryId ?? null;
    if (categoryId) {
      const cat = await this.categoriesRepo.getById(trx, categoryId);
      if (!cat || cat.is_active !== true) {
        throw new AppError("Categoria não encontrada", 404, "CATEGORY_NOT_FOUND");
      }
    }

    try {
      return await this.productsRepo.create(trx, { ...input, name, categoryId });
    } catch (err: any) {
      const e = err as PgErr;

      if (e?.code === "23505") {
        throw new AppError("Produto já cadastrado", 409, "PRODUCT_ALREADY_EXISTS");
      }

      if (e?.code === "23503") {
        throw new AppError("Categoria não encontrada", 404, "CATEGORY_NOT_FOUND");
      }

      throw err;
    }
  }
}