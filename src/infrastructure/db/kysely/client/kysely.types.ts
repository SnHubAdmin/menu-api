// src/infrastructure/db/kysely/client/kysely.types.ts
import type { ColumnType, Generated } from "kysely";

export type Json = ColumnType<unknown, unknown, unknown>;
export type DbGenerated<T> = Generated<T>;