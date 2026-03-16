// src/infrastructure/http/middlewares/rate-limit.middleware.ts
import type { MiddlewareHandler } from "hono";

type Entry = { count: number; resetAt: number };
const bucket = new Map<string, Entry>();

export function rateLimit(options: { windowMs: number; max: number; keyPrefix: string }): MiddlewareHandler {
  return async (c, next) => {
    const ip = c.req.header("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const key = `${options.keyPrefix}:${ip}`;

    const now = Date.now();
    const entry = bucket.get(key);

    if (!entry || entry.resetAt <= now) {
      bucket.set(key, { count: 1, resetAt: now + options.windowMs });
      return next();
    }

    entry.count += 1;

    if (entry.count > options.max) {
      return c.json({ message: "Too Many Requests", code: "RATE_LIMIT" }, 429);
    }

    return next();
  };
}