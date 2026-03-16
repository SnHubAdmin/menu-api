// src/shared/crypto/reset-token.ts
import { createHash, randomBytes } from "crypto";

export function generateResetToken() {
  // 32 bytes -> 64 chars hex (ok para URL)
  return randomBytes(32).toString("hex");
}

export function sha256Hex(input: string) {
  return createHash("sha256").update(input).digest("hex");
}