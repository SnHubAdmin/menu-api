// src/infrastructure/db/drizzle/schemas/tenant-template/company-logos.ts
import { pgSchema, uuid, text, timestamp, boolean, integer, uniqueIndex } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { companies } from "./companies";

export const tenant = pgSchema("tenant_template");

export const companyLogos = tenant.table(
  "company_logos",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),

    key: text("key").notNull().unique(),
    url: text("url").notNull(),
    variant: text("variant").notNull(),
    mime: text("mime").notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    sha256: text("sha256").notNull(),

    isPrimary: boolean("is_primary").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    // ✅ só 1 primary por company
    uniqueIndex("company_logos_one_primary_uq")
      .on(t.companyId)
      .where(sql`${t.isPrimary} = true`),
  ]
);