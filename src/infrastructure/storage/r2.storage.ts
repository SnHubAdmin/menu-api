// src/infrastructure/storage/r2.storage.ts
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";
import type { ImageStorage } from "../../core/repositories/image-storage";
import { env, getR2Env } from "../config/env";

export class R2Storage implements ImageStorage {
 private readonly r2 = getR2Env();
  private readonly bucket = this.r2.R2_BUCKET;

  private readonly client = new S3Client({
    region: "auto",
    endpoint: `https://${this.r2.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: this.r2.R2_ACCESS_KEY_ID,
      secretAccessKey: this.r2.R2_SECRET_ACCESS_KEY,
    },
    forcePathStyle: true,
  });

  async selfTest(): Promise<boolean> {
    try {
      await this.client.send(
        new ListObjectsV2Command({
          Bucket: this.bucket,
          MaxKeys: 1,
        })
      );

      const key = `dev/ping-${Date.now()}.txt`;

      await this.client.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: "ok",
          ContentType: "text/plain",
        })
      );

      await this.client.send(
        new DeleteObjectCommand({
          Bucket: this.bucket,
          Key: key,
        })
      );

      return true;
    } catch (err: unknown) {
      const e = err as {
        name?: string;
        message?: string;
        stack?: string;
        $metadata?: { httpStatusCode?: number; requestId?: string };
      };

      console.error("R2_SELFTEST_ERROR", {
        name: e?.name,
        message: e?.message,
        httpStatus: e?.$metadata?.httpStatusCode,
        requestId: e?.$metadata?.requestId,
        stack: e?.stack,
      });
      console.log("R2 ENV DEBUG", {
  accountIdLen: this.r2.R2_ACCOUNT_ID?.length,
  accessKeyLen: this.r2.R2_ACCESS_KEY_ID?.length,
  secretKeyLen: this.r2.R2_SECRET_ACCESS_KEY?.length,
  bucket: this.r2.R2_BUCKET,
});

      throw err;
    }
  }

  async put(input: {
    key: string;
    body: Uint8Array;
    mime: string;
    cacheControl?: string;
  }): Promise<{ key: string; url: string }> {
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: input.key,
        Body: input.body,
        ContentType: input.mime,
        CacheControl: input.cacheControl ?? "public, max-age=31536000, immutable",
      })
    );

    const baseUrl =
      this.r2.R2_PUBLIC_BASE_URL?.replace(/\/+$/, "") ??
      `https://${this.r2.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;
const publicUrl = `${env.R2_PUBLIC_BASE_URL}/${input.key}`;
 return { url: publicUrl, key: input.key };
  }

  async delete(key: string): Promise<void> {
    await this.client.send(
      new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: key,
      })
    );
  }
}