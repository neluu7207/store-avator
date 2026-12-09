CREATE INDEX IF NOT EXISTS fiscal_manual_discount_code
ON fiscal_documents(json_extract(value,'$.discount.code'))
WHERE kind='invoice' AND status IN ('issued','void') AND json_extract(value,'$.discount.manual')=1;

CREATE TRIGGER redeem_invoice_gift_card
AFTER UPDATE OF status ON fiscal_documents
WHEN OLD.status='draft' AND NEW.status='issued'
  AND json_extract(NEW.value,'$.discount.manual')=1
  AND json_extract(NEW.value,'$.discount.gift')=1
BEGIN
  UPDATE shop_gift_cards SET uses=uses+1,redeemed_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE code=json_extract(NEW.value,'$.discount.code');
END;
