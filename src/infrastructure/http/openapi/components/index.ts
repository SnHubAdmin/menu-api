// src/infrastructure/http/openapi/components/index.ts
import { securitySchemes } from "./security";
import { schemas } from "./schemas";

export function buildComponents() {
  return {
    securitySchemes,
    schemas,
  };
}