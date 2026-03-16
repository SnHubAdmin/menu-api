// src/infrastructure/config/env.auth.guards.ts
import type { Env } from "./env";

export type AuthEnv = Env & {
  AUTH_ENABLED: true;
  JWT_SECRET: string;
  APP_PUBLIC_BASE_URL: string;
};

export function assertAuthEnabled(env: Env): asserts env is AuthEnv {
  if (!env.AUTH_ENABLED) throw new Error("Auth is disabled (AUTH_ENABLED=false).");

  const missing: string[] = [];
  if (!env.JWT_SECRET) missing.push("JWT_SECRET");
  if (!env.APP_PUBLIC_BASE_URL) missing.push("APP_PUBLIC_BASE_URL");

  if (missing.length) {
    throw new Error(`Auth is enabled but missing env vars: ${missing.join(", ")}`);
  }
}