// src/infrastructure/db/kysely/client/tenant-db.ts
//(não é public): conexão com o banco do tenant, usando search_path para isolar schemas
import type { Generated } from "kysely";
import type { Json } from "./kysely.types";

export type TenantDB = {
  categories: {
    id: Generated<string>;
    name: string;
    is_active: boolean;
    created_at: Generated<Date>;
  };

  products: {
    id: Generated<string>;
    category_id: string | null;
    name: string;
    description: string | null;
    price: string; // numeric vem como string
    tag: string[] | null;
    is_active: boolean;
    created_at: Generated<Date>;
    updated_at: Generated<Date>;
  };

  product_images: {
    id: Generated<string>;
    product_id: string;
    key: string;
    url: string;
    variant: string;
    mime: string;
    size_bytes: number;
    sha256: string;
    is_primary: boolean;
    created_at: Generated<Date>;
  };

  companies: {
    id: Generated<string>;
    name: string;
    cnpj: string | null;
    cep: string | null;
    address: Json;
    contact: Json;
    primary: string;
    extra: Json;
    is_active: Generated<boolean>;
    created_at: Generated<Date>;
    updated_at: Generated<Date>;
  };


  company_logos: {
    id: Generated<string>;
    company_id: string;
    key: string;
    url: string;
    variant: string;
    mime: string;
    size_bytes: number;
    sha256: string;
    is_primary: Generated<boolean>;
    created_at: Generated<Date>;
  };
};