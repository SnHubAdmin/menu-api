// src/core/entities/tenant.ts
export type Tenant = {
  id: string;
  slug: string;
  schemaName: string;

  ownerEmail: string;
  ownerContact: string;

  isActive: boolean;
  activatedAt: Date | null;

  createdAt: Date;
};