// src/infrastructure/http/plugins/system.routes.ts
import { Hono } from "hono";
import type { Variables } from "../types";
import { systemAuthMiddleware } from "@/application/middlewares/system-auth.middleware";
import { activateTenantController } from "@/infrastructure/http/controllers/tenant/activate-tenant.controller";
import { updateTenantController } from "@/infrastructure/http/controllers/tenant/update-tenant.controller";
import { getTenantController } from "@/infrastructure/http/controllers/tenant/get-tenant.controller";
import { loginSystemController } from "../controllers/system/login-system.controller";
import { createSystemUserController, getSystemUserController, listSystemUsersController, updateSystemUserController } from "../controllers/system";
import { setTenantStatusController } from "../controllers/tenant/set-tenant-status.controller";


export function systemRoutes() {
  const r = new Hono<{ Variables: Variables }>();

  // ✅ Públicos (sem system auth)
  r.post("/tenants/login", loginSystemController);
  r.post("/tenants/users", createSystemUserController);

  // ✅ Protegidos (backoffice)
  r.use("*", systemAuthMiddleware);

  // tenants management
  r.get("/tenants/:slug", getTenantController);
  r.post("/tenants/:slug/activate", activateTenantController);
  r.patch("/tenants/:slug", updateTenantController);

  // system users management
  r.get("/tenants/users", listSystemUsersController);
  r.get("/tenants/users/:id", getSystemUserController);
  r.put("/tenants/users/:id", updateSystemUserController);

  r.patch("/tenants/:slug/status", setTenantStatusController);

  return r;
}