ALTER TABLE shop_gift_cards ADD COLUMN state TEXT NOT NULL DEFAULT 'active'
  CHECK (state IN ('active','paused','cancelled','deleted'));
ALTER TABLE shop_gift_cards ADD COLUMN revision INTEGER NOT NULL DEFAULT 0;
ALTER TABLE shop_promotions ADD COLUMN cancelled INTEGER NOT NULL DEFAULT 0
  CHECK (cancelled IN (0,1));
