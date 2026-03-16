// src/core/repositories/tenants/tenant-provisioner.interface.ts
export interface ITenantProvisioner {
  ensureProvisioned(input: { schemaName: string }): Promise<void>;
}