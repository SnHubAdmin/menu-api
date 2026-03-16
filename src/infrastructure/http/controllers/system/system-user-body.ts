//src\infrastructure\http\controllers\system\system-user-body.ts
export type SystemUserBody = {
  id: string;
  email: string;
  name: string;
  status: "INACTIVE" | "ACTIVE" | "SUSPENDED";
  activatedAt: string | null;
  createdAt: string;
  updatedAt: string;
};