// src/infrastructure/http/openapi/components/security.ts
export const securitySchemes = {
  bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
  systemBearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
} as const;