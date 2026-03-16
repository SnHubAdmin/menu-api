// src/infrastructure/http/controllers/tenant/activate-tenant.controller.spec.ts
import { describe, expect, it } from "bun:test";
import { Hono } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { systemAuthMiddleware } from "@/application/middlewares/system-auth.middleware";
import { activateTenantController } from "./activate-tenant.controller";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";
import { signSystemToken } from "@/infrastructure/services/auth/system-jwt";

process.env.SYSTEM_JWT_SECRET =
  process.env.SYSTEM_JWT_SECRET || "dev_system_secret_32_chars_minimum________";
process.env.SYSTEM_JWT_ISSUER = process.env.SYSTEM_JWT_ISSUER || "cardapio-online-system";
process.env.SYSTEM_JWT_AUDIENCE = process.env.SYSTEM_JWT_AUDIENCE || "cardapio-online-admin";

describe("activateTenantController (system)", () => {
  it("401 without system token", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("/system/*", systemAuthMiddleware);
    app.post("/system/tenants/:slug/activate", activateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria/activate", { method: "POST" });

    expect(res.status).toBe(401);
    const body = (await res.json()) as { code?: string };
    expect(body.code).toBe("SYSTEM_UNAUTHORIZED");
  });

  it("200 with valid system token and calls command", async () => {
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

    const token = await signSystemToken({ sub: "sys", role: "system_admin" });

    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    // DI (precisa vir antes do controller)
    app.use("/system/*", async (c, next) => {
      c.set("activateTenantCommand", fakeCmd as any);
      await next();
    });

    app.use("/system/*", systemAuthMiddleware);
    app.post("/system/tenants/:slug/activate", activateTenantController);

    const res = await app.request("/system/tenants/ju-marmataria/activate", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    expect(res.status).toBe(200);
    expect(calls.length).toBe(1);
    expect(calls[0]).toEqual({ slug: "ju-marmataria" });
  });
});