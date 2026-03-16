// src/infrastructure/http/server.ts
import { Hono } from "hono";
import { logger } from "../logger/pino";

import { createPgPool } from "../db/kysely/client/pool";
import { createDbFactories } from "../db/kysely/client/factory";

import { requestContextMiddleware } from "../../application/middlewares/request-context.middleware";
import { httpLoggerMiddleware } from "../../application/middlewares/logger.middleware";
import { tenantMiddleware } from "../../application/middlewares/tenant.middleware";

import { InMemoryEventBus } from "../messaging/event-bus";
import { SchemaManager } from "../db/kysely/client/schema-manager";
import { createTenantProvisionedHandler } from "../db/drizzle/tenant-provisioned.handler";

import { CreateTenantCommand } from "../../core/use-cases/tenants/commands/create-tenant.command";

import type { Variables } from "./types";
import { publicRoutes } from "./plugins/public.routes";
import { ActivateTenantCommand } from "../../core/use-cases/tenants/commands/activate-tenant.command";
import { LoginCommand } from "@/core/use-cases/tenants/users/login.command";
import { RequestPasswordResetCommand } from "@/core/use-cases/tenants/users/request-password-reset.command";
import { ResetPasswordCommand } from "@/core/use-cases/tenants/users/reset-password.command";
import { UsersRepositoryImpl } from "../db/kysely/repositories/queries/users.repository.impl";
import { PasswordResetsRepositoryImpl } from "../db/kysely/repositories/commands/users/password-resets.repository.impl";
import { SmtpMailer } from "../messaging/smtp-mailer";
import { BootstrapTenantAdminCommand } from "@/core/use-cases/tenants/commands/bootstrap-tenant-admin.command";
import { UsersCommandsRepositoryImpl } from "../db/kysely/repositories/commands/users/users.commands.repository.impl";
import { authRoutes } from "./plugins/auth.routes";
import { devRoutes } from "./plugins/dev/dev.routes";
import { tenantRoutes } from "./plugins/tenant.routes";
import { TenantMigrator } from "../db/drizzle/tenant-migrator";
import { httpErrorBoundary } from "./error-boundary";
import { SetTenantStatusCommand, UpdateTenantCommand } from "@/core/use-cases/tenants/commands";
import { env } from "../config/env";
import { GetTenantBySlugQuery } from "@/core/use-cases/tenants/queries/get-tenant-by-slug.query";
import { PasswordHasherImpl } from "../services/auth/password-hasher.impl";
import { systemRoutes } from "./plugins/system.routes";
import { ProductsCommandsRepository } from "../db/kysely/repositories/queries/products/products.commands.repository";
import { CategoriesQueriesRepository } from "../db/kysely/repositories/queries/category/categories.queries.repository";
import { CreateProductCommand } from "@/core/use-cases/products/commands/create-product.command";
import { TenantRepositoryPg } from "../db/kysely/repositories/commands/tenant.repository.pg";
import { SystemUsersRepositoryPg } from "../db/kysely/repositories/queries/system-users/system-users.repository.pg";
import { SystemLoginCommand } from "@/core/use-cases/system-user/commands/system-login.command";
import { signSystemToken } from "../services/auth/system-jwt";
import { TenantProvisionerService } from "../db/drizzle/tenant-provisioner.service";
import { cors } from "hono/cors";

export function createServer() {
  const app = new Hono<{ Variables: Variables }>();



const allowedOriginsFromEnv = (env.CORS_ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const localhostDevOrigins = [
  "http://localhost:4200",
  "http://127.0.0.1:4200",
  "http://localhost:4300",
  "http://127.0.0.1:4300",
];

const isAllowedDevLocalOrigin = (origin: string): boolean => {
  if (localhostDevOrigins.includes(origin)) {
    return true;
  }

  try {
    const url = new URL(origin);
    const isLocalhostDomain =
      url.protocol === "http:" &&
      (url.hostname === "localhost" ||
        url.hostname === "127.0.0.1" ||
        url.hostname.endsWith(".localhost"));

    const isAllowedPort = url.port === "4200" || url.port === "4300";

    return isLocalhostDomain && isAllowedPort;
  } catch {
    return false;
  }
};

const allowedOrigins = new Set<string>(allowedOriginsFromEnv);

app.use(
  "*",
  cors({
    origin: (origin) => {
      if (!origin) return origin;

      if (allowedOrigins.has(origin)) {
        return origin;
      }

      if (env.NODE_ENV === "development" && env.CORS_ALLOW_LOCALHOST_IN_DEV) {
        if (isAllowedDevLocalOrigin(origin)) {
          return origin;
        }
      }

      return "";
    },
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization", "X-Tenant-Slug"],
    exposeHeaders: ["Content-Length", "Content-Type"],
    maxAge: 600,
  })
);
  // infra singletons
  const pool = createPgPool();
  const { publicDb } = createDbFactories(pool);

  // event bus + onboarding wiring
  const bus = new InMemoryEventBus();
  const schemaManager = new SchemaManager(publicDb as any);
  const tenantMigrator = new TenantMigrator(publicDb as any);
  bus.on("TenantProvisioned", createTenantProvisionedHandler(schemaManager, tenantMigrator));

  // use-cases
  const tenantRepo = new TenantRepositoryPg(publicDb);
  const createTenantCommand = new CreateTenantCommand(tenantRepo, bus);
  const activateTenantCommand = new ActivateTenantCommand(tenantRepo, bus);
const usersQueryRepo = new UsersRepositoryImpl(publicDb);
const usersCmdRepo = new UsersCommandsRepositoryImpl(publicDb);
const updateTenantCommand = new UpdateTenantCommand(tenantRepo);
const getTenantBySlugQuery = new GetTenantBySlugQuery(tenantRepo);
const tenantProvisioner = new TenantProvisionerService(schemaManager, tenantMigrator);
const systemUsersRepo = new SystemUsersRepositoryPg(publicDb);
const setTenantStatusCommand = new SetTenantStatusCommand(tenantRepo, tenantProvisioner);
//Dev
const passwordHasher = new PasswordHasherImpl();
const bootstrapTenantAdminCommand = new BootstrapTenantAdminCommand(
  tenantRepo,
  usersQueryRepo,
  usersCmdRepo,
  passwordHasher
);
//End-ed
const systemLoginCommand = new SystemLoginCommand(
  systemUsersRepo,
  passwordHasher,
  async ({ sub, role }) => signSystemToken({ sub, role })
);

  const usersRepo = new UsersRepositoryImpl(publicDb);
const resetsRepo = new PasswordResetsRepositoryImpl(publicDb);
const mailer = new SmtpMailer();
mailer.verify().catch((err) => {
  logger.error({ err: { message: err.message, stack: err.stack } }, "SMTP verify failed");
});
const loginCommand = new LoginCommand(usersRepo, passwordHasher);
const requestPasswordResetCommand = new RequestPasswordResetCommand(usersRepo, resetsRepo, mailer);
const resetPasswordCommand = new ResetPasswordCommand(usersRepo, resetsRepo, passwordHasher);
//PRODUCT & Category
const productsCmdRepo = new ProductsCommandsRepository();
  const categoriesQryRepo = new CategoriesQueriesRepository();
  const createProductCommand = new CreateProductCommand(productsCmdRepo, categoriesQryRepo);


  // =========================================================
  // Middlewares (ordem é LEI)
  // =========================================================
  app.use("*", requestContextMiddleware);
  app.use("*", httpLoggerMiddleware);
  // DI no context
app.use("*", async (c, next) => {
  c.set("publicDb", publicDb);
  c.set("bus", bus);

  // Tenants
  c.set("createTenantCommand", createTenantCommand);
  c.set("activateTenantCommand", activateTenantCommand);
  c.set("updateTenantCommand", updateTenantCommand);
  c.set("bootstrapTenantAdminCommand", bootstrapTenantAdminCommand);
  c.set("getTenantBySlugQuery", getTenantBySlugQuery);
  // Auth
  c.set("loginCommand", loginCommand);
  c.set("requestPasswordResetCommand", requestPasswordResetCommand);
  c.set("resetPasswordCommand", resetPasswordCommand);

   c.set("createProductCommand", createProductCommand);
   c.set("setTenantStatusCommand", setTenantStatusCommand);
    c.set("systemLoginCommand", systemLoginCommand);
  await next();
});

  // tenant resolver depois do publicDb existir
  app.use("*", tenantMiddleware);

  // =========================================================
  // Routes
  // =========================================================
app.route("/", publicRoutes());
app.route("/", authRoutes());
if (env.NODE_ENV === "development") {
  app.route("/", devRoutes());
}
app.route("/system", systemRoutes());
app.route("/", tenantRoutes());  

  // =========================================================
  // Error boundary
  // =========================================================
app.onError((err, c) => httpErrorBoundary(err, c));

  return app;
}