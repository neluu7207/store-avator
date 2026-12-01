ALTER TABLE shop_orders ADD COLUMN workflow_stage TEXT CHECK(workflow_stage IN ('new','confirmed','in_progress','ready','delivered','cancelled'));
ALTER TABLE shop_orders ADD COLUMN payment_stage TEXT CHECK(payment_stage IN ('unpaid','proof_received','partial','paid'));
ALTER TABLE shop_orders ADD COLUMN due_date TEXT;
ALTER TABLE shop_orders ADD COLUMN internal_notes TEXT;
ALTER TABLE shop_orders ADD COLUMN workflow_revision INTEGER NOT NULL DEFAULT 0;
ALTER TABLE shop_order_emails ADD COLUMN recipient TEXT;
ALTER TABLE shop_order_emails ADD COLUMN subject TEXT;
ALTER TABLE shop_order_emails ADD COLUMN attachments TEXT;
CREATE INDEX shop_order_email_history ON shop_order_emails(order_id,sent_at DESC);
