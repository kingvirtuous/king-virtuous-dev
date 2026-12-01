import { boolean, pgTable, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Minimal initial administrator user table foundation.
 *
 * Phase 2 will expand authentication tables (sessions, accounts, verifications,
 * two-factor secrets/backup codes) when Better Auth is verified and integrated.
 * Only one administrator account (the owner) is permitted.
 */
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  twoFactorEnabled: boolean("two_factor_enabled").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
