// src/infrastructure/http/plugins/auth.routes.ts
import { Hono } from "hono";
import type { Variables } from "../types";
import { rateLimit } from "../middlewares/rate-limit.middleware";
import { loginController } from "../controllers/auth/login.controller";
import { forgotPasswordController } from "../controllers/auth/forgot-password.controller";
import { resetPasswordController } from "../controllers/auth/reset-password.controller";

export function authRoutes() {
  const r = new Hono<{ Variables: Variables }>();

  r.post(
    "/auth/login",
    rateLimit({ windowMs: 60_000, max: 10, keyPrefix: "login" }),
    loginController
  );

  r.post(
    "/auth/password/forgot",
    rateLimit({ windowMs: 60_000, max: 5, keyPrefix: "forgot" }),
    forgotPasswordController
  );

  r.post(
    "/auth/password/reset",
    rateLimit({ windowMs: 60_000, max: 5, keyPrefix: "reset" }),
    resetPasswordController
  );

  return r;
}