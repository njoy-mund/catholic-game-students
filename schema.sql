-- Visitor tracking tables for the Catholic Student Games Worker.
-- Run once against the existing D1 database:
--   npx wrangler d1 execute catholic-games-db --remote --file=./schema.sql

CREATE TABLE IF NOT EXISTS page_views (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT NOT NULL,
  path TEXT NOT NULL,
  host TEXT,
  referrer TEXT,
  screen TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_page_views_created ON page_views (created_at);
CREATE INDEX IF NOT EXISTS idx_page_views_host ON page_views (host);

CREATE TABLE IF NOT EXISTS presence (
  visitor_id TEXT PRIMARY KEY,
  path TEXT,
  host TEXT,
  last_seen TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Durable per-IP rate limiting (Workers isolates are recycled, so keep counters in D1)
CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  hits INTEGER NOT NULL DEFAULT 0
);
