// src/scripts/seed-system-admin.ts
import { createPgPool } from "@/infrastructure/db/kysely/client/pool";
import { createDbFactories } from "@/infrastructure/db/kysely/client/factory";
import { PasswordHasherImpl } from "@/infrastructure/services/auth/password-hasher.impl";
import { logger } from "@/infrastructure/logger/pino";

type SeedSystemAdminConfig = {
  email: string;
  name: string;
  password: string;
};

function readConfig(): SeedSystemAdminConfig {
  const email = (process.env.SYSTEM_ADMIN_EMAIL ?? "admin@local").trim().toLowerCase();
  const name = (process.env.SYSTEM_ADMIN_NAME ?? "System Admin").trim();
  const password = process.env.SYSTEM_ADMIN_PASSWORD ?? "SenhaForte123!";

  if (!email.includes("@")) throw new Error("SYSTEM_ADMIN_EMAIL inválido");
  if (name.length < 2) throw new Error("SYSTEM_ADMIN_NAME inválido");
  if (password.length < 8) throw new Error("SYSTEM_ADMIN_PASSWORD deve ter >= 8 chars");

  return { email, name, password };
}

async function main() {
  const cfg = readConfig();

  const pool = createPgPool();
  const { publicDb } = createDbFactories(pool);

  const hasher = new PasswordHasherImpl();
  const passwordHash = await hasher.hash(cfg.password);

  // idempotente: se já existe, não duplica
  const existing = await publicDb
    .selectFrom("system_users")
    .select(["id", "email", "status"])
    .where("email", "=", cfg.email)
    .executeTakeFirst();

  if (existing) {
    logger.info(
      { email: existing.email, id: existing.id, status: existing.status },
      "System admin already exists (no changes applied)"
    );
    await pool.end();
    return;
  }

  const now = new Date();

  const created = await publicDb
    .insertInto("system_users")
    .values({
      email: cfg.email,
      name: cfg.name,
      password_hash: passwordHash,
      status: "ACTIVE",
      activated_at: now,
      updated_at: now,
      // created_at tem default no DB, pode omitir
    })
    .returning(["id", "email", "status", "created_at"])
    .executeTakeFirstOrThrow();

  logger.info(
    { id: created.id, email: created.email, status: created.status },
    "System admin seeded"
  );

  await pool.end();
}

main().catch((err) => {
  logger.error({ err: { message: err?.message, stack: err?.stack } }, "seed-system-admin failed");
  process.exit(1);
});