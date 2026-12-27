import { fileURLToPath } from 'node:url'
import catalog from './data/catalog.js'
import { initSchema, one, openDb } from './db.js'

const promos = [
  { code: 'GLOW10', type: 'percent', value: 10, min_total: 0 },
  { code: 'WELCOME200', type: 'flat', value: 200, min_total: 1500 },
]

/** Products, categories aur promo codes daalta/update karta hai (baar baar chalana safe hai). */
export async function seed(db) {
  const best = new Set(catalog.bestSellerIds)
  const stmts = []

  for (const c of catalog.categories) {
    stmts.push({
      sql: `INSERT INTO categories (slug, name, title, label, banner, description) VALUES (?,?,?,?,?,?)
            ON CONFLICT(slug) DO UPDATE SET name=excluded.name, title=excluded.title, label=excluded.label,
              banner=excluded.banner, description=excluded.description`,
      args: [c.slug, c.name, c.title, c.label, c.banner, c.description],
    })
  }
  for (const p of catalog.products) {
    stmts.push({
      sql: `INSERT INTO products (id, category, name, description, price, size, badge, rating, reviews, image, best_seller)
            VALUES (?,?,?,?,?,?,?,?,?,?,?)
            ON CONFLICT(id) DO UPDATE SET category=excluded.category, name=excluded.name, description=excluded.description,
              price=excluded.price, size=excluded.size, badge=excluded.badge, rating=excluded.rating,
              reviews=excluded.reviews, image=excluded.image, best_seller=excluded.best_seller`,
      args: [p.id, p.category, p.name, p.desc, p.price, p.size, p.badge, p.rating, p.reviews, p.image, best.has(p.id) ? 1 : 0],
    })
  }
  for (const p of promos) {
    stmts.push({
      sql: `INSERT INTO promo_codes (code, type, value, min_total) VALUES (?,?,?,?)
            ON CONFLICT(code) DO UPDATE SET type=excluded.type, value=excluded.value, min_total=excluded.min_total`,
      args: [p.code, p.type, p.value, p.min_total],
    })
  }
  await db.batch(stmts, 'write')
  return { categories: catalog.categories.length, products: catalog.products.length, promos: promos.length }
}

/** Sirf tab seed karo jab database khali ho (serverless cold start par tez rehne ke liye). */
export async function seedIfEmpty(db) {
  const { n } = await one(db, 'SELECT COUNT(*) AS n FROM products')
  return n ? null : seed(db)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const db = openDb()
  await initSchema(db)
  console.log('Seeded:', await seed(db))
}
