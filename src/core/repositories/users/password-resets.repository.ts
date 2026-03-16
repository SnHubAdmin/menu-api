// src/core/repositories/users/password-resets.repository.ts
export type PasswordReset = {
  id: string;
  tenantId: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  usedAt: Date | null;
  createdAt: Date;
};

export interface PasswordResetsRepository {
  create(input: { tenantId: string; userId: string; tokenHash: string; expiresAt: Date }): Promise<void>;
  findValidByTokenHash(input: { tokenHash: string }): Promise<PasswordReset | null>;
  markUsed(input: { id: string; usedAt: Date }): Promise<void>;
  invalidateAllForUser(input: { tenantId: string; userId: string }): Promise<void>;
}