import { Router } from 'express'

const SORTS = {
  popular: 'reviews DESC',
  rating: 'rating DESC, reviews DESC',
  low: 'price ASC',
  high: 'price DESC',
}

// DB row -> frontend ke format (desc naam, best_seller hide)
const toProduct = (r) => ({
  id: r.id,
  category: r.category,
  name: r.name,
  desc: r.description,
  price: r.price,
  size: r.size,
  badge: r.badge,
  rating: r.rating,
  reviews: r.reviews,
  image: r.image,
  bestSeller: !!r.best_seller,
  inStock: !!r.in_stock,
})

export function productsRouter(db) {
  const r = Router()

  r.get('/categories', (_req, res) => {
    res.json(db.prepare('SELECT * FROM categories').all())
  })

  // GET /api/products?category=serums&sort=low&q=rose
  r.get('/products', (req, res) => {
    const { category, q } = req.query
    const order = SORTS[req.query.sort] || SORTS.popular
    const where = []
    const args = []
    if (category) { where.push('category = ?'); args.push(String(category)) }
    if (q) { where.push('(name LIKE ? OR description LIKE ?)'); args.push(`%${q}%`, `%${q}%`) }
    const sql = `SELECT * FROM products ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ${order}`
    res.json(db.prepare(sql).all(...args).map(toProduct))
  })

  r.get('/products/bestsellers', (_req, res) => {
    res.json(db.prepare('SELECT * FROM products WHERE best_seller = 1 ORDER BY reviews DESC').all().map(toProduct))
  })

  r.get('/products/:id', (req, res) => {
    const row = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
    if (!row) return res.status(404).json({ error: 'Product not found.' })
    res.json(toProduct(row))
  })

  return r
}
