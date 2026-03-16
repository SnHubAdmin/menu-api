// src/infrastructure/db/kysely/client/schema-manager.ts
import { assertTenantSchemaName } from "@/core/value-objects/tenant-schema-name";
import { sql, type Kysely } from "kysely";

export class SchemaManager {
  constructor(private readonly db: Kysely<any>) {}

  async ensureTenantSchema(schemaName: string) {
    const safe = assertTenantSchemaName(schemaName);
    await sql.raw(`create schema if not exists "${safe}"`).execute(this.db);
  }
}