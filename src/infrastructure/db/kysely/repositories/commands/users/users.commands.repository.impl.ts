// src/infrastructure/db/kysely/repositories/commands/users/users.commands.repository.impl.ts
import type { PublicUser, UsersRepository } from "@/core/repositories";
import type { Kysely } from "kysely";
import type { PublicDB } from "../../../client/db";
import type { UsersCommandRepository } from "@/core/repositories/users/users.command-repository";

export class UsersCommandsRepositoryImpl implements UsersCommandRepository {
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

  async createAdmin(input: {
    tenantId: string;
    email: string;
    passwordHash: string;
    name: string;
    lastName: string;
    phoneNumber?: string | null;
    fotoPerfil?: string | null;
    isEmailVerified?: boolean;
  }) {
    const row = await this.db
      .insertInto("users")
      .values({
        tenant_id: input.tenantId,
        email: input.email.toLowerCase(),
        password_hash: input.passwordHash,
        foto_perfil: input.fotoPerfil ?? null,
        name: input.name,
        last_name: input.lastName,
        role: "admin",
        phone_number: input.phoneNumber ?? null,
        is_active: true,
        is_email_verified: input.isEmailVerified ?? true,
        last_login_at: null,
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    return this.map(row);
  }
}