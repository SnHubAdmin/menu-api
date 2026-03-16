// src/application/dto/category.dto.ts
import { z } from "zod";

export const CreateCategorySchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(2000).optional(),
});

export const UpdateCategorySchema = CreateCategorySchema;

export type CreateCategoryInput = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof UpdateCategorySchema> & { id: string };