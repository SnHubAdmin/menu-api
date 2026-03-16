import { Hono } from "hono";
import { ZodError } from "zod";
import { AppError } from "@/shared/errors/app-error";

type AppErrorLike = {
  message: string;
  status: number;
  code: string;
};

function isAppErrorLike(err: unknown): err is AppErrorLike {
  if (!err || typeof err !== "object") return false;
  const e = err as Record<string, unknown>;
  return (
    typeof e.message === "string" &&
    typeof e.status === "number" &&
    typeof e.code === "string"
  );
}

function safeKeys(err: unknown) {
  if (!err || typeof err !== "object") return [];
  try {
    return Object.keys(err as any);
  } catch {
    return [];
  }
}

export function withTestErrorBoundary<T extends object>(app: Hono<T>) {
  app.onError((err, c) => {
    if (err instanceof AppError) {
      return c.json({ message: err.message, code: err.code }, err.status as any);
    }

    if (isAppErrorLike(err)) {
      return c.json({ message: err.message, code: err.code }, err.status as any);
    }

    if (err instanceof ZodError) {
      return c.json(
        { message: "Validation error", code: "VALIDATION_ERROR", issues: err.issues },
        400
      );
    }

    // ✅ DEBUG: devolve detalhes do erro real (só em testes)
    const anyErr = err as any;

    return c.json(
      {
        message: anyErr?.message ?? "Internal Server Error",
        name: anyErr?.name,
        code: anyErr?.code,
        status: anyErr?.status,
        keys: safeKeys(err),
        stack: typeof anyErr?.stack === "string" ? anyErr.stack : undefined,
      },
      500
    );
  });

  return app;
}