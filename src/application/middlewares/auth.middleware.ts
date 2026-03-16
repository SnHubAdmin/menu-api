// src/application/middlewares/auth.middleware.ts
import { verifyAccessToken } from "@/infrastructure/services/auth/jwt";
import { AppError } from "@/shared/errors/app-error";
import type { MiddlewareHandler } from "hono";


export const authMiddleware: MiddlewareHandler = async (c, next) => {
  const auth = c.req.header("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return c.json({ message: "Não autenticado", code: "UNAUTHORIZED" }, 401);

  const tenant = c.get("tenant") as null | { id: string; slug: string; schemaName: string };
  if (!tenant) return c.json({ message: "Tenant obrigatório", code: "TENANT_REQUIRED" }, 400);

  let payload: any;
  try {
    const verified = await verifyAccessToken(token);
    payload = verified.payload;
  } catch (err: any) {
    const name = String(err?.name ?? "");
    // jose usa JWTExpired / JOSEError / JWTInvalid etc.
    if (name === "JWTExpired") {
      throw new AppError("Sessão expirada. Faça login novamente.", 401, "TOKEN_EXPIRED");
    }
    throw new AppError("Token inválido. Faça login novamente.", 401, "TOKEN_INVALID");
  }

  const tid = String(payload.tid ?? "");
  const tslug = String(payload.tslug ?? "");
  const tsch = String(payload.tsch ?? "");

  if (tid !== tenant.id || tslug !== tenant.slug || tsch !== tenant.schemaName) {
    return c.json({ message: "Acesso negado para este tenant", code: "TENANT_MISMATCH" }, 403);
  }

  c.set("userId", String(payload.sub ?? ""));
  c.set("userRole", String(payload.role ?? ""));
  await next();
};