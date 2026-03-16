// src/infrastructure/http/openapi/components/schemas/category.schemas.ts
export const categorySchemas = {
  CreateCategoryRequest: {
    type: "object",
    required: ["name"],
    properties: {
      name: { type: "string" },
      description: { type: "string" },
    },
  },
  UpdateCategoryRequest: { $ref: "#/components/schemas/CreateCategoryRequest" },
} as const;