// src/infrastructure/db/drizzle/schemas/tenant-template/categories.ts
import { sql } from "drizzle-orm";
import { pgTable, uuid, text, timestamp, boolean, uniqueIndex } from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  
},
 (t) => ({
    uniqName: uniqueIndex("categories_name_unique").on(sql`lower(${t.name})`),
  })
);