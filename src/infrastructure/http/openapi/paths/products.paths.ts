// src/infrastructure/http/openapi/paths/products.paths.ts
export const productsPaths = {
  "/products": {
    post: {
      tags: ["Products"],
      summary: "Create product (protected)",
      security: [{ bearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: { $ref: "#/components/schemas/CreateProductRequest" } },
        },
      },
      responses: {
        "201": { description: "Created" },
        "401": { description: "Unauthorized" },
      },
    },
  },

  "/products/{id}": {
    put: {
      tags: ["Products"],
      summary: "Update product (protected)",
      security: [{ bearerAuth: [] }],
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: { $ref: "#/components/schemas/UpdateProductRequest" } },
        },
      },
      responses: {
        "200": { description: "OK" },
        "401": { description: "Unauthorized" },
      },
    },
  },

  "/products/{id}/image": {
    post: {
      tags: ["Products"],
      summary: "Upload product image (protected)",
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