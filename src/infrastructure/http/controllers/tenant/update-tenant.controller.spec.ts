// src/infrastructure/http/controllers/tenant/update-tenant.controller.spec.ts
import { describe, expect, it } from "bun:test";
import { Hono } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { systemAuthMiddleware } from "@/application/middlewares/system-auth.middleware";
import { updateTenantController } from "./update-tenant.controller";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";
import { signSystemToken } from "@/infrastructure/services/auth/system-jwt";

process.env.SYSTEM_JWT_SECRET =
  process.env.SYSTEM_JWT_SECRET 
process.env.SYSTEM_JWT_ISSUER = process.env.SYSTEM_JWT_ISSUER || "cardapio-online-system";
process.env.SYSTEM_JWT_AUDIENCE = process.env.SYSTEM_JWT_AUDIENCE || "cardapio-online-admin";

describe("updateTenantController (system)", () => {
  it("401 without system token", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.use("/system/*", systemAuthMiddleware);
    app.patch("/system/tenants/:slug", updateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria", { method: "PATCH" });

    expect(res.status).toBe(401);
    const body = (await res.json()) as { code?: string };
    expect(body.code).toBe("SYSTEM_UNAUTHORIZED");
  });

  it("401 with invalid token", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.use("/system/*", systemAuthMiddleware);
    app.patch("/system/tenants/:slug", updateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria", {
      method: "PATCH",
      headers: { Authorization: "Bearer invalid.token.here" },
    });

    expect(res.status).toBe(401);
  });

  it("403 when role is not system_admin", async () => {
    const token = await signSystemToken({ sub: "sys", role: "viewer" });

    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.use("/system/*", systemAuthMiddleware);
    app.patch("/system/tenants/:slug", updateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria", {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ isActive: false }),
    });

    expect(res.status).toBe(403);
    const body = (await res.json()) as { code?: string };
    expect(body.code).toBe("SYSTEM_FORBIDDEN");
  });

  it("400 when body is invalid (Zod)", async () => {
    const token = await signSystemToken({ sub: "sys", role: "system_admin" });

    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.use("/system/*", async (c, next) => {
      // command não deve ser chamado nesse caso
      c.set("updateTenantCommand", { execute: async () => ({}) } as any);
      await next();
    });
    app.use("/system/*", systemAuthMiddleware);
    app.patch("/system/tenants/:slug", updateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria", {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ isActive: "nope" }),
    });

    expect(res.status).toBe(400);
    const body = (await res.json()) as { code?: string };
    expect(body.code).toBe("VALIDATION_ERROR");
  });

  it("400 when trying to activate via update (business rule)", async () => {
    const token = await signSystemToken({ sub: "sys", role: "system_admin" });

    const calls: any[] = [];
    const fakeCmd = { execute: async (input: any) => (calls.push(input), {}) };

    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.use("/system/*", async (c, next) => {
      c.set("updateTenantCommand", fakeCmd as any);
      await next();
    });
    app.use("/system/*", systemAuthMiddleware);
    app.patch("/system/tenants/:slug", updateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria", {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ isActive: true }),
    });

    expect(res.status).toBe(400);
    expect(calls.length).toBe(0); // ✅ regra: nem chama use-case
  });

  it("200 when deactivating tenant and calls command with isActive=false", async () => {
    const token = await signSystemToken({ sub: "sys", role: "system_admin" });

    const calls: any[] = [];
    const fakeCmd = {
      execute: async (input: any) => {
        calls.push(input);
        return {
          id: "t1",
          slug: input.slug,
          schemaName: "tenant_ju_marmataria",
          isActive: false,
          createdAt: new Date(),
        };
      },
    };

    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.use("/system/*", async (c, next) => {
      c.set("updateTenantCommand", fakeCmd as any);
      await next();
    });
    app.use("/system/*", systemAuthMiddleware);
    app.patch("/system/tenants/:slug", updateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria", {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ isActive: false }),
    });

    expect(res.status).toBe(200);
    expect(calls.length).toBe(1);
    expect(calls[0]).toEqual({ slug: "ju-marmataria", isActive: false });
  });

  it("200 when body is empty and calls command with isActive=undefined (idempotent read/update)", async () => {
    const token = await signSystemToken({ sub: "sys", role: "system_admin" });

    const calls: any[] = [];
    const fakeCmd = {
      execute: async (input: any) => {
        calls.push(input);
        return {
          id: "t1",
          slug: input.slug,
          schemaName: "tenant_ju_marmataria",
          isActive: true,
          createdAt: new Date(),
        };
      },
    };

    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.use("/system/*", async (c, next) => {
      c.set("updateTenantCommand", fakeCmd as any);
      await next();
    });
    app.use("/system/*", systemAuthMiddleware);
    app.patch("/system/tenants/:slug", updateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria", {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({}),
    });

    expect(res.status).toBe(200);
    expect(calls.length).toBe(1);
    expect(calls[0]).toEqual({ slug: "ju-marmataria", isActive: undefined });
  });
});