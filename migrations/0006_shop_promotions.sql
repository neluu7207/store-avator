CREATE TABLE IF NOT EXISTS shop_promotions (
  code TEXT PRIMARY KEY NOT NULL,
  percent INTEGER NOT NULL CHECK(percent BETWEEN 1 AND 100),
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  max_uses INTEGER NOT NULL CHECK(max_uses > 0),
  state TEXT NOT NULL CHECK(state IN ('active','paused','deleted'))
);
CREATE INDEX IF NOT EXISTS shop_order_promotion_code
  ON shop_orders(json_extract(data,'$.discountCode')) WHERE status='received';
