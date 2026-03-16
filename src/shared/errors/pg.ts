// src/shared/errors/pg.ts
import { AppError, CategoryAlreadyExistsError, ProductAlreadyExistsError } from "./app-error";

type PgErrorLike = {
  code?: string;
  constraint?: string;
};

function isPgErrorLike(err: unknown): err is PgErrorLike {
  return typeof err === "object" && err !== null && "code" in err;
}

export function isPgUniqueViolation(err: unknown) {
  const e = err as any;
  return e?.code === "23505";
}

export function isPgForeignKeyViolation(err: unknown) {
  const e = err as any;
  return e?.code === "23503";
}

export function mapPgErrorToAppError(err: unknown): AppError | null {
  if (!isPgErrorLike(err)) return null;

  const e = err as PgErrorLike;

  if (e.code === "23505") {
    switch (e.constraint) {
      case "categories_name_unique":
        return new CategoryAlreadyExistsError();
      case "products_name_unique":
        return new ProductAlreadyExistsError();
      default:
        return new AppError("Conflito: registro já existe", 409, "CONFLICT");
    }
  }

  if (e.code === "23503") {
    return new AppError("Referência inválida", 400, "FK_VIOLATION");
  }

  return null;
}