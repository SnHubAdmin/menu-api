// src/infrastructure/db/drizzle/schemas/public/users/users.ts
import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { tenants } from "../tenants";

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),

    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),

    // perfil
    fotoPerfil: text("foto_perfil"), // URL (R2) ou null
    name: text("name").notNull(),
    lastName: text("last_name").notNull(),

    // autorização
    role: text("role").notNull().default("admin"), // "admin" | "manager" | "staff" etc.

    // contato
    phoneNumber: text("phone_number"),

    // flags
    isActive: boolean("is_active").notNull().default(true),
    isEmailVerified: boolean("is_email_verified").notNull().default(false),

    // auditoria
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => ({
    // ✅ email único por tenant
    uniqTenantEmail: uniqueIndex("users_tenant_email_unique").on(t.tenantId, t.email),
  })
);