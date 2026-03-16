// src/application/middlewares/system-auth.middleware.spec.ts
import { describe, expect, it } from "bun:test";
import { Hono } from "hono";
import { systemAuthMiddleware, type SystemAuthVariables } from "./system-auth.middleware";
import { signSystemToken } from "@/infrastructure/services/auth/system-jwt";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";

process.env.SYSTEM_JWT_SECRET =
  process.env.SYSTEM_JWT_SECRET || "dev_system_secret_32_chars_minimum________";
process.env.SYSTEM_JWT_ISSUER = process.env.SYSTEM_JWT_ISSUER || "cardapio-online-system";
process.env.SYSTEM_JWT_AUDIENCE = process.env.SYSTEM_JWT_AUDIENCE || "cardapio-online-admin";

function makeApp() {
  const app = withTestErrorBoundary(new Hono<{ Variables: SystemAuthVariables }>());

  app.use("/system/*", systemAuthMiddleware);

  app.get("/system/ping", (c) =>
    c.json(
      {
        ok: true,
        systemUserId: c.get("systemUserId"),
        systemRole: c.get("systemRole"),
      },
      200
    )
  );

  return app;
}

describe("systemAuthMiddleware", () => {
  it("401 when missing Authorization header", async () => {
    const app = makeApp();
    const res = await app.request("/system/ping");
    expect(res.status).toBe(401);
  });

  it("401 when token is invalid", async () => {
    const app = makeApp();
    const res = await app.request("/system/ping", {
      headers: { Authorization: "Bearer invalid.token.here" },
    });
    expect(res.status).toBe(401);
  });

  it("403 when role is not system_admin", async () => {
    const app = makeApp();
    const token = await signSystemToken({ sub: "sys", role: "viewer" });

    const res = await app.request("/system/ping", {
      headers: { Authorization: `Bearer ${token}` },
    });

    expect(res.status).toBe(403);
  });

  it("200 when token is valid and role is system_admin", async () => {
    const app = makeApp();
    const token = await signSystemToken({ sub: "sys", role: "system_admin" });

    const res = await app.request("/system/ping", {
      headers: { Authorization: `Bearer ${token}` },
    });

    expect(res.status).toBe(200);

    const body = (await res.json()) as {
      ok: boolean;
      systemUserId: string;
      systemRole: string;
    };

    expect(body.ok).toBe(true);
    expect(body.systemRole).toBe("system_admin");
    expect(body.systemUserId).toBe("sys");
  });
});