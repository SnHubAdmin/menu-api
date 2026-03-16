import { z } from "zod";

export const SystemLoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const SystemLoginResponseSchema = z.object({
  accessToken: z.string(),
});

export const SystemUserStatusSchema = z.enum(["INACTIVE", "ACTIVE", "SUSPENDED"]);

export const SystemUserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  status: SystemUserStatusSchema,
  activatedAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const SystemUserCreateRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
});

export const SystemUserUpdateRequestSchema = z.object({
  name: z.string().min(2).optional(),
  password: z.string().min(6).optional(),
  status: SystemUserStatusSchema.optional(),
});