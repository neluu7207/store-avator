ALTER TABLE shop_gift_cards ADD COLUMN starts_at TEXT;
ALTER TABLE shop_gift_cards ADD COLUMN ends_at TEXT;
ALTER TABLE shop_gift_cards ADD COLUMN max_uses INTEGER NOT NULL DEFAULT 1 CHECK (max_uses BETWEEN 1 AND 1000000);
ALTER TABLE shop_gift_cards ADD COLUMN uses INTEGER NOT NULL DEFAULT 0 CHECK (uses BETWEEN 0 AND max_uses);
UPDATE shop_gift_cards SET uses = 1 WHERE redeemed_at IS NOT NULL;

DROP TRIGGER redeem_shop_gift_card;
CREATE TRIGGER redeem_shop_gift_card
AFTER UPDATE OF status ON shop_orders
WHEN OLD.status = 'draft' AND NEW.status = 'received'
  AND json_extract(NEW.data,'$.discountGift') = 1
BEGIN
  UPDATE shop_gift_cards
  SET uses = uses + 1, redeemed_at = strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE code = json_extract(NEW.data,'$.discountCode') AND uses < max_uses;
END;
