// src/infrastructure/http/plugins/tenant/products.public.routes.ts
import { Hono } from "hono";
import { listProductsController } from "@/infrastructure/http/controllers/products/list-products.controller";
import { getProductByIdController } from "../../controllers/products/get-product-by-id.controller";

export const productsPublicRoutes = new Hono();

productsPublicRoutes.get("/products", listProductsController);
productsPublicRoutes.get("/products/:id", getProductByIdController);