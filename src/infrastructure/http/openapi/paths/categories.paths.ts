// src/infrastructure/http/openapi/paths/categories.paths.ts
export const categoriesPaths = {
  "/categories": {
    get: {
      tags: ["Categories"],
      summary: "Search categories (protected)",
      security: [{ bearerAuth: [] }],
      responses: {
        "200": { description: "OK" },
        "401": { description: "Unauthorized" },
      },
    },
    post: {
      tags: ["Categories"],
      summary: "Create category (protected)",
      security: [{ bearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: { $ref: "#/components/schemas/CreateCategoryRequest" } },
        },
      },
      responses: {
        "201": { description: "Created" },
        "401": { description: "Unauthorized" },
      },
    },
  },
} as const;