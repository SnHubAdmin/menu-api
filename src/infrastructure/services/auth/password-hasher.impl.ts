// src/infrastructure/services/auth/password-hasher.impl.ts
import type { PasswordHasher } from "@/core/repositories/password-hasher";
import { hashPassword, verifyPassword } from "./password";

export class PasswordHasherImpl implements PasswordHasher {
  hash(plain: string) {
    return hashPassword(plain);
  }

  compare(plain: string, hash: string) {
    return verifyPassword(hash, plain);
  }
}