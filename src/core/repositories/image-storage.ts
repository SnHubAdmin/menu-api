// src/core/repositories/image-storage.ts
export type StoredImage = {
  key: string;        // ex: "tenant_slug/products/<uuid>.webp"
  url: string;        // URL pública (ou assinada, se preferir)
  sizeBytes: number;
  mime: string;       // image/webp
  width?: number;
  height?: number;
};

export interface ImageStorage {
  put(input: {
    key: string;
    body: Uint8Array;
    mime: string;
    cacheControl?: string;
  }): Promise<{ key: string; url: string }>;

  delete(key: string): Promise<void>;
}