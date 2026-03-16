// src/infrastructure/http/controllers/system/login-system.controller.ts
import type { Context } from "hono";
import { z } from "zod";
import type { Variables } from "@/infrastructure/http/types";
import { AppError } from "@/shared/errors/app-error";

const BodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

function required<T>(value: T | undefined | null, key: string): T {
  if (value === undefined || value === null) {
    throw new AppError(
      `Missing dependency in request context: ${key}`,
      500,
      "DI_MISSING_DEPENDENCY"
    );
  }
  return value;
}

export async function loginSystemController(c: Context<{ Variables: Variables }>) {
  const body = BodySchema.parse(await c.req.json());

  const systemLoginCommand = required(c.get("systemLoginCommand"), "systemLoginCommand");
  const result = await systemLoginCommand.execute(body);

  return c.json(result, 200);
}