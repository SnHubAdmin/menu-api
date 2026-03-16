// src/core/use-cases/system-users/commands/system-use/create-system-user.command.type.ts
export type SystemUserStatus = "INACTIVE" | "ACTIVE" | "SUSPENDED";

export type CreateSystemUserInput = {
  email: string;
  password: string;
  name: string;
};

export type SystemUserDTO = {
  id: string;
  email: string;
  name: string;
  status: SystemUserStatus;
  activatedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateSystemUserCommand = {
  execute(input: CreateSystemUserInput): Promise<SystemUserDTO>;
};