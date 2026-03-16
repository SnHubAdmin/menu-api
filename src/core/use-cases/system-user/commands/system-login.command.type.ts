// src/core/use-cases/system-users/commands/system-use/system-login.command.type.ts
export type SystemLoginInput = {
  email: string;
  password: string;
};

export type SystemLoginOutput = {
  accessToken: string;
};

export type SystemLoginCommand = {
  execute(input: SystemLoginInput): Promise<SystemLoginOutput>;
};