// src/infrastructure/db/kysely/repositories/commands/companies/company-logos.commands.repository.ts
import type { Transaction } from "kysely";
import type { TenantDB } from "../../../client/tenant-db";

export class CompanyLogosCommandsRepository {
  async setAllNotPrimary(trx: Transaction<TenantDB>, companyId: string) {
    await trx.updateTable("company_logos").set({ is_primary: false }).where("company_id", "=", companyId).execute();
  }

  async create(
    trx: Transaction<TenantDB>,
    input: {
      companyId: string;
      key: string;
      url: string;
      variant: "original" | "thumb";
      mime: string;
      sizeBytes: number;
      sha256: string;
      isPrimary: boolean;
    }
  ) {
    const row = await trx
      .insertInto("company_logos")
      .values({
        company_id: input.companyId,
        key: input.key,
        url: input.url,
        variant: input.variant,
        mime: input.mime,
        size_bytes: input.sizeBytes,
        sha256: input.sha256,
        is_primary: input.isPrimary,
      })
      .returning(["id", "url", "key", "is_primary"])
      .executeTakeFirstOrThrow();

    return row;
  }
}