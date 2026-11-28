CREATE TABLE IF NOT EXISTS sync_devices (
 id TEXT PRIMARY KEY, label TEXT NOT NULL, token_hash TEXT NOT NULL UNIQUE,
 created_at INTEGER NOT NULL, revoked_at INTEGER
);
CREATE TABLE IF NOT EXISTS sync_pairings (
 code_hash TEXT PRIMARY KEY, issuer_id TEXT NOT NULL REFERENCES sync_devices(id),
 expires_at INTEGER NOT NULL, consumed_by TEXT UNIQUE
);
