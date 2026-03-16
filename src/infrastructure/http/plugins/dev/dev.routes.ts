// src/infrastructure/http/plugins/dev.routes.ts
import { Hono } from "hono";
import type { Variables } from "../../types";
import { bootstrapAdminController } from "../../controllers/auth/bootstrap-admin.controller";
import { rateLimit } from "../../middlewares/rate-limit.middleware";
import { r2PingController } from "../../controllers/dev/r2-ping.controller";
import { env } from "@/infrastructure/config/env";
import { swaggerRoutes } from "./swagger.routes";

export function devRoutes() {
  const r = new Hono<{ Variables: Variables }>();
  // ✅ DEV only
  if (env.NODE_ENV === "development") {
    r.route("/", swaggerRoutes());
  }
  r.post(
    "/tenants/:slug/bootstrap-admin",
    rateLimit({ windowMs: 60_000, max: 5, keyPrefix: "bootstrap-admin" }),
    bootstrapAdminController
  );
  r.get("/dev/r2/ping", r2PingController);
  // opcional
  r.post("/dev/r2/ping", r2PingController);
  return r;
}