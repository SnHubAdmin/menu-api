// src/core/use-cases/tenants/users/reset-password.command.ts
import type { UsersRepository } from "@/core/repositories";
import type { PasswordResetsRepository } from "@/core/repositories/users/password-resets.repository";
import type { PasswordHasher } from "@/core/repositories/password-hasher";
import { sha256Hex } from "@/shared/crypto/reset-token";
import { AppError } from "@/shared/errors/app-error";

export class ResetPasswordCommand {
  constructor(
    private readonly usersRepo: UsersRepository,
    private readonly resetsRepo: PasswordResetsRepository,
    private readonly passwordHasher: PasswordHasher
  ) {}

  async execute(input: { tenantId: string; token: string; newPassword: string }) {
    const tokenHash = sha256Hex(input.token);
    const reset = await this.resetsRepo.findValidByTokenHash({ tokenHash });

    if (!reset) throw new AppError("Invalid or expired token", 400, "INVALID_RESET_TOKEN");
    if (reset.tenantId !== input.tenantId)
      throw new AppError("Invalid or expired token", 400, "INVALID_RESET_TOKEN");

    const user = await this.usersRepo.findById({ tenantId: input.tenantId, userId: reset.userId });
    if (!user || !user.isActive)
      throw new AppError("Invalid or expired token", 400, "INVALID_RESET_TOKEN");

    const newHash = await this.passwordHasher.hash(input.newPassword);

    await this.usersRepo.updatePasswordHash({
      tenantId: input.tenantId,
      userId: user.id,
      passwordHash: newHash,
    });

    await this.resetsRepo.markUsed({ id: reset.id, usedAt: new Date() });

    return { ok: true };
  }
}