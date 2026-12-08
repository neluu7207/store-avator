ALTER TABLE shop_gift_cards ADD COLUMN eligible_products TEXT
  CHECK (eligible_products IS NULL OR json_type(eligible_products) = 'array');
