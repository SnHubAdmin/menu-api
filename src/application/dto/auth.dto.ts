// src/application/dto/auth.dto.ts
import { z } from "zod";

export const LoginBodySchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(6).max(200),
});

export type LoginBody = z.infer<typeof LoginBodySchema>;