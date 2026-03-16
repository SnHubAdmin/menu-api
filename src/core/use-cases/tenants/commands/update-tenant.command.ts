// src/core/use-cases/tenants/commands/update-tenant.command.ts
import type { TenantRepository } from "@/core/repositories/tenants/tenant.repository.interface";
import { parseTenantSlug } from "@/core/value-objects/tenant-slug";
import { AppError } from "@/shared/errors/app-error";

export class UpdateTenantCommand {
  constructor(private readonly repo: TenantRepository) {}

  async execute(input: { slug: string; isActive?: boolean }) {
    const slug = parseTenantSlug(input.slug);

    if (input.isActive === true) {
      throw new AppError(
        "Use /tenants/:slug/activate to activate",
        400,
        "TENANT_ACTIVATE_ROUTE_REQUIRED"
      );
    }

    return this.repo.updateBySlug({ slug, isActive: input.isActive });
  }
}