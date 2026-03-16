// src/core/use-cases/tenants/commands/bootstrap-tenant-admin.command.ts
import { z } from "zod";

import { AppError, ConflictError } from "../../../../shared/errors/app-error";
import type { ITenantRepository, UsersRepository } from "@/core/repositories";
import type { PasswordHasher } from "@/core/repositories/password-hasher";
import type { UsersCommandRepository } from "@/core/repositories/users/users.command-repository";
import { PasswordHasherImpl } from "@/infrastructure/services/auth/password-hasher.impl";

const InputSchema = z.object({
  slug: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8).max(200),
  name: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  phoneNumber: z.string().max(30).optional(),
  fotoPerfil: z.string().url().optional(),
});

export class BootstrapTenantAdminCommand {
  constructor(
    private readonly tenantsRepo: ITenantRepository,
    private readonly usersQueryRepo: UsersRepository,
    private readonly usersCommandRepo: UsersCommandRepository,
    private readonly passwordHasher: PasswordHasher
  ) {}

  async execute(input: z.infer<typeof InputSchema>) {
    const data = InputSchema.parse(input);

    const tenant = await this.tenantsRepo.findBySlug(data.slug);
    if (!tenant) throw new AppError("Tenant not found", 404, "TENANT_NOT_FOUND");
    if (!tenant.isActive) throw new AppError("Tenant is inactive", 400, "TENANT_INACTIVE");

    const existing = await this.usersQueryRepo.findByTenantAndEmail({
      tenantId: tenant.id,
      email: data.email,
    });
    if (existing) throw new ConflictError("User already exists for this tenant");

  const passwordHash = await this.passwordHasher.hash(data.password);

    const user = await this.usersCommandRepo.createAdmin({
      tenantId: tenant.id,
      email: data.email,
      passwordHash,
      name: data.name,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber ?? null,
      fotoPerfil: data.fotoPerfil ?? null,
      isEmailVerified: true,
    });

    // nunca retorna hash
    return {
      id: user.id,
      tenantId: user.tenantId,
      email: user.email,
      name: user.name,
      lastName: user.lastName,
      role: user.role,
      phoneNumber: user.phoneNumber,
      fotoPerfil: user.fotoPerfil,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt,
    };
  }
}