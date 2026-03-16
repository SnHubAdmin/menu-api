// src/infrastructure/http/openapi/paths/companies.paths.ts
export const companiesPaths = {
  "/company": {
    get: {
      tags: ["Companies"],
      summary: "Get company (tenant) or list tenants (root)",
      responses: { "200": { description: "OK" } },
    },
    post: {
      tags: ["Companies"],
      summary: "Create company (protected)",
      security: [{ bearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: { $ref: "#/components/schemas/CreateCompanyRequest" } },
        },
      },
      responses: {
        "201": { description: "Created" },
        "401": { description: "Unauthorized" },
      },
    },
  },

  "/company/{id}/logo": {
    post: {
      tags: ["Companies"],
      summary: "Upload company logo (protected)",
      security: [{ bearerAuth: [] }],
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
      requestBody: {
        required: true,
        content: {
          "multipart/form-data": {
            schema: {
              type: "object",
              properties: { file: { type: "string", format: "binary" } },
              required: ["file"],
            },
          },
        },
      },
      responses: {
        "201": { description: "Created" },
        "401": { description: "Unauthorized" },
      },
    },
  },
} as const;