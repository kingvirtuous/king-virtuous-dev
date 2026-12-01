import { neon } from "@neondatabase/serverless";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema/index.js";

/**
 * Creates a per-request Drizzle database client backed by the Neon HTTP driver.
 * Designed for Cloudflare Workers (no long-lived TCP connection pools).
 */
export function createDb(databaseUrl: string) {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required to initialize the database client.");
  }

  const client = neon(databaseUrl);
  return drizzle(client, { schema });
}

export type Database = ReturnType<typeof createDb>;

/**
 * Verifies database reachability with a lightweight query.
 */
export async function checkDatabaseConnection(databaseUrl: string): Promise<boolean> {
  const db = createDb(databaseUrl);
  await db.execute(sql`SELECT 1`);
  return true;
}
