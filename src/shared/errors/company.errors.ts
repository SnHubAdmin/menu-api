// src/shared/errors/company.errors.ts
import { AppError } from "@/shared/errors/app-error";

export class CompanyAlreadyExistsError extends AppError {
  constructor() {
    super("A empresa deste tenant já existe.", 409, "COMPANY_ALREADY_EXISTS");
  }
}

export class CompanyCnpjConflictError extends AppError {
  constructor() {
    super("CNPJ já cadastrado para este tenant.", 409, "COMPANY_CNPJ_CONFLICT");
  }
}