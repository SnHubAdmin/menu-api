// src/infrastructure/http/plugins/tenant/tenant.routes.ts
import { Hono } from "hono";

// categories controllers
import { searchCategoriesController } from "@/infrastructure/http/controllers/categories/search-categories.controller";
import { getCategoryByIdController } from "@/infrastructure/http/controllers/categories/get-category-by-id.controller";
import { createCategoryController } from "@/infrastructure/http/controllers/categories/create-category.controller";
import { updateCategoryController } from "@/infrastructure/http/controllers/categories/update-category.controller";
import { deleteCategoryController } from "@/infrastructure/http/controllers/categories/delete-category.controller";
import { authMiddleware } from "@/application/middlewares/auth.middleware";
import type { Variables } from "../types";
import { productsRoutes } from "./products.routes";
import { productsPublicRoutes } from "./tenant/products.public.routes";
import { companyPublicRoutes } from "./tenant/company.public.routes";
import { companyRoutes } from "./company.routes";

// ✅ products routes plugin
// src/infrastructure/http/plugins/tenant/tenant.routes.ts
export function tenantRoutes() {
  const r = new Hono<{ Variables: Variables }>();

  // tudo aqui exige auth por enquanto
  // r.use("*", authMiddleware);

  //Public
  r.route("/", productsPublicRoutes);
  r.route("/", companyPublicRoutes);
  // Categories
  r.use("/categories", authMiddleware);
  r.use("/categories/*", authMiddleware);
  r.get("/categories", searchCategoriesController);
  r.get("/categories/:id", getCategoryByIdController);
  r.post("/categories", createCategoryController);
  r.put("/categories/:id", updateCategoryController);
  r.delete("/categories/:id", deleteCategoryController);

  // ✅ products
  r.use("/products", authMiddleware);
  r.use("/products/*", authMiddleware);
  r.route("/", productsRoutes);
  // ...


// protege mutações
r.use("/company", authMiddleware);
r.use("/company/*", authMiddleware);
r.route("/", companyRoutes);
  return r;
}