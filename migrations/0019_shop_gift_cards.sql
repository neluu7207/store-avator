CREATE TABLE shop_gift_cards (
  code TEXT PRIMARY KEY NOT NULL,
  recipient TEXT NOT NULL,
  percent INTEGER NOT NULL,
  amount_cents INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  redeemed_at TEXT,
  CHECK ((percent BETWEEN 1 AND 100 AND amount_cents = 0)
     OR (percent = 0 AND amount_cents BETWEEN 1 AND 10000000))
);

CREATE TRIGGER redeem_shop_gift_card
AFTER UPDATE OF status ON shop_orders
WHEN OLD.status = 'draft' AND NEW.status = 'received'
  AND json_extract(NEW.data,'$.discountGift') = 1
BEGIN
  UPDATE shop_gift_cards SET redeemed_at = strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE code = json_extract(NEW.data,'$.discountCode') AND redeemed_at IS NULL;
END;
