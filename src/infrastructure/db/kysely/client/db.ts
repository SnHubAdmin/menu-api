// src/infrastructure/db/kysely/client/db.ts
import { Kysely, PostgresDialect, type Generated } from "kysely";
import type { Pool } from "pg";

export type PublicDB = {
 tenants: {
  id: Generated<string>;
  slug: string;
  schema_name: string;

  owner_email: string;
  owner_contact: string;

  is_active: boolean;
  activated_at: Date | null;

  created_at: Generated<Date>;

}

  users: {
    id: Generated<string>;
    tenant_id: string;

    email: string;
    password_hash: string;

    foto_perfil: string | null;
    name: string;
    last_name: string;

    role: string;

    phone_number: string | null;

    is_active: boolean;
    is_email_verified: boolean;

    last_login_at: Date | null;
    created_at: Generated<Date>;
    updated_at: Generated<Date>;
  };

  password_resets: {
    id: Generated<string>;
    tenant_id: string;
    user_id: string;

    token_hash: string;
    expires_at: Date;
    used_at: Date | null;
    created_at: Generated<Date>;
  };

    system_users: {
    id: Generated<string>;
    email: string;
    name: string;

    password_hash: string;

    status: string; // "ACTIVE" | "INACTIVE" (pode tipar melhor depois)
    activated_at: Date | null;

    created_at: Generated<Date>;
    updated_at: Generated<Date>;
  };
};

export function createKysely<DB>(pool: Pool) {
  return new Kysely<DB>({ dialect: new PostgresDialect({ pool }) });
}