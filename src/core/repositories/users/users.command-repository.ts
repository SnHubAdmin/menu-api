import type { PublicUser } from "./users.repository";

// src/core/repositories/users/users.command-repository.ts
export interface UsersCommandRepository {
  createAdmin(input: {
    tenantId: string;
    email: string;
    passwordHash: string;
    name: string;
    lastName: string;
    phoneNumber?: string | null;
    fotoPerfil?: string | null;
    isEmailVerified?: boolean;
  }): Promise<PublicUser>;
}