// src/infrastructure/db/drizzle/schemas/tenant-template/product-images.ts
import { pgSchema, uuid, text, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { products } from "./products";

export const tenant = pgSchema("tenant_template");

export const productImages = tenant.table("product_images", {
  id: uuid("id").primaryKey().defaultRandom(),
  productId: uuid("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),

  key: text("key").notNull().unique(),     // path no R2
  url: text("url").notNull(),              // url pública
  variant: text("variant").notNull(),      // "original" | "thumb"
  mime: text("mime").notNull(),            // image/webp/jpeg/png
  sizeBytes: integer("size_bytes").notNull(),
  sha256: text("sha256").notNull(),

  isPrimary: boolean("is_primary").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});