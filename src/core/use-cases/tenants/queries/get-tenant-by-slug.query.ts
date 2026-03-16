// src/core/use-cases/tenants/queries/get-tenant-by-slug.query.ts
import type { TenantRepository } from "@/core/repositories/tenants/tenant.repository.interface";
import { parseTenantSlug } from "@/core/value-objects/tenant-slug";
import { AppError } from "@/shared/errors/app-error";

export class GetTenantBySlugQuery {
  constructor(private readonly repo: TenantRepository) {}

  async execute(input: { slug: string }) {
    const slug = parseTenantSlug(input.slug);
    const tenant = await this.repo.findBySlug(slug);
    if (!tenant) throw new AppError("Tenant not found", 404, "TENANT_NOT_FOUND");
    return tenant;
  }
}