// setup-folders.ts
import { mkdir } from "fs/promises";

const paths = [
  "src/core/entities",
  "src/core/value-objects",
  "src/core/repositories",
  "src/core/use-cases/products/commands",
  "src/core/use-cases/products/queries",
  "src/core/use-cases/orders/commands",
  "src/core/use-cases/orders/queries",
  "src/core/use-cases/tenants/commands",
  "src/core/use-cases/tenants/queries",
  "src/core/events",
  "src/application/containers",
  "src/application/factories",
  "src/application/middlewares",
  "src/application/dto",
  "src/infrastructure/db/drizzle/migrations",
  "src/infrastructure/db/drizzle/schemas/public",
  "src/infrastructure/db/drizzle/schemas/tenant-template",
  "src/infrastructure/db/kysely/client",
  "src/infrastructure/db/kysely/repositories/commands",
  "src/infrastructure/db/kysely/repositories/queries",
  "src/infrastructure/db/kysely/mappers",
  "src/infrastructure/db/redis",
  "src/infrastructure/http/plugins",
  "src/infrastructure/http/controllers",
  "src/infrastructure/http/middlewares",
  "src/infrastructure/messaging",
  "src/infrastructure/auth",
  "src/infrastructure/logger",
  "src/infrastructure/config",
  "src/shared/types",
  "src/shared/constants",
  "src/shared/utils",
  "src/scripts"
];

async function run() {
  for (const p of paths) {
    await mkdir(p, { recursive: true });
  }
  console.log("✅ Arquitetura de pastas gerada com sucesso!");
}

run();