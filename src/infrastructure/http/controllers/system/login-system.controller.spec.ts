// src/infrastructure/http/controllers/system/login-system.controller.spec.ts
import { describe, it, expect } from "bun:test";
import { Hono } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";
import { AppError } from "@/shared/errors/app-error";
import { loginSystemController } from "./login-system.controller";

type ValidationErrorBody = {
  message: string;
  code: "VALIDATION_ERROR";
  issues?: unknown;
};

type AppErrorBody = {
  message: string;
  code: string;
};

type SystemLoginBody = {
  accessToken: string;
};

async function readJson<T>(res: Response): Promise<T> {
  return (await res.json()) as T;
}

describe("POST /system/tenants/login (controller)", () => {
  it("400 when body is invalid", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.post("/system/tenants/login", loginSystemController);

    const res = await app.request("/system/tenants/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "invalid" }),
    });

    expect(res.status).toBe(400);

    const json = await readJson<ValidationErrorBody>(res);
    expect(json.code).toBe("VALIDATION_ERROR");
  });

  it("401 when credentials are invalid", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("*", async (c, next) => {
      c.set("systemLoginCommand", {
        execute: async () => {
          throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
        },
      });
      await next();
    });

    app.post("/system/tenants/login", loginSystemController);

    const res = await app.request("/system/tenants/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "123456" }),
    });

    expect(res.status).toBe(401);

    const json = await readJson<AppErrorBody>(res);
    expect(json.code).toBe("INVALID_CREDENTIALS");
  });

  it("200 with accessToken when ok", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("*", async (c, next) => {
      c.set("systemLoginCommand", {
        execute: async () => ({ accessToken: "sys.jwt.token" }),
      });
      await next();
    });

    app.post("/system/tenants/login", loginSystemController);

    const res = await app.request("/system/tenants/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "123456" }),
    });

    expect(res.status).toBe(200);

    // ✅ tipo correto do login
    const json = await readJson<SystemLoginBody>(res);
    expect(json.accessToken).toBe("sys.jwt.token");
  });
});