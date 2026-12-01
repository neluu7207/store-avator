CREATE TABLE IF NOT EXISTS avator_requests (
    id TEXT PRIMARY KEY NOT NULL,
    item_key TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('order', 'appointment')),
    name TEXT NOT NULL,
    contact TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    details TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'new' CHECK (state IN ('new', 'in_review', 'scheduled', 'closed')),
    appointment TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS avator_requests_created_at ON avator_requests (created_at DESC);
