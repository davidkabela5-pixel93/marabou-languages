CREATE TABLE sync_backups (revision INTEGER PRIMARY KEY, created_at INTEGER NOT NULL, payload TEXT NOT NULL);
CREATE TRIGGER sync_backup_insert AFTER INSERT ON sync_progress BEGIN
 INSERT OR IGNORE INTO sync_backups(revision,created_at,payload) VALUES(NEW.revision,NEW.updated_at,NEW.payload);
END;
CREATE TRIGGER sync_backup_update AFTER UPDATE OF payload ON sync_progress WHEN NEW.payload<>OLD.payload BEGIN
 INSERT OR IGNORE INTO sync_backups(revision,created_at,payload) VALUES(NEW.revision,NEW.updated_at,NEW.payload);
 DELETE FROM sync_backups WHERE revision NOT IN (SELECT revision FROM sync_backups ORDER BY revision DESC LIMIT 30);
END;
INSERT OR IGNORE INTO sync_backups(revision,created_at,payload) SELECT revision,updated_at,payload FROM sync_progress;
