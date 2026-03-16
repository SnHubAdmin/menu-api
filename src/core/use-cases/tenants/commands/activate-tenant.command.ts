// src/core/use-cases/tenants/commands/activate-tenant.command.ts
import type { TenantRepository } from "../../../repositories/tenants/tenant.repository.interface";
import { parseTenantSlug } from "../../../value-objects/tenant-slug";
import { tenantProvisionedEvent } from "../../../events/tenant-provisioned.event";
import type { EventBus } from "@/core/events/event-bus";

export class ActivateTenantCommand {
  constructor(
    private readonly repo: TenantRepository,
    private readonly bus: EventBus 
  ) {}

  async execute(input: { slug: string }) {
    const slug = parseTenantSlug(input.slug);

    const tenant = await this.repo.activateBySlug(slug);

    // ✅ agora sim provisiona
    await this.bus.emit(
      tenantProvisionedEvent({ tenantId: tenant.id, schemaName: tenant.schemaName })
    );

    return tenant;
  }
}