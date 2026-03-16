// src/infrastructure/db/drizzle/schemas/public/tenants.ts
import { pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";

export const tenants = pgTable("tenants", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  schemaName: text("schema_name").notNull().unique(),

  ownerEmail: text("owner_email").notNull(),
  ownerContact: text("owner_contact").notNull(),

  isActive: boolean("is_active").notNull().default(false),
  activatedAt: timestamp("activated_at", { withTimezone: true }),

  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});