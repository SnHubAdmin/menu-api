// src/infrastructure/db/drizzle/tenant-migrator.ts
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { sql, type Kysely } from "kysely";
import { logger } from "../../logger/pino";
import type { Transaction } from "node_modules/kysely/dist/cjs/kysely";
import { env } from "@/infrastructure/config/env";
import { assertTenantSchemaName } from "@/core/value-objects/tenant-schema-name";

function normalizeTenantSql(content: string) {
  // Remove schema qualifiers que quebram multi-schema via search_path
  // - "public"."categories" -> "categories"
  // - public.categories -> categories
  // - "tenant_template"."x" -> "x"
  // - tenant_template.x -> x
  let out = content;

  out = out.replace(/"public"\./gi, "");
  out = out.replace(/\bpublic\./gi, "");

  out = out.replace(/"tenant_template"\./gi, "");
  out = out.replace(/\btenant_template\./gi, "");

  // opcional: remove CREATE SCHEMA tenant_template se existir
  out = out.replace(/create schema\s+if not exists\s+"?tenant_template"?\s*;?/gi, "");
  out = out.replace(/create schema\s+"?tenant_template"?\s*;?/gi, "");

  return out.trim();
}

export class TenantMigrator {
  private readonly migrationsDir: string;

  constructor(private readonly db: Kysely<any>) {
    this.migrationsDir = join(
      process.cwd(),
      "src",
      "infrastructure",
      "db",
      "drizzle",
      "migrations",
      "tenant"
    );
  }

  async migrate(schemaName: string) {
    const safe = assertTenantSchemaName(schemaName);

    logger.info({ migrationsDir: this.migrationsDir, schemaName: safe }, "TenantMigrator starting");

    const files = (await readdir(this.migrationsDir))
      .filter((f) => f.endsWith(".sql"))
      .sort();

    if (files.length === 0) {
      logger.warn({ migrationsDir: this.migrationsDir }, "No tenant migrations found");
      return;
    }

    await this.db.transaction().execute(async (trx) => {
      await sql`select set_config('search_path', ${`${safe},public`}, true)`.execute(trx);

      await sql`
        create table if not exists __tenant_migrations (
          id text primary key,
          applied_at timestamptz not null default now()
        )
      `.execute(trx);

      for (const file of files) {
        const already = await sql<{ id: string }>`
          select id from __tenant_migrations where id = ${file}
        `.execute(trx);

        if (already.rows.length > 0) continue;

        const raw = await readFile(join(this.migrationsDir, file), "utf8");
        const content = normalizeTenantSql(raw);

        if (!content) {
          logger.warn({ file }, "Tenant migration empty after normalize; skipping");
          await sql`insert into __tenant_migrations (id) values (${file})`.execute(trx);
          continue;
        }

        try {
          await sql.raw(content).execute(trx);
        } catch (err: any) {
          logger.error(
            { file, schemaName: safe, err: { message: err.message, stack: err.stack } },
            "Tenant migration failed"
          );
          throw err;
        }

        await sql`insert into __tenant_migrations (id) values (${file})`.execute(trx);
        logger.info({ schemaName: safe, file }, "Tenant migration applied");
      }
    });

    logger.info({ schemaName: safe }, "TenantMigrator done");
  }
}

