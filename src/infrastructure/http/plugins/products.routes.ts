// src/infrastructure/http/plugins/tenant/products.routes.ts
import { Hono } from "hono";
import { listProductsController } from "@/infrastructure/http/controllers/products/list-products.controller";
import { createProductController } from "@/infrastructure/http/controllers/products/create-product.controller";
import { updateProductController } from "@/infrastructure/http/controllers/products/update-product.controller";
import { setProductActiveController } from "@/infrastructure/http/controllers/products/set-product-active.controller";
import { uploadProductImageController } from "@/infrastructure/http/controllers/products/upload-product-image.controller";
import { getProductByIdController } from "@/infrastructure/http/controllers/products/get-product-by-id.controller";
import { softDeleteProductController } from "../controllers/products/soft-delete-product.controller";

export const productsRoutes = new Hono();

// productsRoutes.get("/products", listProductsController);
// productsRoutes.get("/products/:id", getProductByIdController);

productsRoutes.post("/products", createProductController);
productsRoutes.put("/products/:id", updateProductController);
productsRoutes.patch("/products/:id/active", setProductActiveController);

productsRoutes.post("/products/:id/image", uploadProductImageController);
productsRoutes.delete("/products/:id", softDeleteProductController);