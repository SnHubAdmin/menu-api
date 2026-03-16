// src/core/repositories/users/users.repository.ts
export type PublicUser = {
  id: string;
  tenantId: string;
  email: string;
  passwordHash: string;

  fotoPerfil: string | null;
  name: string;
  lastName: string;
  role: string;
  phoneNumber: string | null;

  isActive: boolean;
  isEmailVerified: boolean;
  lastLoginAt: Date | null;

  createdAt: Date;
  updatedAt: Date;
};

export interface UsersRepository {
  findByTenantAndEmail(input: { tenantId: string; email: string }): Promise<PublicUser | null>;
  findById(input: { tenantId: string; userId: string }): Promise<PublicUser | null>;
  updateLastLoginAt(input: { tenantId: string; userId: string; at: Date }): Promise<void>;
  updatePasswordHash(input: { tenantId: string; userId: string; passwordHash: string }): Promise<void>;
}