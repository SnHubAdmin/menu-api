// src/core/use-cases/system-users/commands/system-login/system-login.command.ts
import { AppError } from "@/shared/errors/app-error";
import type { PasswordHasher } from "@/core/repositories/password-hasher";
import type { ISystemUsersRepository } from "@/core/repositories/system-users/system-users.repository.interface";

export type SystemLoginInput = {
  email: string;
  password: string;
};

export type SystemLoginOutput = {
  accessToken: string;
};

export class SystemLoginCommand {
  constructor(
    private readonly repo: ISystemUsersRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly signToken: (claims: { sub: string; role: "system_admin" }) => Promise<string>
  ) {}

  async execute(input: SystemLoginInput): Promise<SystemLoginOutput> {
    const email = input.email.trim().toLowerCase();

    const user = await this.repo.findByEmail(email);
    if (!user) throw new AppError("Invalid credentials", 401, "SYSTEM_INVALID_CREDENTIALS");

    if (user.status !== "ACTIVE") {
      throw new AppError("System user inactive", 403, "SYSTEM_USER_INACTIVE");
    }

    const ok = await this.passwordHasher.compare(input.password, user.passwordHash);
    if (!ok) throw new AppError("Invalid credentials", 401, "SYSTEM_INVALID_CREDENTIALS");

    const accessToken = await this.signToken({ sub: user.id, role: "system_admin" });
    return { accessToken };
  }
}