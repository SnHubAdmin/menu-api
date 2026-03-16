// src/shared/keys/r2-keys.ts
import { randomUUID } from "crypto";

export function buildProductImageKey(input: {
  tenantSlug: string;
  productId: string;
  variant: "original" | "thumb";
  ext: "webp" | "jpg" | "png";
}) {
  const id = randomUUID();
  return `tenants/${input.tenantSlug}/products/${input.productId}/${id}_${input.variant}.${input.ext}`;
}