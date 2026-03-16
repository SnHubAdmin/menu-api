// src/infrastructure/db/kysely/repositories/commands/users/password-resets.repository.impl.ts
import type { PasswordReset, PasswordResetsRepository } from "@/core/repositories/users/password-resets.repository";
import type { Kysely } from "kysely";
import type { PublicDB } from "../../../client/db";

export class PasswordResetsRepositoryImpl implements PasswordResetsRepository {
  constructor(private readonly db: Kysely<PublicDB>) {}

  async create(input: { tenantId: string; userId: string; tokenHash: string; expiresAt: Date }) {
    await this.db
      .insertInto("password_resets")
      .values({
        tenant_id: input.tenantId,
        user_id: input.userId,
        token_hash: input.tokenHash,
        expires_at: input.expiresAt,
        used_at: null,
      })
      .execute();
  }

  async findValidByTokenHash(input: { tokenHash: string }): Promise<PasswordReset | null> {
    const now = new Date();
    const row = await this.db
      .selectFrom("password_resets")
      .selectAll()
      .where("token_hash", "=", input.tokenHash)
      .where("expires_at", ">", now)
      .where("used_at", "is", null)
      .executeTakeFirst();

    if (!row) return null;

    return {
      id: row.id,
      tenantId: row.tenant_id,
      userId: row.user_id,
      tokenHash: row.token_hash,
      expiresAt: row.expires_at,
      usedAt: row.used_at,
      createdAt: row.created_at,
    };
  }

  async markUsed(input: { id: string; usedAt: Date }) {
    await this.db
      .updateTable("password_resets")
      .set({ used_at: input.usedAt })
      .where("id", "=", input.id)
      .execute();
  }

  async invalidateAllForUser(input: { tenantId: string; userId: string }) {
    const now = new Date();
    await this.db
      .updateTable("password_resets")
      .set({ used_at: now })
      .where("tenant_id", "=", input.tenantId)
      .where("user_id", "=", input.userId)
      .where("used_at", "is", null)
      .execute();
  }
}