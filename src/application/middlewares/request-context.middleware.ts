// src/application/middlewares/request-context.middleware.ts
import type { MiddlewareHandler } from "hono";
import { randomUUID } from "crypto";

export const requestContextMiddleware: MiddlewareHandler = async (c, next) => {
  const requestId = randomUUID();
  const start = performance.now();

  c.set("requestId", requestId);

  try {
    await next();
  } finally {
    const ms = Math.round(performance.now() - start);
    c.header("x-request-id", requestId);
    c.set("responseTimeMs", ms);
  }
};