// src/shared/types/response.ts
export type ApiOk<T> = { ok: true; data: T };
export type ApiOkList<T> = {
  ok: true;
  data: { items: T[] };
  meta: { page: number; limit: number; total: number; hasNext: boolean };
};

export function ok<T>(data: T): ApiOk<T> {
  return { ok: true, data };
}

export function okList<T>(input: {
  items: T[];
  meta: { page: number; limit: number; total: number; hasNext: boolean };
}): ApiOkList<T> {
  return { ok: true, data: { items: input.items }, meta: input.meta };
}