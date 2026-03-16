// src/infrastructure/http/openapi/components/schemas/tenant.schemas.ts
export const tenantSchemas = {
  CreateTenantRequest: {
    type: "object",
    required: ["slug"],
    properties: {
      slug: { type: "string", example: "ju-marmataria", minLength: 2, maxLength: 60 },
    },
  },

  TenantResponse: {
    type: "object",
    required: ["id", "slug", "schemaName", "isActive", "createdAt"],
    properties: {
      id: { type: "string", format: "uuid" },
      slug: { type: "string" },
      schemaName: { type: "string", example: "tenant_ju_marmataria" },
      isActive: { type: "boolean" },
      createdAt: { type: "string", format: "date-time" },
    },
  },

  BootstrapAdminRequest: {
    type: "object",
    required: ["slug", "email", "password", "name", "lastName"],
    properties: {
      slug: { type: "string", example: "ju-marmataria" },
      email: { type: "string", format: "email", example: "admin@ju.com" },
      password: { type: "string", minLength: 8, example: "SenhaForte123" },
      name: { type: "string", example: "Ju" },
      lastName: { type: "string", example: "Marmataria" },
      phoneNumber: { type: "string", example: "+55 13 99999-9999" },
      fotoPerfil: { type: "string", format: "uri", example: "https://exemplo.com/foto.png" },
    },
  },

  BootstrapAdminResponse: {
    type: "object",
    required: ["id", "tenantId", "email", "name", "lastName", "role", "isEmailVerified", "createdAt"],
    properties: {
      id: { type: "string", format: "uuid" },
      tenantId: { type: "string", format: "uuid" },
      email: { type: "string", format: "email" },
      name: { type: "string" },
      lastName: { type: "string" },
      role: { type: "string", example: "admin" },
      phoneNumber: { type: "string", nullable: true },
      fotoPerfil: { type: "string", nullable: true },
      isEmailVerified: { type: "boolean" },
      createdAt: { type: "string", format: "date-time" },
    },
  },
} as const;