ALTER TABLE sync_progress ADD COLUMN epoch INTEGER NOT NULL DEFAULT 0;
DROP TRIGGER sync_backup_update;
CREATE TRIGGER sync_backup_update AFTER UPDATE OF payload ON sync_progress WHEN NEW.payload<>OLD.payload OR NEW.epoch<>OLD.epoch BEGIN
 INSERT OR IGNORE INTO sync_backups(revision,created_at,payload) VALUES(OLD.revision,OLD.updated_at,OLD.payload);
 INSERT OR IGNORE INTO sync_backups(revision,created_at,payload) VALUES(NEW.revision,NEW.updated_at,NEW.payload);
 DELETE FROM sync_backups WHERE revision NOT IN (SELECT revision FROM sync_backups ORDER BY revision DESC LIMIT 30);
END;
