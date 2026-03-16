// src/infrastructure/http/plugins/tenant/company.routes.ts
import { Hono } from "hono";
import { createCompanyController } from "@/infrastructure/http/controllers/companies/create-company.controller";
import { updateCompanyController } from "@/infrastructure/http/controllers/companies/update-company.controller";
import { uploadCompanyLogoController } from "@/infrastructure/http/controllers/companies/upload-company-logo.controller";

export const companyRoutes = new Hono();

companyRoutes.post("/company", createCompanyController);
companyRoutes.put("/company/:id", updateCompanyController);
companyRoutes.post("/company/:id/logo", uploadCompanyLogoController);