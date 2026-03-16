// src/infrastructure/http/controllers/companies/upload-company-logo.controller.ts
import type { Context } from "hono";
import { createHash } from "crypto";
import { assertImageMime, assertMaxBytes } from "@/shared/validators/image";
import { R2Storage } from "@/infrastructure/storage/r2.storage";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CompanyLogosCommandsRepository } from "@/infrastructure/db/kysely/repositories/commands/companies/company-logos.commands.repository";
import { InfraError } from "@/shared/errors/app-error";

const MAX_BYTES = 5_000_000;

function extFromMime(mime: string): "webp" | "jpg" | "png" {
  if (mime === "image/webp") return "webp";
  if (mime === "image/png") return "png";
  return "jpg";
}

// key builder simples (pode mover pra shared/keys)
function buildCompanyLogoKey(input: { tenantSlug: string; companyId: string; ext: string }) {
  return `tenants/${input.tenantSlug}/company/${input.companyId}/${crypto.randomUUID()}_original.${input.ext}`;
}

export async function uploadCompanyLogoController(c: Context) {
  const tenant = c.get("tenant") as { slug: string; schemaName: string; id: string } | null;
  if (!tenant) return c.json({ message: "Tenant required" }, 400);

  const companyId = c.req.param("id");

  const form = await c.req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return c.json({ message: "file is required" }, 400);

  const exists = await withTenantDb<any, TenantDB>(c, (trx) =>
  trx.selectFrom("companies").select("id").where("id", "=", companyId).executeTakeFirst()
);
if (!exists) return c.json({ message: "Company not found" }, 404);

  const mime = assertImageMime(file.type);
  const size = file.size;
  assertMaxBytes(size, MAX_BYTES);

  const buffer = new Uint8Array(await file.arrayBuffer());
  const sha256 = createHash("sha256").update(buffer).digest("hex");

  const key = buildCompanyLogoKey({
    tenantSlug: tenant.slug,
    companyId,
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
      throw new InfraError("Falha ao enviar logo (credenciais do storage inválidas).", "R2_SIGNATURE_MISMATCH");
    }
    throw new InfraError("Falha ao enviar logo (storage indisponível).", "R2_UPLOAD_FAILED");
  }

  const logosRepo = new CompanyLogosCommandsRepository();

  const saved = await withTenantDb<any, TenantDB>(c, async (trx) => {
    await logosRepo.setAllNotPrimary(trx, companyId);

    return logosRepo.create(trx, {
      companyId,
      key,
      url,
      variant: "original",
      mime,
      sizeBytes: size,
      sha256,
      isPrimary: true,
    });
  });

  return c.json({ logo: saved }, 201);
}