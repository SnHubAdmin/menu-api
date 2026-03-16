// src/core/use-cases/system-users/queries/list-system-users.query.type.ts
import type { SystemUserDTO } from "../commands/create-system-user.command.type";

export type ListSystemUsersQuery = {
  execute(): Promise<SystemUserDTO[]>;
};