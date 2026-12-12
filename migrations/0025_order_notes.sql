CREATE TABLE avator_order_notes (
  id TEXT PRIMARY KEY NOT NULL,
  date TEXT NOT NULL,
  value TEXT NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1,
  preview_revision INTEGER,
  series TEXT,
  number INTEGER,
  issued_at TEXT,
  UNIQUE(series, number)
);
CREATE INDEX avator_order_notes_date ON avator_order_notes(date DESC, id);
