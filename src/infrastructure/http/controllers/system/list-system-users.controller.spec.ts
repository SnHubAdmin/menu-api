//src\infrastructure\http\controllers\system\list-system-users.controller.spec.ts
import { describe, it, expect } from "bun:test";
import { Hono } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";
import { listSystemUsersController } from "./list-system-users.controller";
import { readJson, type ValidationErrorBody } from "@/shared/utils/readJson";
import type { SystemUserBody } from "./system-user-body";


describe("GET /system/tenants/users (controller)", () => {
  it("200 returns list", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());

    app.use("*", async (c, next) => {
      c.set("listSystemUsersQuery", {
        execute: async () => [
          {
            id: "uuid-1",
            email: "a@a.com",
            name: "Admin",
            status: "ACTIVE",
            activatedAt: "2026-02-26T00:00:00.000Z",
            createdAt: "2026-02-26T00:00:00.000Z",
            updatedAt: "2026-02-26T00:00:00.000Z",
          },
        ],
      });
      await next();
    });

    app.get("/system/tenants/users", listSystemUsersController);

    const res = await app.request("/system/tenants/users");
    expect(res.status).toBe(200);

    const json = await readJson<SystemUserBody[]>(res);
    expect(Array.isArray(json)).toBe(true);
    expect(json.length).toBe(1);
  });
});