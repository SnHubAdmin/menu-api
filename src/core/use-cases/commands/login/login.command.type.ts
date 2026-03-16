export type LoginCommandInput = {
  tenantId: string;
  tenantSlug: string;
  tenantSchema: string;
  email: string;
  password: string;
};

export type LoginCommandOutput = {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    lastName: string;
    role: string;
    fotoPerfil: string | null;
    phoneNumber: string | null;
    isEmailVerified: boolean;
    lastLoginAt: Date;
  };
};