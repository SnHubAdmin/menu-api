// src/core/value-objects/tenant-slug.ts
import { z } from "zod";

const TenantSlugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2)
  .max(50)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid tenant slug");

export type TenantSlug = z.infer<typeof TenantSlugSchema>;

export function parseTenantSlug(input: string): TenantSlug {
  return TenantSlugSchema.parse(input);
}

// slug -> tenant_<slug com _>
export function deriveTenantSchemaName(slug: TenantSlug) {
  const schema = `tenant_${slug.replace(/-/g, "_")}`;
  return schema;
}