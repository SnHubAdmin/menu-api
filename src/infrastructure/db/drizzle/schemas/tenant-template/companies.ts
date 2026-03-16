// src/infrastructure/db/drizzle/schemas/tenant-template/companies.ts
import { pgSchema, uuid, text, timestamp, boolean, jsonb, uniqueIndex } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const tenant = pgSchema("tenant_template");

export const companies = tenant.table(
  "companies",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    // ✅ trava 1 empresa por tenant-schema
    singletonKey: text("singleton_key").notNull().default("default"),

    name: text("name").notNull(),
    cnpj: text("cnpj"), // opcional (unique abaixo)

    cep: text("cep"),
    address: jsonb("address").notNull(),
    contact: jsonb("contact"),
    primary: text("primary").notNull(),
    extra: jsonb("extra"),

    isActive: boolean("is_active").notNull().default(true),

    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    // ✅ 1 empresa por tenant
    uniqueIndex("companies_singleton_uq").on(t.singletonKey),

    // ✅ evita dores com duplicidade de CNPJ dentro do tenant (NULL pode repetir)
    uniqueIndex("companies_cnpj_uq").on(t.cnpj),

    // (opcional) nome único por tenant — eu NÃO recomendo por agora
    // uniqueIndex("companies_name_uq").on(t.name),
  ]
);