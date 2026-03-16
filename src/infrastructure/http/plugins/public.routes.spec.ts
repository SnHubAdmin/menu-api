// src/infrastructure/http/plugins/public.routes.spec.ts
import { describe, expect, it } from "bun:test";
import { Hono } from "hono";
import type { Variables } from "@/infrastructure/http/types";
import { publicRoutes } from "./public.routes";
import { withTestErrorBoundary } from "@/infrastructure/http/test-utils/test-app";

describe("publicRoutes security", () => {
  it("must not expose tenant activation endpoint", async () => {
    const app = withTestErrorBoundary(new Hono<{ Variables: Variables }>());
    app.route("/", publicRoutes());

    const res = await app.request("/tenants/ju-marmataria/activate", { method: "POST" });

    expect([404, 405]).toContain(res.status);
  });
});