// src/core/use-cases/tenants/users/login.command.ts
import type { UsersRepository } from "@/core/repositories";
import type { PasswordHasher } from "@/core/repositories/password-hasher";
import { AppError } from "@/shared/errors/app-error";
import { signAccessToken } from "@/infrastructure/services/auth/jwt"; // ⚠️ vamos manter por enquanto (próximo passo)
import type { LoginCommandInput, LoginCommandOutput } from "../../commands";

export class LoginCommand {
  constructor(
    private readonly usersRepo: UsersRepository,
    private readonly passwordHasher: PasswordHasher
  ) {}

  async execute(input: LoginCommandInput): Promise<LoginCommandOutput> {
    const user = await this.usersRepo.findByTenantAndEmail({
      tenantId: input.tenantId,
      email: input.email,
    });

    if (!user || !user.isActive) {
      throw new AppError("E-mail ou senha, inválidos!", 401, "INVALID_CREDENTIALS");
    }

    const ok = await this.passwordHasher.compare(input.password, user.passwordHash);
    if (!ok) throw new AppError("E-mail ou senha, inválidos!", 401, "INVALID_CREDENTIALS");

    const now = new Date();
    await this.usersRepo.updateLastLoginAt({ tenantId: input.tenantId, userId: user.id, at: now });

    // ⚠️ ainda depende de infra (vamos extrair depois para TokenSigner port)
    const token = await signAccessToken({
      sub: user.id,
      tid: input.tenantId,
      tslug: input.tenantSlug,
      tsch: input.tenantSchema,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        lastName: user.lastName,
        role: user.role,
        fotoPerfil: user.fotoPerfil,
        phoneNumber: user.phoneNumber,
        isEmailVerified: user.isEmailVerified,
        lastLoginAt: now,
      },
    };
  }
}