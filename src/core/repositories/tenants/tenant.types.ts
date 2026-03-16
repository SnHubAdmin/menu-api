// src/core/repositories/tenants/tenant.types.ts
export type CreateTenantInput = {
  slug: string;
  schemaName: string;
  ownerEmail: string;
  ownerContact: string;
};

export type UpdateTenantStatusInput = {
  slug: string;
  isActive: boolean;
};