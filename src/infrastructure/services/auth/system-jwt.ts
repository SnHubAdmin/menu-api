// src/infrastructure/services/auth/system-jwt.ts
import { SignJWT, jwtVerify } from "jose";
import { env } from "@/infrastructure/config/env";

const secret = new TextEncoder().encode(env.SYSTEM_JWT_SECRET);

export type SystemTokenClaims = {
  sub: string;
  role: string;
};

export async function signSystemToken(claims: SystemTokenClaims) {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + env.SYSTEM_JWT_TTL_MIN * 60;

  return new SignJWT({ ...claims })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(env.SYSTEM_JWT_ISSUER)
    .setAudience(env.SYSTEM_JWT_AUDIENCE)
    .setIssuedAt(now)
    .setExpirationTime(exp)
    .sign(secret);
}

export async function verifySystemToken(token: string) {
  return jwtVerify(token, secret, {
    issuer: env.SYSTEM_JWT_ISSUER,
    audience: env.SYSTEM_JWT_AUDIENCE,
  });
}