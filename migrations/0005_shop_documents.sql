CREATE TABLE IF NOT EXISTS fiscal_profile (
  id INTEGER PRIMARY KEY CHECK(id=1),
  value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS fiscal_documents (
  id TEXT PRIMARY KEY NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('invoice','receipt')),
  status TEXT NOT NULL CHECK(status IN ('draft','issued','void')),
  series TEXT,
  number INTEGER,
  date TEXT NOT NULL,
  order_id TEXT,
  value TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(kind,series,number)
);
CREATE UNIQUE INDEX IF NOT EXISTS fiscal_order_invoice ON fiscal_documents(order_id)
 WHERE kind='invoice' AND status='issued' AND order_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS fiscal_document_dates ON fiscal_documents(kind,date DESC);
