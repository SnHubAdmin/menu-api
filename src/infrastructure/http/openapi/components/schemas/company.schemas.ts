// src/infrastructure/http/openapi/components/schemas/company.schemas.ts
export const companySchemas = {
  CompanyAddress: {
    type: "object",
    required: ["line1", "city", "state", "country"],
    properties: {
      line1: { type: "string" },
      line2: { type: "string" },
      city: { type: "string" },
      state: { type: "string" },
      zip: { type: "string" },
      country: { type: "string", default: "BR" },
    },
    additionalProperties: true,
  },

  CompanyContact: {
    type: "object",
    properties: {
      phone: { type: "string" },
      whatsapp: { type: "string" },
      email: { type: "string", format: "email" },
      instagram: { type: "string" },
      website: { type: "string" },
    },
    additionalProperties: true,
  },

  CreateCompanyRequest: {
    type: "object",
    required: ["name", "address", "primary"],
    properties: {
      name: { type: "string" },
      cnpj: { type: "string", description: "14 digits" },
      cep: { type: "string" },
      address: { $ref: "#/components/schemas/CompanyAddress" },
      contact: { $ref: "#/components/schemas/CompanyContact" },
      primary: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" },
      extra: { type: "object", additionalProperties: true },
    },
  },

  UpdateCompanyRequest: { $ref: "#/components/schemas/CreateCompanyRequest" },
} as const;