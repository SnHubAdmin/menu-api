// src/infrastructure/http/controllers/system/list-system-users.controller.ts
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

export async function listSystemUsersController(c: Context<{ Variables: Variables }>) {
  const listSystemUsersQuery = required(c.get("listSystemUsersQuery"), "listSystemUsersQuery");
  const list = await listSystemUsersQuery.execute();
  return c.json(list, 200);
}