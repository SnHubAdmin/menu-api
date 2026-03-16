// src/shared/errors/app-error.ts
export class AppError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(message: string, status = 500, code = "APP_ERROR") {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export class TenantRequiredError extends AppError {
  constructor() {
    super("Tenant required", 400, "TENANT_REQUIRED");
  }
}

export class ConflictError extends AppError {
  constructor(message = "Conflict") {
    super(message, 409, "CONFLICT");
  }
}

export class InfraError extends AppError {
  constructor(message: string, code = "INFRA_ERROR") {
    super(message, 502, code);
  }
}

export class PayloadTooLargeError extends AppError {
  constructor(message = "Arquivo muito grande") {
    super(message, 413, "FILE_TOO_LARGE");
  }
}

export class CategoryAlreadyExistsError extends AppError {
  constructor(message = "Categoria já cadastrada") {
    super(message, 409, "CATEGORY_ALREADY_EXISTS");
  }
}

export class ProductAlreadyExistsError extends AppError {
  constructor(message = "Produto já cadastrado") {
    super(message, 409, "PRODUCT_ALREADY_EXISTS");
  }
}