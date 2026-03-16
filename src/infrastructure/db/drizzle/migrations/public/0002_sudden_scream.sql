ALTER TABLE "tenants" ALTER COLUMN "is_active" SET DEFAULT false;--> statement-breakpoint
ALTER TABLE "tenants" ADD COLUMN "owner_email" text NOT NULL;--> statement-breakpoint
ALTER TABLE "tenants" ADD COLUMN "owner_contact" text NOT NULL;--> statement-breakpoint
ALTER TABLE "tenants" ADD COLUMN "activated_at" timestamp with time zone;