-- ALT Design Office CMS — Cloudflare D1 Schema (No Credit Card Required)
-- Run with: npx wrangler d1 execute alt-cms-db --remote --file=./db/schema.sql

CREATE TABLE IF NOT EXISTS cms_items (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,          -- 'news' | 'blog' | 'work' | 'voice' | 'member'
  category TEXT DEFAULT '',
  title TEXT NOT NULL,         -- Japanese title / name
  subtitle TEXT DEFAULT '',    -- Client / company / role
  body TEXT DEFAULT '',        -- Summary / bio / testimonial
  published_date TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  image_size_kb INTEGER DEFAULT 0,
  extra_json TEXT DEFAULT '{}', -- Optional extra metadata (e.g. externalUrl, group, tags)
  sort_order INTEGER DEFAULT 10,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_cms_items_type_order
  ON cms_items(type, sort_order ASC, published_date DESC, created_at DESC);

CREATE TABLE IF NOT EXISTS cms_media (
  id TEXT PRIMARY KEY,
  mime_type TEXT NOT NULL,
  data_base64 TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS chat_rate_limits (
  ip_hash TEXT NOT NULL,
  day_key TEXT NOT NULL,
  count INTEGER DEFAULT 0,
  last_ts INTEGER DEFAULT 0,
  PRIMARY KEY (ip_hash, day_key)
);
