// src/infrastructure/http/controllers/webhooks/stripe-webhook.controller.ts
import type { Context } from "hono";

export async function stripeWebhookController(c: Context) {
  // TODO (future): verify Stripe signature header, parse event
  // and call core use-cases:
  // - ActivateTenantCommand on checkout.session.completed
  // - UpdateTenantCommand / SuspendTenantCommand on invoice.payment_failed, customer.subscription.deleted, etc.
  return c.json({ ok: true, message: "Stripe webhook not implemented yet" }, 501);
}