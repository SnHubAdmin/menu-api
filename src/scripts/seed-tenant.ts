// src/scripts/seed-tenant.ts
import { createPgPool } from "../infrastructure/db/kysely/client/pool";
import { createKysely, type PublicDB } from "../infrastructure/db/kysely/client/db";

async function safeClose(pool: ReturnType<typeof createPgPool>, db: ReturnType<typeof createKysely<PublicDB>>) {
  // Kysely fecha recursos internos, mas o pool é o dono real das conexões.
  // Vamos garantir que cada um roda no máximo 1x.
  try { await db.destroy(); } catch {}
  try { await pool.end(); } catch {}
}

async function main() {
  const pool = createPgPool();
  const db = createKysely<PublicDB>(pool);

  try {
    const info = await pool.query(`
      select
        current_database() as db,
        inet_server_addr()::text as host,
        inet_server_port() as port,
        current_user as "user";
    `);
    console.log("🔎 Connected to:", info.rows[0]);

    const slug = "ju-marmataria";
    const schemaName = "tenant_ju_marmataria";

    const inserted = await db
      .insertInto("tenants")
      .values({
        slug,
        schema_name: schemaName,
        is_active: true,
      })
      .onConflict((oc) =>
        oc.column("slug").doUpdateSet({
          schema_name: schemaName,
          is_active: true,
        })
      )
      .returning(["id", "slug", "schema_name", "is_active", "created_at"])
      .executeTakeFirst();

    console.log("✅ Seed result:", inserted);

    const count = await db
      .selectFrom("tenants")
      .select(({ fn }) => fn.countAll<number>().as("count"))
      .executeTakeFirst();

    console.log("📦 tenants count:", count?.count);
  } finally {
    await safeClose(pool, db);
  }
}

main().catch((e) => {
  console.error("❌ Seed error:", e);
  process.exit(1);
});