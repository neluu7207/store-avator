CREATE TABLE partner_contract_versions(
 id INTEGER PRIMARY KEY, contract_id TEXT NOT NULL, code TEXT NOT NULL, series TEXT NOT NULL,
 number INTEGER NOT NULL, value TEXT NOT NULL, saved_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX partner_version_lookup ON partner_contract_versions(contract_id,id);
CREATE TRIGGER partner_version_save BEFORE UPDATE OF value ON partner_contracts
BEGIN
 INSERT INTO partner_contract_versions(contract_id,code,series,number,value)
 VALUES(OLD.id,OLD.code,OLD.series,OLD.number,OLD.value);
END;
