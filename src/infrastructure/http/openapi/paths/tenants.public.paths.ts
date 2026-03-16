// src/infrastructure/http/openapi/paths/tenants.public.paths.ts
export const tenantsPublicPaths = {
  "/tenants": {
    post: {
      tags: ["Tenants"],
      summary: "Create tenant (inactive)",
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: { $ref: "#/components/schemas/CreateTenantRequest" } },
        },
      },
      responses: {
        "201": {
          description: "Created",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: { tenant: { $ref: "#/components/schemas/TenantResponse" } },
              },
            },
          },
        },
        "409": { description: "Conflict (slug already exists)" },
      },
    },
  },

  "/tenants/{slug}": {
    get: {
      tags: ["Tenants"],
      summary: "Get tenant by slug (public validation)",
      parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string", example: "ju-marmataria" } }],
      responses: {
        "200": {
          description: "OK",
          content: {
            "application/json": {
              schema: { type: "object", properties: { tenant: { $ref: "#/components/schemas/TenantResponse" } } },
            },
          },
        },
        "404": { description: "Tenant not found" },
      },
    },
  },
} as const;