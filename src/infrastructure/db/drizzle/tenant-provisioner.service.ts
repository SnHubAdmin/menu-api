// src/infrastructure/db/drizzle/tenant-provisioner.service.ts
import type { ITenantProvisioner } from "@/core/repositories/tenants/tenant-provisioner.interface";
import type { SchemaManager } from "@/infrastructure/db/kysely/client/schema-manager";
import type { TenantMigrator } from "@/infrastructure/db/drizzle/tenant-migrator";

export class TenantProvisionerService implements ITenantProvisioner {
  constructor(
    private readonly schemaManager: SchemaManager,
    private readonly tenantMigrator: TenantMigrator
  ) {}

  async ensureProvisioned(input: { schemaName: string }) {
    // garante schema
    await this.schemaManager.ensureTenantSchema(input.schemaName);

    // roda migrations tenant dentro desse schema
    await this.tenantMigrator.migrate(input.schemaName);
  }
}