// src/scripts/migrate-tenant-schema.ts
import { createPgPool } from "@/infrastructure/db/kysely/client/pool";
import { createDbFactories } from "@/infrastructure/db/kysely/client/factory";
import { TenantMigrator } from "@/infrastructure/db/drizzle/tenant-migrator";

function requireArg(name: string) {
  const v = process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
  if (!v) throw new Error(`Missing --${name}=...`);
  return v;
}

async function main() {
  const schema = requireArg("schema"); // tenant_ju_marmataria

  const pool = createPgPool();
  const { publicDb } = createDbFactories(pool);

  const migrator = new TenantMigrator(publicDb as any);

  // ⚠️ ajuste o nome do método conforme seu TenantMigrator:
  // ideia: aplicar as migrations tenant-template dentro do schema informado
  await migrator.migrate(schema);

  console.log("✅ migrated tenant schema:", schema);
  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});