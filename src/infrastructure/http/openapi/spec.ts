// src/infrastructure/http/openapi/spec.ts
import { buildComponents } from "./components";
import { buildPaths } from "./paths";
import { tags } from "./tags";


export function buildOpenApiSpec(input: { baseUrl: string }) {
  return {
    openapi: "3.0.3",
    info: {
      title: "Cardapio Online API",
      version: "0.1.0",
      description: "Swagger UI (DEV only).",
    },
    servers: [{ url: input.baseUrl }],
    tags,
    components: buildComponents(),
    paths: buildPaths(),
  };
}