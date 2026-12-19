CREATE TABLE IF NOT EXISTS content_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL CHECK (kind IN ('video','prompt','tool')),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  body TEXT,
  url TEXT,
  category TEXT,
  thumbnail TEXT,
  published INTEGER NOT NULL DEFAULT 1 CHECK (published IN (0,1)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_content_public_kind ON content_items(published, kind, created_at DESC);