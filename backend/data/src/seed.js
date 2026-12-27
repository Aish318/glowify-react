import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import { openDb } from './db.js'

const catalog = JSON.parse(fs.readFileSync(new URL('./data/catalog.json', import.meta.url), 'utf8'))

const promos = [
  { code: 'GLOW10', type: 'percent', value: 10, min_total: 0 },
  { code: 'WELCOME200', type: 'flat', value: 200, min_total: 1500 },
]

/** Products, categories aur promo codes daalta/update karta hai (baar baar chalana safe hai). */
export function seed(db) {
  const best = new Set(catalog.bestSellerIds)

  const upCat = db.prepare(`
    INSERT INTO categories (slug, name, title, label, banner, description)
    VALUES (@slug, @name, @title, @label, @banner, @description)
    ON CONFLICT(slug) DO UPDATE SET name=excluded.name, title=excluded.title, label=excluded.label,
      banner=excluded.banner, description=excluded.description`)

  const upProd = db.prepare(`
    INSERT INTO products (id, category, name, description, price, size, badge, rating, reviews, image, best_seller)
    VALUES (@id, @category, @name, @desc, @price, @size, @badge, @rating, @reviews, @image, @best)
    ON CONFLICT(id) DO UPDATE SET category=excluded.category, name=excluded.name, description=excluded.description,
      price=excluded.price, size=excluded.size, badge=excluded.badge, rating=excluded.rating,
      reviews=excluded.reviews, image=excluded.image, best_seller=excluded.best_seller`)

  const upPromo = db.prepare(`
    INSERT INTO promo_codes (code, type, value, min_total) VALUES (@code, @type, @value, @min_total)
    ON CONFLICT(code) DO UPDATE SET type=excluded.type, value=excluded.value, min_total=excluded.min_total`)

  db.transaction(() => {
    catalog.categories.forEach((c) => upCat.run(c))
    catalog.products.forEach((p) => upProd.run({ ...p, best: best.has(p.id) ? 1 : 0 }))
    promos.forEach((p) => upPromo.run(p))
  })()

  return { categories: catalog.categories.length, products: catalog.products.length, promos: promos.length }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const db = openDb()
  console.log('Seeded:', seed(db))
}
