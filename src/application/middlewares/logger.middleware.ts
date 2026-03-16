// src/infrastructure/http/middlewares/logger.middleware.ts
import type { MiddlewareHandler } from "hono";
import { logger } from "../../infrastructure/logger/pino";

export const httpLoggerMiddleware: MiddlewareHandler = async (c, next) => {
  const requestId = c.get("requestId");
  const method = c.req.method;
  const path = c.req.path;

  logger.info({ requestId, method, path }, "→ request");

  try {
    await next();
    const status = c.res.status;
    const ms = c.get("responseTimeMs");
    logger.info({ requestId, status, ms, method, path }, "← response");
  } catch (err) {
    logger.error({ requestId, err, method, path }, "✖ error");
    throw err;
  }
};