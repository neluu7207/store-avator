CREATE TABLE IF NOT EXISTS fiscal_test_invoice_numbers (
  series TEXT NOT NULL,
  number INTEGER NOT NULL,
  PRIMARY KEY (series, number)
);

CREATE TRIGGER IF NOT EXISTS fiscal_take_test_invoice_number
AFTER UPDATE OF status ON fiscal_documents
WHEN NEW.kind='invoice' AND NEW.status='issued' AND OLD.status='draft'
BEGIN
  DELETE FROM fiscal_test_invoice_numbers WHERE series=NEW.series AND number=NEW.number;
END;
