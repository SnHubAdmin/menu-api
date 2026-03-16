// src/infrastructure/config/env.guards.ts
import type { Env } from "./env";

export type R2Env = Env & {
  R2_ENABLED: true;
  R2_ACCOUNT_ID: string;
  R2_ACCESS_KEY_ID: string;
  R2_SECRET_ACCESS_KEY: string;
  R2_BUCKET: string;
  R2_PUBLIC_BASE_URL: string;
};

export function assertR2Enabled(env: Env): asserts env is R2Env {
  if (!env.R2_ENABLED) {
    throw new Error("R2 is disabled (R2_ENABLED=false).");
  }

  const missing: string[] = [];
  if (!env.R2_ACCOUNT_ID) missing.push("R2_ACCOUNT_ID");
  if (!env.R2_ACCESS_KEY_ID) missing.push("R2_ACCESS_KEY_ID");
  if (!env.R2_SECRET_ACCESS_KEY) missing.push("R2_SECRET_ACCESS_KEY");
  if (!env.R2_BUCKET) missing.push("R2_BUCKET");
  if (!env.R2_PUBLIC_BASE_URL) missing.push("R2_PUBLIC_BASE_URL");

  if (missing.length) {
    throw new Error(`R2 is enabled but missing env vars: ${missing.join(", ")}`);
  }
}