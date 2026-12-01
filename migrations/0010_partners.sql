CREATE TABLE IF NOT EXISTS shop_partners (
 code TEXT PRIMARY KEY NOT NULL,
 name TEXT NOT NULL,
 rate INTEGER NOT NULL CHECK(rate BETWEEN 1 AND 100),
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
 details TEXT NOT NULL DEFAULT '{}'
);
CREATE TABLE IF NOT EXISTS partner_commissions (
 order_id TEXT PRIMARY KEY NOT NULL,
 code TEXT NOT NULL,
 state TEXT NOT NULL CHECK(state IN ('confirmed','paid','excluded')),
 base INTEGER NOT NULL,
 rate INTEGER NOT NULL,
 commission INTEGER NOT NULL,
 updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS partner_contract_settings (
 id INTEGER PRIMARY KEY CHECK(id=1),
 value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS partner_contracts (
 id TEXT PRIMARY KEY NOT NULL,
 code TEXT NOT NULL,
 series TEXT NOT NULL,
 number INTEGER NOT NULL,
 issued_at TEXT NOT NULL,
 value TEXT NOT NULL,
 UNIQUE(series,number)
);
CREATE INDEX IF NOT EXISTS partner_contract_code ON partner_contracts(code,issued_at DESC);
CREATE INDEX IF NOT EXISTS shop_order_partner_code ON shop_orders(json_extract(data,'$.promoter')) WHERE status='received';
