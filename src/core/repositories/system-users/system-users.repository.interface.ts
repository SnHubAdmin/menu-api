// src/core/repositories/system-users/system-users.repository.interface.ts
export type SystemUser = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  status: "ACTIVE" | "INACTIVE" | string;
};

export interface ISystemUsersRepository {
  findByEmail(email: string): Promise<SystemUser | null>;
}