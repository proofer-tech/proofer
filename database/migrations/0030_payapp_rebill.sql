ALTER TABLE "payapp_callback" ADD COLUMN IF NOT EXISTS "rebill_no" varchar(32);--> statement-breakpoint
ALTER TABLE "payapp_callback" ADD COLUMN IF NOT EXISTS "source" varchar(16) DEFAULT 'callback' NOT NULL;
