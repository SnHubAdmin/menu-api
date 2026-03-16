// src/main.ts
import { env } from "./infrastructure/config/env";
import { createServer } from "./infrastructure/http/server";
import { logger } from "./infrastructure/logger/pino";

const app = createServer();

logger.info({ host: env.HTTP_HOST, port: env.HTTP_PORT }, "HTTP server starting");

export default {
  port: env.HTTP_PORT,
  fetch: app.fetch,
};