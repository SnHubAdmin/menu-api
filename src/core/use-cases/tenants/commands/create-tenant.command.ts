import { parseTenantSlug, deriveTenantSchemaName } from "../../../value-objects/tenant-slug";
import { assertTenantSchemaName } from "@/core/value-objects/tenant-schema-name";
import { ConflictError } from "@/shared/errors/app-error";
import type { InMemoryEventBus } from "@/infrastructure/messaging/event-bus";
import type { ITenantRepository } from "@/core/repositories";

export type CreateTenantCommandInput = {
  slug: string;
  ownerEmail: string;
  ownerContact: string;
};

export class CreateTenantCommand {
  constructor(
    private readonly repo: ITenantRepository,
    private readonly bus: InMemoryEventBus
  ) {}

  async execute(input: CreateTenantCommandInput) {
    const slug = parseTenantSlug(input.slug);
    const derivedSchema = deriveTenantSchemaName(slug);
    const schemaName = assertTenantSchemaName(derivedSchema);

    const exists = await this.repo.findBySlug(slug);
    if (exists) throw new ConflictError("Empresa já existente");

    const tenant = await this.repo.create({
      slug,
      schemaName,
      ownerEmail: input.ownerEmail,
      ownerContact: input.ownerContact,
    });

    return tenant;
  }
}