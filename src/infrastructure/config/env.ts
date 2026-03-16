// src/infrastructure/config/env.ts
import { z } from "zod";

const EnvSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

    HTTP_HOST: z.string().default("0.0.0.0"),
    HTTP_PORT: z.coerce.number().int().min(1).max(65535).default(3000),
    CORS_ALLOW_LOCALHOST_IN_DEV: z.coerce.boolean().default(true),
    CORS_ALLOWED_ORIGINS: z.string().optional(),

    DATABASE_URL: z.string().min(1),

    PG_POOL_MIN: z.coerce.number().int().min(0).default(0),
    PG_POOL_MAX: z.coerce.number().int().min(1).max(50).default(10),
    PG_CONN_TIMEOUT_MS: z.coerce.number().int().min(100).default(5_000),
    PG_IDLE_TIMEOUT_MS: z.coerce.number().int().min(100).default(10_000),

    DB_STATEMENT_TIMEOUT_MS: z.coerce.number().int().min(100).default(8_000),
    DB_LOCK_TIMEOUT_MS: z.coerce.number().int().min(100).default(2_000),

    PG_SSL: z.coerce.boolean().default(false),
    PG_SSL_REQUIRE: z.coerce.boolean().default(false),

    // R2
    R2_ENABLED: z.coerce.boolean().default(false),
R2_ACCOUNT_ID: z.string().length(32).optional(),
R2_ACCESS_KEY_ID: z.string().length(32).optional(),
R2_SECRET_ACCESS_KEY: z.string().length(64).optional(),
R2_BUCKET: z.string().min(1).optional(),
    R2_PUBLIC_BASE_URL: z.string().url().optional(),

    AUTH_ENABLED: z.coerce.boolean().default(false),

    JWT_SECRET: z.string().min(32).optional(),
    SYSTEM_JWT_SECRET: z.string().min(32).optional(),
    JWT_ISSUER: z.string().min(1).default("cardapio-online"),
    JWT_AUDIENCE: z.string().min(1).default("cardapio-online-web"),
    JWT_ACCESS_TTL_MIN: z.coerce.number().int().min(5).max(1440).default(60),

    //JWT SYSTEM
    SYSTEM_JWT_ISSUER: z.string().min(1).default("cardapio-online-system"),
    SYSTEM_JWT_AUDIENCE: z.string().min(1).default("cardapio-online-admin"),
    SYSTEM_JWT_TTL_MIN: z.coerce.number().int().min(5).max(1440).default(400),

    RESET_TOKEN_TTL_MIN: z.coerce.number().int().min(5).max(120).default(15),
    APP_PUBLIC_BASE_URL: z.string().url().optional(),

    SMTP_ENABLED: z.coerce.boolean().default(false),

    SMTP_HOST: z.string().min(1).optional(),
    SMTP_PORT: z.coerce.number().int().min(1).max(65535).optional(),
    SMTP_USER: z.string().min(1).optional(),
    SMTP_PASS: z.string().min(1).optional(),
    SMTP_FROM: z.string().min(3).optional(),
  })
  .superRefine((data, ctx) => {
    // R2 obrigatório quando habilitado
    if (data.R2_ENABLED) {
      const requiredR2Fields: Array<keyof typeof data> = [
        "R2_ACCOUNT_ID",
        "R2_ACCESS_KEY_ID",
        "R2_SECRET_ACCESS_KEY",
        "R2_BUCKET",
      ];

      for (const field of requiredR2Fields) {
        if (!data[field]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [field],
            message: `${field} is required when R2_ENABLED=true`,
          });
        }
      }
    }

    // AUTH obrigatório quando habilitado
    if (data.AUTH_ENABLED) {
      if (!data.JWT_SECRET) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["JWT_SECRET"],
          message: "JWT_SECRET is required when AUTH_ENABLED=true",
        });
      }
    }

    // SMTP obrigatório quando habilitado
    if (data.SMTP_ENABLED) {
      const requiredSmtpFields: Array<keyof typeof data> = [
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USER",
        "SMTP_PASS",
        "SMTP_FROM",
      ];

      for (const field of requiredSmtpFields) {
        if (!data[field]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [field],
            message: `${field} is required when SMTP_ENABLED=true`,
          });
        }
      }
    }
  });

export type Env = z.infer<typeof EnvSchema>;

// Tipo refinado para uso com R2 habilitado
export type EnvWithR2 = Env & {
  R2_ENABLED: true;
  R2_ACCOUNT_ID: string;
  R2_ACCESS_KEY_ID: string;
  R2_SECRET_ACCESS_KEY: string;
  R2_BUCKET: string;
};

export const env: Env = (() => {
  const parsed = EnvSchema.safeParse(process.env);

  if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors);
    throw new Error("Invalid environment variables");
  }

  const data = parsed.data;

  const shouldUseSsl =
    data.NODE_ENV === "production" ? (data.PG_SSL || data.PG_SSL_REQUIRE) : false;

  return { ...data, PG_SSL: shouldUseSsl };
})();

// Helper para garantir tipo forte no uso do R2
export function getR2Env(): EnvWithR2 {
  if (!env.R2_ENABLED) {
    throw new Error("R2 is disabled (R2_ENABLED=false)");
  }

  if (!env.R2_ACCOUNT_ID || !env.R2_ACCESS_KEY_ID || !env.R2_SECRET_ACCESS_KEY || !env.R2_BUCKET) {
    throw new Error("R2 env is incomplete");
  }

  return env as EnvWithR2;
}