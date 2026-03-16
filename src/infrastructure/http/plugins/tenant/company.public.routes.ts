// src/infrastructure/http/plugins/tenant/company.public.routes.ts
import { Hono } from "hono";
import { getCompanyController } from "@/infrastructure/http/controllers/companies/get-company.controller";

export const companyPublicRoutes = new Hono();
companyPublicRoutes.get("/company", getCompanyController);