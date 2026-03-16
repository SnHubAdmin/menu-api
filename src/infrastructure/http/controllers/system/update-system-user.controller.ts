// src/infrastructure/http/controllers/system/update-system-user.controller.ts
import type { Context } from "hono";
import { z } from "zod";
import type { Variables } from "@/infrastructure/http/types";
import { AppError } from "@/shared/errors/app-error";

const StatusSchema = z.enum(["INACTIVE", "ACTIVE", "SUSPENDED"]);

const BodySchema = z
  .object({
    name: z.string().min(2).optional(),
    password: z.string().min(6).optional(),
    status: StatusSchema.optional(),
  })
  .refine((v) => Object.keys(v).length > 0, {
    message: "At least one field must be provided",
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

export async function updateSystemUserController(c: Context<{ Variables: Variables }>) {
  const id = c.req.param("id");
  const body = BodySchema.parse(await c.req.json());

  const updateSystemUserCommand = required(
    c.get("updateSystemUserCommand"),
    "updateSystemUserCommand"
  );

  const updated = await updateSystemUserCommand.execute({ id, ...body });
  return c.json(updated, 200);
}