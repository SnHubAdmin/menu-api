// src/infrastructure/http/types.ts
import type { Kysely } from "kysely";
import type { PublicDB } from "../db/kysely/client/db";
import type { CreateTenantCommand } from "../../core/use-cases/tenants/commands/create-tenant.command";
import type { ActivateTenantCommand } from "../../core/use-cases/tenants/commands/activate-tenant.command";
import type { LoginCommand } from "@/core/use-cases/tenants/users/login.command";
import type { RequestPasswordResetCommand } from "@/core/use-cases/tenants/users/request-password-reset.command";
import type { ResetPasswordCommand } from "@/core/use-cases/tenants/users/reset-password.command";
import type { BootstrapTenantAdminCommand } from "@/core/use-cases/tenants/commands/bootstrap-tenant-admin.command";
import type { UpdateTenantCommand } from "@/core/use-cases/tenants/commands/update-tenant.command";
import type { InMemoryEventBus } from "../messaging/event-bus";
import type { GetTenantBySlugQuery } from "@/core/use-cases/tenants/queries/get-tenant-by-slug.query";
import type { SystemLoginCommand } from "@/core/use-cases/system-user/commands/system-login.command.type";
import type { CreateSystemUserCommand } from "@/core/use-cases/system-user/commands/create-system-user.command.type";
import type { ListSystemUsersQuery } from "@/core/use-cases/system-user/queries/list-system-users.query.type";
import type { GetSystemUserByIdQuery } from "@/core/use-cases/system-user/queries/get-system-user-by-id.query.type";
import type { UpdateSystemUserCommand } from "@/core/use-cases/system-user/commands/update-system-user.command.type";
import type { CreateProductInput } from "@/application/dto/product.dto";
import type { CreateProductCommand } from "@/core/use-cases/products/commands/create-product.command";
import type { SetTenantStatusCommand } from "@/core/use-cases/tenants/commands";

export type TenantContext = null | { id: string; slug: string; schemaName: string };

export type Variables = {
  requestId: string;
  responseTimeMs: number;

  publicDb: Kysely<PublicDB>;
  tenant: TenantContext;

  // ✅ adiciona DI do event bus + command
  bus: InMemoryEventBus;
  createTenantCommand: CreateTenantCommand;
  setTenantStatusCommand: SetTenantStatusCommand;
  activateTenantCommand: ActivateTenantCommand;
  bootstrapTenantAdminCommand: BootstrapTenantAdminCommand;
  getTenantBySlugQuery: GetTenantBySlugQuery

updateTenantCommand: UpdateTenantCommand;

  //Login
  loginCommand: LoginCommand;
requestPasswordResetCommand: RequestPasswordResetCommand;
resetPasswordCommand: ResetPasswordCommand;

  userId: string;
userRole: string;


//System
  systemUserId: string;
  systemRole: "system_admin";
  systemLoginCommand: SystemLoginCommand;
  createSystemUserCommand: CreateSystemUserCommand;
  listSystemUsersQuery: ListSystemUsersQuery;
  getSystemUserByIdQuery: GetSystemUserByIdQuery;
  updateSystemUserCommand: UpdateSystemUserCommand;
  
  createProductCommand: CreateProductCommand;
};
