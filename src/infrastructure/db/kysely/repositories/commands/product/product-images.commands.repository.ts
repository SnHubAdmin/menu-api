// src/infrastructure/db/kysely/repositories/commands/product/product-images.commands.repository.ts
import type { Transaction } from "kysely";
import type { TenantDB } from "../../../client/tenant-db";

export class ProductImagesCommandsRepository {
  async setAllNotPrimary(trx: Transaction<TenantDB>, productId: string) {
    await trx.updateTable("product_images").set({ is_primary: false }).where("product_id", "=", productId).execute();
  }

  async create(
    trx: Transaction<TenantDB>,
    input: {
      productId: string;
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
      .insertInto("product_images")
      .values({
        product_id: input.productId,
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