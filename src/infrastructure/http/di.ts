// src/infrastructure/http/di.ts
import type { Context } from "hono";
import type { Variables } from "./types";
import { AppError } from "@/shared/errors/app-error";

function required<T>(value: T | undefined | null, key: string): T {
  if (value === undefined || value === null) {
    throw new AppError(
      `Missing dependency in request context: ${key}`,
      500,
      "DI_MISSING_DEPENDENCY"
    );
  }
  return value;
}

export function getDeps(c: Context<{ Variables: Variables }>) {
  return {
    publicDb: required(c.get("publicDb"), "publicDb"),
    bus: required(c.get("bus"), "bus"),

    createTenantCommand: required(c.get("createTenantCommand"), "createTenantCommand"),
    activateTenantCommand: required(c.get("activateTenantCommand"), "activateTenantCommand"),
    updateTenantCommand: required(c.get("updateTenantCommand"), "updateTenantCommand"),
    setTenantStatusCommand: required(c.get("setTenantStatusCommand"), "setTenantStatusCommand"),

    bootstrapTenantAdminCommand: required(
      c.get("bootstrapTenantAdminCommand"),
      "bootstrapTenantAdminCommand"
    ),

    loginCommand: required(c.get("loginCommand"), "loginCommand"),
    requestPasswordResetCommand: required(
      c.get("requestPasswordResetCommand"),
      "requestPasswordResetCommand"
    ),
    resetPasswordCommand: required(c.get("resetPasswordCommand"), "resetPasswordCommand"),
  };
}

export function getSystemDeps(c: Context<{ Variables: Variables }>) {
  return {
    systemLoginCommand: required(c.get("systemLoginCommand"), "systemLoginCommand"),
    createSystemUserCommand: required(c.get("createSystemUserCommand"), "createSystemUserCommand"),
    listSystemUsersQuery: required(c.get("listSystemUsersQuery"), "listSystemUsersQuery"),
    getSystemUserByIdQuery: required(c.get("getSystemUserByIdQuery"), "getSystemUserByIdQuery"),
    updateSystemUserCommand: required(c.get("updateSystemUserCommand"), "updateSystemUserCommand"),
  };
}

export function getProductDeps(c: Context<{ Variables: Variables }>) {
  return {
    createProductCommand: required(c.get("createProductCommand"), "createProductCommand"),
  };
}