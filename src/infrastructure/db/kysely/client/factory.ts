// src/infrastructure/db/kysely/client/factory.ts
import type { Pool } from "pg";
import { createKysely, type PublicDB } from "./db";

export function createDbFactories(pool: Pool) {
  const publicDb = createKysely<PublicDB>(pool);

  return {
    publicDb,
  };
}