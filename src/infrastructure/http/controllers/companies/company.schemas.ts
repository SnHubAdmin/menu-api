// src/infrastructure/http/controllers/companies/company.schemas.ts
import { z } from "zod";
import { CompanyAddressSchema, CompanyContactSchema, CompanyExtraSchema, HexSchema } from "@/application/dto/company.dto";

const digitsOnly = (s: string) => s.replace(/\D/g, "");

// ✅ aceita undefined e "" sem estourar
export const CnpjSchema = z
  .union([z.string(), z.undefined()])
  .transform((v) => {
    if (v === undefined) return undefined;
    const s = v.trim();
    if (s === "") return undefined;
    return digitsOnly(s);
  })
  .refine((v) => v === undefined || /^\d{14}$/.test(v), { message: "CNPJ deve ter 14 dígitos" });

export const CepSchema = z
  .union([z.string(), z.undefined()])
  .transform((v) => {
    if (v === undefined) return undefined;
    const s = v.trim();
    if (s === "") return undefined;
    return digitsOnly(s);
  })
  .refine((v) => v === undefined || /^\d{8}$/.test(v), { message: "CEP deve ter 8 dígitos" });

export const CreateCompanyBodySchema = z.object({
  name: z.string().trim().min(1).max(140),
  cnpj: CnpjSchema.optional(), // ✅ agora de fato opcional
  cep: CepSchema.optional(),
  address: CompanyAddressSchema,
  contact: CompanyContactSchema.optional(),
  primary: HexSchema,
  extra: CompanyExtraSchema.optional(),
});