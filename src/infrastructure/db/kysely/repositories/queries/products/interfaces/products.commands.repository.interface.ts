// src/core/repositories/products/interface/products.commands.repository.interface.ts

import type { CreateProductInput, ProductRow } from "@/core/repositories/products/products.types";

export interface IProductsCommandsRepository {
  existsByName(trx: unknown, input: { name: string }): Promise<boolean>;
  create(trx: unknown, input: CreateProductInput): Promise<ProductRow>;
}