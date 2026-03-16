// src/infrastructure/http/openapi/components/schemas/index.ts
import { authSchemas } from "./auth.schemas";
import { companySchemas } from "./company.schemas";
import { categorySchemas } from "./category.schemas";
import { productSchemas } from "./product.schemas";
import { tenantSchemas } from "./tenant.schemas";
import { systemUsersPaths } from "../../paths/system.users.paths";


export const schemas = {
  ...authSchemas,
  ...companySchemas,
  ...categorySchemas,
  ...productSchemas,
  ...tenantSchemas,
  ...systemUsersPaths
} as const;