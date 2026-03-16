// src/infrastructure/db/kysely/repositories/queries/users.repository.impl.ts
import type { Kysely } from "kysely";
import type { PublicUser, UsersRepository } from "@/core/repositories";
import type { PublicDB } from "../../client/db";
export class UsersRepositoryImpl implements UsersRepository {
  constructor(private readonly db: Kysely<PublicDB>) {}

  private map(row: any): PublicUser {
    return {
      id: row.id,
      tenantId: row.tenant_id,
      email: row.email,
      passwordHash: row.password_hash,
      fotoPerfil: row.foto_perfil,
      name: row.name,
      lastName: row.last_name,
      role: row.role,
      phoneNumber: row.phone_number,
      isActive: row.is_active,
      isEmailVerified: row.is_email_verified,
      lastLoginAt: row.last_login_at,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  async findByTenantAndEmail(input: { tenantId: string; email: string }) {
    const row = await this.db
      .selectFrom("users")
      .selectAll()
      .where("tenant_id", "=", input.tenantId)
      .where("email", "=", input.email.toLowerCase())
      .executeTakeFirst();

    return row ? this.map(row) : null;
  }

  async findById(input: { tenantId: string; userId: string }) {
    const row = await this.db
      .selectFrom("users")
      .selectAll()
      .where("tenant_id", "=", input.tenantId)
      .where("id", "=", input.userId)
      .executeTakeFirst();

    return row ? this.map(row) : null;
  }

  async updateLastLoginAt(input: { tenantId: string; userId: string; at: Date }) {
    await this.db
      .updateTable("users")
      .set({ last_login_at: input.at, updated_at: input.at })
      .where("tenant_id", "=", input.tenantId)
      .where("id", "=", input.userId)
      .execute();
  }

  async updatePasswordHash(input: { tenantId: string; userId: string; passwordHash: string }) {
    const now = new Date();
    await this.db
      .updateTable("users")
      .set({ password_hash: input.passwordHash, updated_at: now })
      .where("tenant_id", "=", input.tenantId)
      .where("id", "=", input.userId)
      .execute();
  }
}