ALTER TABLE shop_order_files ADD COLUMN uploaded_at TEXT;
CREATE TABLE IF NOT EXISTS admin_notification_reads (
  event_id TEXT PRIMARY KEY NOT NULL,
  read_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE VIEW IF NOT EXISTS admin_notification_events AS
SELECT 'request:'||id AS event_id, id AS request_id,
  CASE WHEN item_key='Mesaj de contact' THEN 'contact'
       WHEN item_key LIKE 'Comandă AVT-C-%' THEN 'order'
       WHEN kind='appointment' THEN 'appointment' ELSE 'request' END AS kind,
  name, item_key AS reference, created_at
FROM avator_requests
UNION ALL
SELECT 'proof:'||f.order_id||':'||f.file_id, f.order_id, 'proof', r.name, r.item_key,
  COALESCE(f.uploaded_at,r.created_at)
FROM shop_order_files f JOIN avator_requests r ON r.id=f.order_id
WHERE f.kind='proof';
