// src/shared/validators/image.ts
import { z } from "zod";
import { PayloadTooLargeError } from "@/shared/errors/app-error";

export const AllowedImageMime = z.enum(["image/jpeg", "image/png", "image/webp"]);
export type AllowedImageMime = z.infer<typeof AllowedImageMime>;

export function assertImageMime(mime: string): AllowedImageMime {
  return AllowedImageMime.parse(mime);
}

export function assertMaxBytes(size: number, max: number) {
  if (size > max) {
    throw new PayloadTooLargeError(`Arquivo muito grande. Máximo ${Math.floor(max / 1024)}KB.`);
  }
}