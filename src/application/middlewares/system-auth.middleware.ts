// src/application/middlewares/system-auth.middleware.ts
import type { Context, Next } from "hono";
import { AppError } from "@/shared/errors/app-error";
import { verifySystemToken } from "@/infrastructure/services/auth/system-jwt";

export type SystemAuthVariables = {
  systemUserId: string;
  systemRole: "system_admin";
};

type SystemClaims = {
  sub: string;
  role: "system_admin" | string;
};

export async function systemAuthMiddleware(
  c: Context<{ Variables: SystemAuthVariables }>,
  next: Next
) {
  const auth = c.req.header("authorization") ?? "";
  const [, token] = auth.split(" ");

  if (!token) throw new AppError("Missing system token", 401, "SYSTEM_UNAUTHORIZED");

  let payload: SystemClaims;
  try {
    const verified = await verifySystemToken(token);
    payload = verified.payload as any;
  } catch {
    throw new AppError("Invalid system token", 401, "SYSTEM_UNAUTHORIZED");
  }

  if (payload.role !== "system_admin") {
    throw new AppError("Insufficient permissions", 403, "SYSTEM_FORBIDDEN");
  }

  c.set("systemRole", "system_admin");
  c.set("systemUserId", payload.sub ?? "system");

  await next();
}