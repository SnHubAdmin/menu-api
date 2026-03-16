// drizzle.tenant.config.ts
import type { Config } from "drizzle-kit";
import { drizzleEnv } from "./src/infrastructure/config/drizzle-env";
import { parsePgUrl } from "./src/shared/utils/parsePgUrl";


const creds = parsePgUrl(drizzleEnv.DATABASE_URL);
export default {
  schema: "./src/infrastructure/db/drizzle/schemas/tenant-template/**/*.ts",
  out: "./src/infrastructure/db/drizzle/migrations/tenant",
  dialect: "postgresql",
  dbCredentials: {
    host: creds.host,
    port: creds.port,
    user: creds.user,
    password: creds.password,
    database: creds.database,
    ssl: drizzleEnv.PG_SSL ? { rejectUnauthorized: true } : undefined,
  },
} satisfies Config;