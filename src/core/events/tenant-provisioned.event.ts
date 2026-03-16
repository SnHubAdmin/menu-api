// src/core/events/tenant-provisioned.event.ts
export type TenantProvisionedEvent = {
  type: "TenantProvisioned";
  tenantId: string;
  schemaName: string;
  occurredAt: string;
};

export function tenantProvisionedEvent(input: {
  tenantId: string;
  schemaName: string;
}): TenantProvisionedEvent {
  return {
    type: "TenantProvisioned",
    tenantId: input.tenantId,
    schemaName: input.schemaName,
    occurredAt: new Date().toISOString(),
  };
}