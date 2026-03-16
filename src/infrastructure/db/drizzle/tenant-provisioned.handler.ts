// src/infrastructure/db/drizzle/tenant-provisioned.handler.ts
import type { TenantProvisionedEvent } from "../../../core/events/tenant-provisioned.event";
import { SchemaManager } from "../../db/kysely/client/schema-manager";
import { TenantMigrator } from "./tenant-migrator";
import { logger } from "../../logger/pino";

export function createTenantProvisionedHandler(
  schemaManager: SchemaManager,
  tenantMigrator: TenantMigrator
) {
  return async (event: TenantProvisionedEvent) => {
    logger.info({ event }, "TenantProvisioned received");

    await schemaManager.ensureTenantSchema(event.schemaName);
    await tenantMigrator.migrate(event.schemaName);

    logger.info({ schemaName: event.schemaName }, "Tenant provisioned");
  };
}