// src/infrastructure/http/controllers/system/update-system-user.controller.spec.ts
import { describe, it, expect } from "bun:test";
import { Hono } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";
import { updateSystemUserController } from "./update-system-user.controller";
import { readJson, type ValidationErrorBody } from "@/shared/utils/readJson";
import type { SystemUserBody } from "./system-user-body";



describe("PUT /system/tenants/users/:id (controller)", () => {
  it("400 when body is invalid", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.put("/system/tenants/users/:id", updateSystemUserController);

    const res = await app.request("/system/tenants/users/uuid-1", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status: "NOT_A_STATUS" }),
    });

    expect(res.status).toBe(400);

    // ✅ TIPADO (resolve: json is unknown)
    const json = await readJson<ValidationErrorBody>(res);
    expect(json.code).toBe("VALIDATION_ERROR");
  });

  it("200 returns updated user", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("*", async (c, next) => {
      c.set("updateSystemUserCommand", {
        execute: async () => ({
          id: "uuid-1",
          email: "a@a.com",
          name: "Admin 2",
          status: "SUSPENDED",
          activatedAt: null,
          createdAt: "2026-02-26T00:00:00.000Z",
          updatedAt: "2026-02-26T01:00:00.000Z",
        }),
      });
      await next();
    });

    app.put("/system/tenants/users/:id", updateSystemUserController);

    const res = await app.request("/system/tenants/users/uuid-1", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "Admin 2", status: "SUSPENDED" }),
    });

    expect(res.status).toBe(200);

    // ✅ TIPADO (resolve: json is unknown)
    const json = await readJson<SystemUserBody>(res);
    expect(json.name).toBe("Admin 2");
    expect(json.status).toBe("SUSPENDED");
  });
});