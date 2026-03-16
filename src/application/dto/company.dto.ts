// src/application/dto/company.dto.ts
import { z } from "zod";

export const HexSchema = z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
const digitsOnly = (s: string) => s.replace(/\D/g, "");

export const CepSchema = z
  .preprocess((v) => {
    if (v == null) return undefined;
    const s = String(v).trim();
    if (s === "") return undefined;
    return digitsOnly(s);
  }, z.string().regex(/^\d{8}$/))
  .optional();

export const CnpjSchema = z
  .preprocess((v) => {
    if (v == null) return undefined;
    const s = String(v).trim();
    if (s === "") return undefined;
    return digitsOnly(s);
  }, z.string().regex(/^\d{14}$/))
  .optional();

export const CompanyAddressSchema = z
  .object({
    line1: z.string().min(1).max(160),
    line2: z.string().max(160).optional(),
    city: z.string().min(1).max(80),
    state: z.string().min(1).max(80),
    zip: z.string().max(20).optional(),
    country: z.string().min(1).max(80).default("BR"),
  })
  .passthrough();

export const CompanyContactSchema = z
  .object({
    phone: z.string().max(40).optional(),
    whatsapp: z.string().max(40).optional(),
    email: z.string().email().optional(),
    instagram: z.string().max(80).optional(),
    website: z.string().max(200).optional(),
  })
  .passthrough();

export const CompanyExtraSchema = z.record(z.string(), z.any()).optional();

export const CreateCompanySchema = z.object({
  name: z.string().trim().min(1).max(140),
  cnpj: CnpjSchema,
  cep: CepSchema,
  address: CompanyAddressSchema,
  contact: CompanyContactSchema.optional(),
  primary: HexSchema,
  extra: CompanyExtraSchema,
});

export const UpdateCompanySchema = CreateCompanySchema.extend({
  cnpj: CnpjSchema.optional().nullable(),
  cep: CepSchema.optional().nullable(),
  contact: CompanyContactSchema.optional().nullable(),
  extra: CompanyExtraSchema.optional().nullable(),
});

export type CreateCompanyInput = z.infer<typeof CreateCompanySchema>;
export type UpdateCompanyInput = z.infer<typeof UpdateCompanySchema> & { id: string };