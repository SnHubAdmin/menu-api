// src/core/repositories/products/products.types.ts
export type CreateProductInput = {
  name: string;
  description?: string | null;
  price: string;
  categoryId?: string | null;
  tag?: string[];
};

export type ProductRow = {
  id: string;
  name: string;
  description: string | null;
  price: string;
  category_id: string | null;
  tag: string[];
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
};