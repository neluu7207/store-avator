CREATE TABLE store_files (
  key TEXT PRIMARY KEY,
  bytes INTEGER NOT NULL,
  mime TEXT,
  etag TEXT NOT NULL
);
CREATE TABLE store_file_parts (
  key TEXT NOT NULL REFERENCES store_files(key) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  data BLOB NOT NULL,
  PRIMARY KEY(key,position)
);
CREATE TABLE store_storage_usage (id INTEGER PRIMARY KEY CHECK(id=1), bytes INTEGER NOT NULL CHECK(bytes BETWEEN 0 AND 314572800));
INSERT INTO store_storage_usage VALUES(1,0);
CREATE TRIGGER store_files_add AFTER INSERT ON store_files BEGIN
  UPDATE store_storage_usage SET bytes=bytes+NEW.bytes WHERE id=1;
END;
CREATE TRIGGER store_files_remove AFTER DELETE ON store_files BEGIN
  UPDATE store_storage_usage SET bytes=bytes-OLD.bytes WHERE id=1;
END;
