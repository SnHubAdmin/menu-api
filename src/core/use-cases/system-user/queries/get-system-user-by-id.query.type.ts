// src/core/use-cases/system-users/queries/get-system-user-by-id.query.type.ts
import type { SystemUserDTO } from "../commands/create-system-user.command.type";

export type GetSystemUserByIdInput = { id: string };

export type GetSystemUserByIdQuery = {
  execute(input: GetSystemUserByIdInput): Promise<SystemUserDTO>;
};