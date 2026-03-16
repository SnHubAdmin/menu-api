// src/infrastructure/http/controllers/system/get-system-user.controller.spec.ts
import { describe, it, expect } from "bun:test";
import { Hono } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";

import { AppError } from "@/shared/errors/app-error";
import { getSystemUserController } from "./get-system-user.controller";
import { readJson } from "@/shared/utils/readJson";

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

describe("GET /system/tenants/users/:id (controller)", () => {
  it("404 when not found", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("*", async (c, next) => {
      c.set("getSystemUserByIdQuery", {
        execute: async () => {
          throw new AppError("Not found", 404, "SYSTEM_USER_NOT_FOUND");
        },
      });
      await next();
    });

    app.get("/system/tenants/users/:id", getSystemUserController);

    const res = await app.request("/system/tenants/users/does-not-exist");
    expect(res.status).toBe(404);

    const json = await readJson<AppErrorBody>(res);
    expect(json.code).toBe("SYSTEM_USER_NOT_FOUND");
  });

  it("200 returns user", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("*", async (c, next) => {
      c.set("getSystemUserByIdQuery", {
        execute: async () => ({
          id: "uuid-1",
          email: "a@a.com",
          name: "Admin",
          status: "ACTIVE",
          activatedAt: "2026-02-26T00:00:00.000Z",
          createdAt: "2026-02-26T00:00:00.000Z",
          updatedAt: "2026-02-26T00:00:00.000Z",
        }),
      });
      await next();
    });

    app.get("/system/tenants/users/:id", getSystemUserController);

    const res = await app.request("/system/tenants/users/uuid-1");
    expect(res.status).toBe(200);

    const json = await readJson<SystemUserBody>(res);
    expect(json.id).toBe("uuid-1");
  });
});