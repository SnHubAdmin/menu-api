// src/infrastructure/http/controllers/system/create-system-user.controller.spec.ts
import { describe, it, expect } from "bun:test";
import { Hono } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";

import { AppError } from "@/shared/errors/app-error";
import { createSystemUserController } from "./create-system-user.controller";
import { readJson, type ValidationErrorBody } from "@/shared/utils/readJson";

// ✅ tipo do erro AppError (teu error-boundary retorna { message, code })
type AppErrorBody = {
  message: string;
  code: string;
};

type SystemUserBody = {
  id: string;
  email: string;
  name: string;
  status: "INACTIVE" | "ACTIVE" | "SUSPENDED";
  activatedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

describe("POST /system/tenants/users (controller)", () => {
  it("400 when body is invalid", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.post("/system/tenants/users", createSystemUserController);

    const res = await app.request("/system/tenants/users", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "bad", password: "1", name: "" }),
    });

    expect(res.status).toBe(400);

    // ✅ tipa como ValidationErrorBody
    const json = await readJson<ValidationErrorBody>(res);
    expect(json.code).toBe("VALIDATION_ERROR");
  });

  it("409 when email already exists", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("*", async (c, next) => {
      c.set("createSystemUserCommand", {
        execute: async () => {
          throw new AppError("Email already in use", 409, "EMAIL_ALREADY_EXISTS");
        },
      });
      await next();
    });

    app.post("/system/tenants/users", createSystemUserController);

    const res = await app.request("/system/tenants/users", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "123456", name: "Admin" }),
    });

    expect(res.status).toBe(409);

    // ✅ tipa como AppErrorBody (não é ValidationErrorBody)
    const json = await readJson<AppErrorBody>(res);
    expect(json.code).toBe("EMAIL_ALREADY_EXISTS");
  });

  it("201 with INACTIVE and activatedAt null by default", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("*", async (c, next) => {
      c.set("createSystemUserCommand", {
        execute: async () => ({
          id: "uuid-1",
          email: "a@a.com",
          name: "Admin",
          status: "INACTIVE",
          activatedAt: null,
          createdAt: new Date("2026-02-26T00:00:00.000Z").toISOString(),
          updatedAt: new Date("2026-02-26T00:00:00.000Z").toISOString(),
        }),
      });
      await next();
    });

    app.post("/system/tenants/users", createSystemUserController);

    const res = await app.request("/system/tenants/users", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "123456", name: "Admin" }),
    });

    expect(res.status).toBe(201);

    // ✅ tipa como SystemUserBody
    const json = await readJson<SystemUserBody>(res);
    expect(json.status).toBe("INACTIVE");
    expect(json.activatedAt).toBeNull();
  });
});