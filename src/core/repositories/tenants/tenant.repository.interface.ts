// src/core/repositories/tenants/tenant.repository.interface.ts
import type { Tenant } from "@/core/entities/tenant";
import type { CreateTenantInput, UpdateTenantStatusInput } from "./tenant.types";

export interface ITenantRepository {
  create(input: CreateTenantInput): Promise<Tenant>;
  findBySlug(slug: string): Promise<Tenant | null>;

  setActiveStatus(input: UpdateTenantStatusInput): Promise<Tenant>;
}