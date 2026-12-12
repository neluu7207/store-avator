ALTER TABLE shop_orders ADD COLUMN note_deleted INTEGER NOT NULL DEFAULT 0;
CREATE TABLE available_note_numbers (
  series TEXT NOT NULL, number INTEGER NOT NULL, PRIMARY KEY(series,number)
);
CREATE TRIGGER release_manual_note AFTER DELETE ON avator_order_notes
WHEN OLD.number IS NOT NULL AND OLD.issued_at IS NOT NULL
BEGIN
  INSERT OR IGNORE INTO available_note_numbers VALUES(OLD.series,OLD.number);
END;
CREATE TRIGGER release_shop_note AFTER UPDATE OF note_deleted ON shop_orders
WHEN NEW.note_deleted=1 AND NEW.note_number IS NULL AND OLD.note_number IS NOT NULL
BEGIN
  INSERT OR IGNORE INTO available_note_numbers VALUES(OLD.note_series,OLD.note_number);
END;
CREATE TRIGGER take_manual_note AFTER UPDATE OF number ON avator_order_notes
WHEN NEW.number IS NOT NULL
BEGIN
  DELETE FROM available_note_numbers WHERE series=NEW.series AND number=NEW.number;
END;
CREATE TRIGGER take_shop_note AFTER UPDATE OF note_number ON shop_orders
WHEN NEW.note_number IS NOT NULL
BEGIN
  DELETE FROM available_note_numbers WHERE series=NEW.note_series AND number=NEW.note_number;
END;
