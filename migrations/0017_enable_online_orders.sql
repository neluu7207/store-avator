INSERT INTO shop_settings(id,value) VALUES(1,'{"ordersPaused":false}')
ON CONFLICT(id) DO UPDATE SET value=json_set(shop_settings.value,'$.ordersPaused',json('false'));
