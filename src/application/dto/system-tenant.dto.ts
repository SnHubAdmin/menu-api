// src/application/dto/system-tenant.dto.ts
import { z } from "zod";

export const SetTenantStatusSchema = z.object({
  isActive: z.boolean(),
});

export type SetTenantStatusDTO = z.infer<typeof SetTenantStatusSchema>;