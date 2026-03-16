// tools/drizzle-tenant-template.mjs
import { spawnSync } from "bun";
import { env } from "../src/infrastructure/config/env";

const args = process.argv.slice(2);
const cmd = ["drizzle-kit", ...args, "--config", "drizzle.tenant.config.ts"];

const DATABASE_URL_TENANT_TEMPLATE =
  process.env.DATABASE_URL_TENANT_TEMPLATE ??
  `${env.DATABASE_URL}?options=-c%20search_path%3Dtenant_template,drizzle`;

const res = spawnSync(cmd, {
  env: { ...process.env, DATABASE_URL: DATABASE_URL_TENANT_TEMPLATE },
  stdout: "inherit",
  stderr: "inherit",
});

process.exit(res.exitCode ?? 1);