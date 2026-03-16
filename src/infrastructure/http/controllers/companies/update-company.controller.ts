// src/infrastructure/http/controllers/companies/update-company.controller.ts
import type { Context } from "hono";
import { z } from "zod";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CompaniesCommandsRepository } from "@/infrastructure/db/kysely/repositories/commands/companies/companies.commands.repository";

import { UpdateCompanySchema } from "@/application/dto/company.dto";

const ParamsSchema = z.object({ id: z.string().uuid() });

export async function updateCompanyController(c: Context) {
  const { id } = ParamsSchema.parse({ id: c.req.param("id") });
  const body = UpdateCompanySchema.parse(await c.req.json());

  const repo = new CompaniesCommandsRepository();
  const updated = await withTenantDb<any, TenantDB>(c, (trx) =>
    repo.update(trx, {
      id,
      name: body.name,
      cnpj: body.cnpj ?? null,
      cep: body.cep ?? null,
      address: body.address,
      contact: body.contact ?? null,
      primary: body.primary,
      extra: body.extra ?? null,
    })
  );

  if (!updated) return c.json({ message: "Company not found" }, 404);
  return c.json({ company: updated });
}