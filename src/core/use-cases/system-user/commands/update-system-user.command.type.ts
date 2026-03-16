// src/core/use-cases/system-users/commands/update-system-user.command.type.ts
import type { SystemUserDTO, SystemUserStatus } from "./create-system-user.command.type";

export type UpdateSystemUserInput = {
  id: string;
  name?: string;
  password?: string;
  status?: SystemUserStatus;
};

export type UpdateSystemUserCommand = {
  execute(input: UpdateSystemUserInput): Promise<SystemUserDTO>;
};