// src/application/dto/tenant.dto.ts
import { z } from "zod";

const SlugSchema = z
  .string()
  .trim()
  .min(3)
  .max(40)
  .regex(/^[a-z0-9-]+$/, "slug must be lowercase letters, numbers and hyphen")
  .refine((s) => !s.startsWith("-") && !s.endsWith("-"), "slug cannot start or end with '-'")
  .transform((s) => s.toLowerCase());

export const CreateTenantRequestSchema = z.object({
  slug: SlugSchema,
  ownerEmail: z.string().trim().toLowerCase().email(),
  ownerContact: z.string().trim().min(8).max(40),
});

export type CreateTenantRequestDTO = z.infer<typeof CreateTenantRequestSchema>;

// mantém BootstrapAdminRequestSchema como está
export const BootstrapAdminRequestSchema = z.object({
  slug: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8).max(200),
  name: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  phoneNumber: z.string().max(30).optional(),
  fotoPerfil: z.string().url().optional(),
});
export type BootstrapAdminRequestDTO = z.infer<typeof BootstrapAdminRequestSchema>;