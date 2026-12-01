ALTER TABLE shop_partners ADD COLUMN code_state TEXT NOT NULL DEFAULT 'active' CHECK(code_state IN ('active','suspended','cancelled'));
ALTER TABLE shop_partners ADD COLUMN archived_at TEXT;
ALTER TABLE shop_partners ADD COLUMN account_id TEXT;
CREATE UNIQUE INDEX partner_account_id ON shop_partners(account_id) WHERE account_id IS NOT NULL;
ALTER TABLE partner_contracts ADD COLUMN state TEXT NOT NULL DEFAULT 'active' CHECK(state IN ('pending','active','suspended','cancelled','ending','terminated'));
CREATE TABLE partner_history (
  id TEXT PRIMARY KEY, code TEXT NOT NULL, subject TEXT NOT NULL, action TEXT NOT NULL, created_at TEXT NOT NULL
);
CREATE INDEX partner_history_code ON partner_history(code,created_at DESC);
CREATE TABLE partner_termination (
  id TEXT PRIMARY KEY, code TEXT NOT NULL, contract_id TEXT NOT NULL,
  state TEXT NOT NULL CHECK(state IN ('draft','submitted','review','approved','rejected','complete')),
  document TEXT NOT NULL, document_hash TEXT NOT NULL, promoter_signature TEXT, admin_signature TEXT,
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE UNIQUE INDEX partner_termination_open ON partner_termination(contract_id) WHERE state NOT IN ('rejected','complete');

CREATE VIEW partner_notification_events AS
SELECT 'termination:'||t.id AS event_id, t.id AS request_id, 'termination' AS kind,
  p.name, t.code AS reference, h.created_at
FROM partner_termination t JOIN shop_partners p ON p.code=t.code
JOIN partner_history h ON h.subject=t.id AND h.action='submitted';
