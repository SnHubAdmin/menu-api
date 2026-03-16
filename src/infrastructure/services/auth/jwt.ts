// src/infrastructure/services/auth/jwt.ts
import { SignJWT, jwtVerify } from "jose";
import { env } from "../../config/env";

const secret = new TextEncoder().encode(env.JWT_SECRET);

export type AccessTokenClaims = {
  sub: string;   // userId
  tid: string;   // tenantId
  tslug: string; // tenantSlug
  tsch: string;  // tenantSchema
  role: string;  // role
};

export async function signAccessToken(claims: AccessTokenClaims) {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + env.JWT_ACCESS_TTL_MIN * 60;

  return new SignJWT({ ...claims })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(env.JWT_ISSUER)
    .setAudience(env.JWT_AUDIENCE)
    .setIssuedAt(now)
    .setExpirationTime(exp)
    .sign(secret);
}

export async function verifyAccessToken(token: string) {
  return jwtVerify(token, secret, { issuer: env.JWT_ISSUER, audience: env.JWT_AUDIENCE });
}