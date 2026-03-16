// src/infrastructure/config/drizzle-env.ts
import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.string().min(1),
  PG_SSL: z.string().optional(), // "true" | "false"
});

const parsed = schema.parse(process.env);

export const drizzleEnv = {
  DATABASE_URL: parsed.DATABASE_URL,
  PG_SSL: parsed.PG_SSL === "true",
} as const;