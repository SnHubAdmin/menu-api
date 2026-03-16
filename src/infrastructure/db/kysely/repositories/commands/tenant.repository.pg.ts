// src/infrastructure/db/kysely/repositories/commands/tenants/tenant.repository.pg.ts
import type { Kysely } from "kysely";

import type { Tenant } from "@/core/entities/tenant";
import type { CreateTenantInput, UpdateTenantStatusInput } from "@/core/repositories/tenants/tenant.types";
import { AppError } from "@/shared/errors/app-error";
import type { ITenantRepository } from "@/core/repositories/tenants/tenant.repository.interface";
import type { PublicDB } from "../../client/db";

export class TenantRepositoryPg implements ITenantRepository {
  constructor(private readonly db: Kysely<PublicDB>) {}

  async findBySlug(slug: string): Promise<Tenant | null> {
    const row = await this.db
      .selectFrom("tenants")
      .select([
        "id",
        "slug",
        "schema_name",
        "owner_email",
        "owner_contact",
        "is_active",
        "activated_at",
        "created_at",
      ])
      .where("slug", "=", slug)
      .executeTakeFirst();

    if (!row) return null;

    return {
      id: row.id,
      slug: row.slug,
      schemaName: row.schema_name,
      ownerEmail: row.owner_email,
      ownerContact: row.owner_contact,
      isActive: row.is_active,
      activatedAt: row.activated_at ?? null,
      createdAt: row.created_at,
    };
  }

  async create(input: CreateTenantInput): Promise<Tenant> {
    const row = await this.db
      .insertInto("tenants")
      .values({
        slug: input.slug,
        schema_name: input.schemaName,
        owner_email: input.ownerEmail,
        owner_contact: input.ownerContact,
        is_active: false,
        activated_at: null,
      })
      .returning([
        "id",
        "slug",
        "schema_name",
        "owner_email",
        "owner_contact",
        "is_active",
        "activated_at",
        "created_at",
      ])
      .executeTakeFirstOrThrow();

    return {
      id: row.id,
      slug: row.slug,
      schemaName: row.schema_name,
      ownerEmail: row.owner_email,
      ownerContact: row.owner_contact,
      isActive: row.is_active,
      activatedAt: row.activated_at ?? null,
      createdAt: row.created_at,
    };
  }

  async setActiveStatus(input: UpdateTenantStatusInput): Promise<Tenant> {
    const now = new Date();

    const row = await this.db
      .updateTable("tenants")
      .set({
        is_active: input.isActive,
        activated_at: input.isActive ? now : this.db.fn.coalesce("activated_at", null!), // mantém histórico
      })
      .where("slug", "=", input.slug)
      .returning([
        "id",
        "slug",
        "schema_name",
        "owner_email",
        "owner_contact",
        "is_active",
        "activated_at",
        "created_at",
      ])
      .executeTakeFirst();

    if (!row) throw new AppError("Tenant not found", 404, "TENANT_NOT_FOUND");

    return {
      id: row.id,
      slug: row.slug,
      schemaName: row.schema_name,
      ownerEmail: row.owner_email,
      ownerContact: row.owner_contact,
      isActive: row.is_active,
      activatedAt: row.activated_at ?? null,
      createdAt: row.created_at,
    };
  }
}