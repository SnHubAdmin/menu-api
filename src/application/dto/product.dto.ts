// src/application/dto/product.dto.ts
import { z } from "zod";

export const PriceSchema = z.string().regex(/^\d+(\.\d{1,2})?$/); // "12.50"

export const TagsSchema = z
  .array(z.string().trim().min(1).max(40))
  .max(20)
  .default([])
  .transform((tags) => Array.from(new Set(tags.map((t) => t.toLowerCase()))));

export const CreateProductSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(2000).optional(),
  price: PriceSchema,
  categoryId: z.string().uuid().nullable().optional(),
  tag: TagsSchema.optional(),
});

export const UpdateProductSchema = CreateProductSchema;

export type CreateProductInput = z.infer<typeof CreateProductSchema>;
export type UpdateProductInput = z.infer<typeof UpdateProductSchema> & { id: string };