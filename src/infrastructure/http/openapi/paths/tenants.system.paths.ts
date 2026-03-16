// src/infrastructure/http/openapi/paths/tenants.system.paths.ts
export const tenantsSystemPaths = {
  "/system/tenants/{slug}/activate": {
    post: {
      tags: ["System"],
      summary: "Activate tenant (System Admin)",
      security: [{ systemBearerAuth: [] }],
      parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string", example: "ju-marmataria" } }],
      responses: {
        "200": {
          description: "OK",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: { tenant: { $ref: "#/components/schemas/TenantResponse" } },
              },
            },
          },
        },
        "401": { description: "Unauthorized" },
        "403": { description: "Forbidden" },
        "404": { description: "Tenant not found" },
      },
    },
  },

  "/system/tenants/{slug}": {
    get: {
      tags: ["System"],
      summary: "Get tenant by slug (System Admin)",
      security: [{ systemBearerAuth: [] }],
      parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string", example: "ju-marmataria" } }],
      responses: {
        "200": { description: "OK" },
        "401": { description: "Unauthorized" },
        "403": { description: "Forbidden" },
        "404": { description: "Tenant not found" },
      },
    },
    patch: {
      tags: ["System"],
      summary: "Update tenant lifecycle (System Admin) — only deactivation supported",
      security: [{ systemBearerAuth: [] }],
      parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string", example: "ju-marmataria" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: { isActive: { type: "boolean", example: false } },
            },
          },
        },
      },
      responses: {
        "200": { description: "OK" },
        "400": { description: "Validation / business rule" },
        "401": { description: "Unauthorized" },
        "403": { description: "Forbidden" },
        "404": { description: "Tenant not found" },
      },
    },
  },

  // DEV-only mas continua aqui se quiser documentar
  "/tenants/{slug}/bootstrap-admin": {
    post: {
      tags: ["Dev"],
      summary: "Bootstrap tenant admin (DEV only)",
      parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string", example: "ju-marmataria" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: { $ref: "#/components/schemas/BootstrapAdminRequest" } },
        },
      },
      responses: {
        "200": {
          description: "OK",
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/BootstrapAdminResponse" } },
          },
        },
        "400": { description: "Tenant inactive / validation error" },
        "409": { description: "User already exists" },
      },
    },
  },
} as const;