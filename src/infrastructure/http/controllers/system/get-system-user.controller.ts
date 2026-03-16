// src/infrastructure/http/controllers/system/get-system-user.controller.ts
import type { Context } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { AppError } from "@/shared/errors/app-error";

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

export async function getSystemUserController(c: Context<{ Variables: Variables }>) {
  const id = c.req.param("id");

  const getSystemUserByIdQuery = required(
    c.get("getSystemUserByIdQuery"),
    "getSystemUserByIdQuery"
  );

  const user = await getSystemUserByIdQuery.execute({ id });
  return c.json(user, 200);
}