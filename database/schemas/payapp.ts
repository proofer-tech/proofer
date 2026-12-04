import { schema } from "@/database/engine";
import { jsonb, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const PayAppCallback = schema.table("payapp_callback", {
  id: serial("id").primaryKey(),
  raw_body: text("raw_body").notNull(),
  parsed: jsonb("parsed").notNull(),
  mul_no: varchar("mul_no", { length: 32 }),
  pay_state: varchar("pay_state", { length: 8 }),
  rebill_no: varchar("rebill_no", { length: 32 }),
  // callback = 공통통보(feedbackurl), rebill-fail = 정기결제 failurl
  source: varchar("source", { length: 16 }).default("callback").notNull(),
  received_at: timestamp("received_at").defaultNow().notNull(),
});
