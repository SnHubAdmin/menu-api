// src/infrastructure/http/plugins/public.routes.ts
import { Hono } from "hono";
import type { Variables } from "../types";
import { env } from "../../config/env";

import {
  createTenantController,
  debugTenantController,
} from "../controllers/tenant";

import { getTenantController } from "../controllers/tenant/get-tenant.controller";

export function publicRoutes() {
  const r = new Hono<{ Variables: Variables }>();

  r.get("/health", (c) => c.json({ ok: true, env: env.NODE_ENV }, 200));
  r.get("/debug/tenant", debugTenantController);

  // Tenants
  r.post("/tenants", createTenantController);
  r.get("/tenants/:slug", getTenantController);

  return r;
}