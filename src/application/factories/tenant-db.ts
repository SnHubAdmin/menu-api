// src/application/factories/tenant-db.ts
import type { Context } from "hono";
import type { Transaction } from "kysely";
import { withTenantSearchPath } from "../../infrastructure/db/kysely/client/search-path";
import { TenantRequiredError } from "../../shared/errors/app-error";

export async function withTenantDb<T, DB>(
  c: Context,
  fn: (trx: Transaction<DB>) => Promise<T>
) {
  const tenant = c.get("tenant") as null | { schemaName: string };
  if (!tenant) throw new TenantRequiredError();

  const publicDb = c.get("publicDb") as any;
  return withTenantSearchPath(publicDb, tenant.schemaName, fn as any);
}