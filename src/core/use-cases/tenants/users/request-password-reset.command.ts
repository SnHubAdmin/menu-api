// src/core/use-cases/tenants/request-password-reset.command.ts

import type { UsersRepository } from "@/core/repositories";
import type { PasswordResetsRepository } from "@/core/repositories/users/password-resets.repository";
import { env } from "@/infrastructure/config/env";
import type { SmtpMailer } from "@/infrastructure/messaging/smtp-mailer";
import { generateResetToken, sha256Hex } from "@/shared/crypto/reset-token";


export class RequestPasswordResetCommand {
  constructor(
    private readonly usersRepo: UsersRepository,
    private readonly resetsRepo: PasswordResetsRepository,
    private readonly mailer: SmtpMailer
  ) {}

  async execute(input: { tenantId: string; tenantSlug: string; email: string }) {
    const user = await this.usersRepo.findByTenantAndEmail({ tenantId: input.tenantId, email: input.email });

    // Sempre responde ok (não enumera email)
    if (!user || !user.isActive) return { ok: true };

    // invalida resets antigos (single active)
    await this.resetsRepo.invalidateAllForUser({ tenantId: input.tenantId, userId: user.id });

    const token = generateResetToken();
    const tokenHash = sha256Hex(token);
    const expiresAt = new Date(Date.now() + env.RESET_TOKEN_TTL_MIN * 60_000);

    await this.resetsRepo.create({ tenantId: input.tenantId, userId: user.id, tokenHash, expiresAt });

    const resetUrl = `${env.APP_PUBLIC_BASE_URL}/reset-password?token=${token}&tenant=${encodeURIComponent(
      input.tenantSlug
    )}`;

   try {
  await this.mailer.sendPasswordReset(user.email, resetUrl);
} catch (err: any) {
  // não vazar dados sensíveis
  // mas logar para você diagnosticar
  console.error("SMTP_SEND_FAILED:", err?.message);
}
return { ok: true };
  }
}