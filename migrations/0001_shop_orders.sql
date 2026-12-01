CREATE TABLE IF NOT EXISTS shop_orders (
    id TEXT PRIMARY KEY NOT NULL,
    token_hash TEXT NOT NULL,
    data TEXT NOT NULL,
    total INTEGER,
    status TEXT NOT NULL DEFAULT 'draft',
    created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS shop_order_files (
    order_id TEXT NOT NULL REFERENCES shop_orders(id),
    file_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    line_code TEXT NOT NULL,
    name TEXT NOT NULL,
    size INTEGER NOT NULL,
    PRIMARY KEY (order_id, file_id)
);
