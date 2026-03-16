// src/core/value-objects/tenant-schema-name.ts
import { z } from "zod";

// pattern estrito: tenant_ + [a-z0-9_]
const TenantSchemaNameSchema = z
  .string()
  .regex(/^tenant_[a-z0-9_]{1,50}$/, "Invalid tenant schema");

export type TenantSchemaName = z.infer<typeof TenantSchemaNameSchema>;

export function assertTenantSchemaName(schema: string): TenantSchemaName {
  return TenantSchemaNameSchema.parse(schema);
}