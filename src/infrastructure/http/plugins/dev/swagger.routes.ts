// src/infrastructure/http/plugins/dev/swagger.routes.ts
import { Hono } from "hono";
import { swaggerUI } from "@hono/swagger-ui";
import { env } from "@/infrastructure/config/env";
import { buildOpenApiSpec } from "../../openapi";

export function swaggerRoutes() {
  const r = new Hono();

  r.get("/openapi.json", (c) => {
    const spec = buildOpenApiSpec({
      baseUrl: `http://${env.HTTP_HOST}:${env.HTTP_PORT}`,
    });
    return c.json(spec);
  });

  r.get(
    "/swagger",
    swaggerUI({
      url: "/openapi.json",
    })
  );

  return r;
}