// src/core/use-cases/tenants/commands/set-tenant-status.command.ts
import { AppError } from "@/shared/errors/app-error";
import type { ITenantRepository } from "@/core/repositories/tenants/tenant.repository.interface";
import type { ITenantProvisioner } from "@/core/repositories/tenants/tenant-provisioner.interface";

export type SetTenantStatusInput = {
  slug: string;
  isActive: boolean;
};

export class SetTenantStatusCommand {
  constructor(
    private readonly repo: ITenantRepository,
    private readonly provisioner: ITenantProvisioner
  ) {}

  async execute(input: SetTenantStatusInput) {
    const tenant = await this.repo.findBySlug(input.slug);
    if (!tenant) throw new AppError("Tenant not found", 404, "TENANT_NOT_FOUND");

    if (input.isActive === true) {
      if (!tenant.ownerEmail || !tenant.ownerContact) {
        throw new AppError("Tenant missing contact info", 400, "TENANT_CONTACT_REQUIRED");
      }
     //CRIA O TENANT -> DPS FAZER COM STRIPE
      await this.provisioner.ensureProvisioned({ schemaName: tenant.schemaName });
    }

    return this.repo.setActiveStatus({ slug: input.slug, isActive: input.isActive });
  }
}