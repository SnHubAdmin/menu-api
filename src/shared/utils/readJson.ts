export type ValidationErrorBody = {
  message: string;
  code: "VALIDATION_ERROR";
  issues?: unknown;
};


export async function readJson<T>(res: Response): Promise<T> {
  return (await res.json()) as T;
}