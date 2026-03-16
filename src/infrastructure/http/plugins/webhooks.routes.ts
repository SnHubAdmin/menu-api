// src/infrastructure/http/plugins/webhooks.routes.ts
import { Hono } from "hono";
import { stripeWebhookController } from "@/infrastructure/http/controllers/webhooks/stripe-webhook.controller";
import type { Variables } from "../types";

export function webhooksRoutes() {
  const r = new Hono<{ Variables: Variables }>();

  // TODO (future): protect with Stripe signature verification (NOT JWT).
  r.post("/webhooks/stripe", stripeWebhookController);

  return r;
}