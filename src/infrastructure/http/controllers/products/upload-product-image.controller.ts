// src/infrastructure/http/controllers/products/upload-product-image.controller.ts
import type { Context } from "hono";
import { createHash } from "crypto";
import { assertImageMime, assertMaxBytes } from "@/shared/validators/image";
import { buildProductImageKey } from "@/shared/keys/r2-keys";
import { R2Storage } from "@/infrastructure/storage/r2.storage";
import { ProductImagesCommandsRepository } from "@/infrastructure/db/kysely/repositories/commands/product/product-images.commands.repository";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { InfraError } from "@/shared/errors/app-error";


const MAX_BYTES = 5_000_000; // 5MB

function extFromMime(mime: string): "webp" | "jpg" | "png" {
  if (mime === "image/webp") return "webp";
  if (mime === "image/png") return "png";
  return "jpg";
}

export async function uploadProductImageController(c: Context) {
  const tenant = c.get("tenant") as { slug: string; schemaName: string; id: string } | null;
  if (!tenant) return c.json({ message: "Tenant required" }, 400);

  const productId = c.req.param("id");

  const form = await c.req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return c.json({ message: "file is required" }, 400);

  const mime = assertImageMime(file.type);
  const size = file.size;
  assertMaxBytes(size, MAX_BYTES);

  const buffer = new Uint8Array(await file.arrayBuffer());
  const sha256 = createHash("sha256").update(buffer).digest("hex");

  // R2 key
  const key = buildProductImageKey({
    tenantSlug: tenant.slug,
    productId,
    variant: "original",
    ext: extFromMime(mime),
  });

  const storage = new R2Storage();
let url: string;
try {
  const res = await storage.put({
    key,
    body: buffer,
    mime,
    cacheControl: "public, max-age=31536000, immutable",
  });
  url = res.url;
} catch (err: any) {
  const name = String(err?.name ?? "");
  if (name === "SignatureDoesNotMatch") {
    throw new InfraError("Falha ao enviar imagem (credenciais do storage inválidas).", "R2_SIGNATURE_MISMATCH");
  }
  throw new InfraError("Falha ao enviar imagem (storage indisponível).", "R2_UPLOAD_FAILED");
}

  const imagesRepo = new ProductImagesCommandsRepository();

  const saved = await withTenantDb<any, TenantDB>(c, async (trx) => {
    // marca todas como não primária
    await imagesRepo.setAllNotPrimary(trx, productId);

    // cria a nova como primária
    return imagesRepo.create(trx, {
      productId,
      key,
      url,
      variant: "original",
      mime,
      sizeBytes: size,
      sha256,
      isPrimary: true,
    });
  });

  return c.json({ image: saved }, 201);
}