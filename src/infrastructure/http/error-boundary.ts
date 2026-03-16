import type { Context } from "hono";
import { AppError } from "@/shared/errors/app-error";
import { z } from "zod";
import { logger } from "@/infrastructure/logger/pino";
import { mapPgErrorToAppError } from "@/shared/errors/pg";

export function httpErrorBoundary(err: unknown, c: Context) {
  const requestId = (() => {
    try {
      return c.get("requestId");
    } catch {
      return "unknown";
    }
  })();

  if (err instanceof z.ZodError) {
    logger.warn({ requestId, issues: err.issues }, "Validation error");
    return c.json(
      { ok: false, message: "Validation error", code: "VALIDATION_ERROR", issues: err.issues },
      400
    );
  }

  const pgMapped = mapPgErrorToAppError(err);
  if (pgMapped) {
    logger.warn(
      { requestId, code: pgMapped.code, status: pgMapped.status, message: pgMapped.message },
      "Handled pg error"
    );
    return c.json({ ok: false, message: pgMapped.message, code: pgMapped.code }, pgMapped.status as any);
  }

  if (err instanceof AppError) {
    logger.warn(
      { requestId, code: err.code, status: err.status, message: err.message },
      "Handled error"
    );
    return c.json({ ok: false, message: err.message, code: err.code }, err.status as any);
  }

  logger.error(
    { requestId, err: { message: (err as any)?.message, stack: (err as any)?.stack } },
    "Unhandled error"
  );
  return c.json({ ok: false, message: "Internal Server Error", code: "INTERNAL_ERROR" }, 500);
}