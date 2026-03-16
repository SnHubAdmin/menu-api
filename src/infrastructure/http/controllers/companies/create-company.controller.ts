// src/infrastructure/http/controllers/companies/create-company.controller.ts
import type { Context } from "hono";
import { withTenantDb } from "@/application/factories/tenant-db";
import type { TenantDB } from "@/infrastructure/db/kysely/client/tenant-db";
import { CompaniesCommandsRepository } from "@/infrastructure/db/kysely/repositories/commands/companies/companies.commands.repository";
import { CompaniesQueriesRepository } from "@/infrastructure/db/kysely/repositories/queries/companies/companies.queries.repository";
import { CreateCompanyBodySchema } from "./company.schemas";
import { isPgUniqueViolation } from "@/shared/errors/pg";
import { CompanyAlreadyExistsError, CompanyCnpjConflictError } from "@/shared/errors/company.errors";


export async function createCompanyController(c: Context) {
 const body = CreateCompanyBodySchema.parse(await c.req.json());

  const cmd = new CompaniesCommandsRepository();
  const query = new CompaniesQueriesRepository();

  try {
    const created = await withTenantDb<any, TenantDB>(c, async (trx) => {
      const existing = await query.getCurrent(trx);
      if (existing) throw new CompanyAlreadyExistsError();

      return cmd.create(trx, {
        name: body.name,
        cnpj: body.cnpj ,
        cep: body.cep ,
        address: body.address,
        contact: body.contact ,
        primary: body.primary,
        extra: body.extra ,
      });
    });

    return c.json({ company: created }, 201);
  } catch (err) {
    if (isPgUniqueViolation(err)) {
      const msg = String((err as any)?.detail ?? "");
      if (msg.includes("companies_singleton_uq")) throw new CompanyAlreadyExistsError();
      if (msg.includes("companies_cnpj_uq")) throw new CompanyCnpjConflictError();
      throw new CompanyCnpjConflictError();
    }
    throw err;
  }
}