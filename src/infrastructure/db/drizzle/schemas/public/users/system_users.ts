// src/infrastructure/db/drizzle/schemas/public/users/system_users.ts
import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";

export const systemUsers = pgTable("system_users", {
  id: uuid("id").primaryKey().defaultRandom(),

  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),

  passwordHash: varchar("password_hash", { length: 255 }).notNull(),

  status: varchar("status", { length: 24 }).notNull().default("INACTIVE"),
  activatedAt: timestamp("activated_at", { withTimezone: true }),

  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});