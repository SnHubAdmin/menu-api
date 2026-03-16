// src/infrastructure/http/openapi/components/schemas/product.schemas.ts
export const productSchemas = {
  CreateProductRequest: {
    type: "object",
    required: ["name", "price"],
    properties: {
      name: { type: "string" },
      description: { type: "string" },
      price: { type: "string", example: "12.50" },
      categoryId: { type: "string", format: "uuid", nullable: true },
      tags: { type: "array", items: { type: "string" } },
    },
  },
  UpdateProductRequest: { $ref: "#/components/schemas/CreateProductRequest" },
} as const;