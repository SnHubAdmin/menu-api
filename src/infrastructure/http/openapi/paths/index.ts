// src/infrastructure/http/openapi/paths/index.ts
import { authPaths } from "./auth.paths";
import { categoriesPaths } from "./categories.paths";
import { companiesPaths } from "./companies.paths";
import { productsPaths } from "./products.paths";
import { tenantsPublicPaths } from "./tenants.public.paths";
import { tenantsSystemPaths } from "./tenants.system.paths";
import { devPaths } from "./dev.paths";
import { systemUsersPaths } from "./system.users.paths";

export function buildPaths() {
  return {
    ...authPaths,
    ...productsPaths,
    ...categoriesPaths,
    ...companiesPaths,
    ...tenantsPublicPaths,
    ...tenantsSystemPaths,
    ...devPaths,
    ...systemUsersPaths
  };
}