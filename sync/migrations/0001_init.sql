-- Infrastructure marker only. No user data until authentication and merge design are validated.
CREATE TABLE IF NOT EXISTS sync_schema (
 version INTEGER PRIMARY KEY CHECK (version = 1),
 installed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO sync_schema (version) VALUES (1);
