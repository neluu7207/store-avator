ALTER TABLE shop_orders ADD COLUMN order_series TEXT;
ALTER TABLE shop_orders ADD COLUMN order_number INTEGER;
ALTER TABLE shop_orders ADD COLUMN note_series TEXT;
ALTER TABLE shop_orders ADD COLUMN note_number INTEGER;
ALTER TABLE shop_orders ADD COLUMN note_issued_at TEXT;
ALTER TABLE shop_orders ADD COLUMN archived_at TEXT;
ALTER TABLE shop_orders ADD COLUMN purged_at TEXT;
ALTER TABLE shop_orders ADD COLUMN purge_started_at TEXT;
ALTER TABLE shop_orders ADD COLUMN share_hash TEXT;
ALTER TABLE shop_order_files ADD COLUMN position INTEGER;
CREATE UNIQUE INDEX IF NOT EXISTS shop_order_number ON shop_orders(order_series,order_number);
CREATE UNIQUE INDEX IF NOT EXISTS shop_order_note_number ON shop_orders(note_series,note_number);
CREATE TABLE IF NOT EXISTS order_numbering (
  id INTEGER PRIMARY KEY CHECK(id=1),
  order_series TEXT NOT NULL,
  order_next INTEGER NOT NULL,
  note_series TEXT NOT NULL,
  note_next INTEGER NOT NULL
);
INSERT OR IGNORE INTO order_numbering VALUES(1,'CMD',1,'NC',1);
