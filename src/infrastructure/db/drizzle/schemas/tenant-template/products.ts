// src/infrastructure/db/drizzle/schemas/tenant-template/products.ts
import { sql } from "drizzle-orm";
import { pgSchema, uuid, text, timestamp, boolean, numeric, uniqueIndex } from "drizzle-orm/pg-core";
import { categories } from "./categories";

export const tenant = pgSchema("tenant_template");

export const products = tenant.table(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    categoryId: uuid("category_id").references(() => categories.id, { onDelete: "set null" }),

    name: text("name").notNull(),
    description: text("description"),
    tags: text("tag").array().notNull().default([]),
    price: numeric("price", { precision: 12, scale: 2 }).notNull(),
    isActive: boolean("is_active").notNull().default(true),

    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    uniqName: uniqueIndex("products_name_unique").on(sql`lower(${t.name})`),
  })
);