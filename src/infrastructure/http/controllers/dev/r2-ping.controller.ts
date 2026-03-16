// src/infrastructure/http/controllers/dev/r2-ping.controller.ts
import type { Context } from "hono";
import { env } from "../../../config/env";
import { R2Storage } from "../../../storage/r2.storage";

export async function r2PingController(c: Context) {
  if (env.NODE_ENV !== "development") return c.json({ message: "Not Found" }, 404);

  try {
    const r2 = new R2Storage();
    await r2.selfTest();
    return c.json({ ok: true }, 200);
  } catch (err: any) {
console.error("R2_PING_ERROR", {
    name: err?.name,
    message: err?.message,
    httpStatus: err?.$metadata?.httpStatusCode,
  });

  return c.json(
    {
      ok: false,
      code: "R2_PING_FAILED",
      error: {
        name: err?.name,
        message: err?.message,
        httpStatus: err?.$metadata?.httpStatusCode,
      },
    },
    502
  );
  }
}