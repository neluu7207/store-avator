CREATE TABLE launch_excluded_requests (
  id TEXT PRIMARY KEY NOT NULL
);
INSERT INTO launch_excluded_requests(id)
SELECT id FROM shop_orders WHERE json_extract(data,'$.demo')=1
UNION
SELECT id FROM avator_requests
WHERE item_key='Mesaj de contact' AND (
  lower(trim(details)) IN ('test','mesaj de test','mesaj de proba','mesaj de probă','mesaj de probĂ','simulare')
  OR lower(trim(name)) IN ('client qa','client test','client de test','test avator','avator test')
);
INSERT INTO shop_settings(id,value) VALUES(1,'{"demo":false}')
ON CONFLICT(id) DO UPDATE SET value=json_set(shop_settings.value,'$.demo',json('false'));
