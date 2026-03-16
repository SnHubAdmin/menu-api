// src/infrastructure/http/openapi/paths/auth.paths.ts
export const authPaths = {
  "/auth/login": {
    post: {
      tags: ["Auth"],
      summary: "Login",
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: { $ref: "#/components/schemas/LoginRequest" } },
        },
      },
      responses: {
        "200": { description: "OK" },
        "401": { description: "Unauthorized" },
      },
    },
  },
} as const;