// src/infrastructure/db/kysely/repositories/queries/system-users/system-users.repository.pg.ts
import type { Kysely } from "kysely";
import type { PublicDB } from "../../../client/db";
import type {
  ISystemUsersRepository,
  SystemUser,
} from "@/core/repositories/system-users/system-users.repository.interface";

export class SystemUsersRepositoryPg implements ISystemUsersRepository {
  constructor(private readonly db: Kysely<PublicDB>) {}

  async findByEmail(email: string): Promise<SystemUser | null> {
    const row = await this.db
      .selectFrom("system_users")
      .select(["id", "email", "name", "password_hash", "status"])
      .where("email", "=", email)
      .executeTakeFirst();

    if (!row) return null;

    return {
      id: row.id,
      email: row.email,
      name: row.name,
      passwordHash: row.password_hash,
      status: row.status,
    };
  }
}