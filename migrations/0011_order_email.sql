CREATE TABLE IF NOT EXISTS shop_order_emails (
  id TEXT PRIMARY KEY NOT NULL,
  order_id TEXT NOT NULL,
  provider_id TEXT NOT NULL,
  sent_at TEXT NOT NULL,
  attachment_count INTEGER NOT NULL
);
