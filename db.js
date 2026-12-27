import { createClient } from '@libsql/client'
import fs from 'node:fs'
import path from 'node:path'
import { config } from './config.js'

export function openDb(url = config.dbUrl, authToken = config.dbToken) {
  if (url.startsWith('file:')) fs.mkdirSync(path.dirname(path.resolve(url.slice(5))), { recursive: true })
  return createClient({ url, authToken })
}

// Helpers: rows ko simple objects bana kar do
export async function all(db, sql, args = []) {
  const rs = await db.execute({ sql, args })
  return rs.rows.map((r) => Object.fromEntries(rs.columns.map((c, i) => [c, r[i]])))
}
export const one = async (db, sql, args = []) => (await all(db, sql, args))[0]

// Express 4 async errors ko khud nahi pakadta; ye wrapper pakad leta hai
export const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at    TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS categories (
    slug        TEXT PRIMARY KEY,
    name        TEXT NOT NULL,
    title       TEXT NOT NULL,
    label       TEXT NOT NULL,
    banner      TEXT,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS products (
    id          TEXT PRIMARY KEY,
    category    TEXT NOT NULL REFERENCES categories(slug),
    name        TEXT NOT NULL,
    description TEXT,
    price       INTEGER NOT NULL CHECK (price >= 0),
    size        TEXT,
    badge       TEXT,
    rating      REAL DEFAULT 0,
    reviews     INTEGER DEFAULT 0,
    image       TEXT,
    best_seller INTEGER NOT NULL DEFAULT 0,
    in_stock    INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS promo_codes (
    code      TEXT PRIMARY KEY,
    type      TEXT NOT NULL CHECK (type IN ('percent','flat')),
    value     INTEGER NOT NULL,
    min_total INTEGER NOT NULL DEFAULT 0,
    active    INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS orders (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    number         TEXT NOT NULL UNIQUE,
    user_id        INTEGER REFERENCES users(id) ON DELETE SET NULL,
    full_name      TEXT NOT NULL,
    email          TEXT NOT NULL,
    mobile         TEXT NOT NULL,
    address        TEXT NOT NULL,
    city           TEXT NOT NULL,
    province       TEXT NOT NULL,
    postal         TEXT,
    payment_method TEXT NOT NULL CHECK (payment_method IN ('card','cod')),
    subtotal       INTEGER NOT NULL,
    discount       INTEGER NOT NULL DEFAULT 0,
    shipping       INTEGER NOT NULL,
    total          INTEGER NOT NULL,
    promo_code     TEXT,
    status         TEXT NOT NULL DEFAULT 'pending',
    created_at     TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL,
    name       TEXT NOT NULL,
    price      INTEGER NOT NULL,
    qty        INTEGER NOT NULL CHECK (qty > 0),
    line_total INTEGER NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
  CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
`

export const initSchema = (db) => db.executeMultiple(SCHEMA)
