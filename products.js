import { Router } from 'express'
import { all, one, wrap } from '../db.js'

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

  r.get('/categories', wrap(async (_req, res) => {
    res.json(await all(db, 'SELECT * FROM categories'))
  }))

  // GET /api/products?category=serums&sort=low&q=rose
  r.get('/products', wrap(async (req, res) => {
    const { category, q } = req.query
    const order = SORTS[req.query.sort] || SORTS.popular
    const where = []
    const args = []
    if (category) { where.push('category = ?'); args.push(String(category)) }
    if (q) { where.push('(name LIKE ? OR description LIKE ?)'); args.push(`%${q}%`, `%${q}%`) }
    const sql = `SELECT * FROM products ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ${order}`
    res.json((await all(db, sql, args)).map(toProduct))
  }))

  r.get('/products/bestsellers', wrap(async (_req, res) => {
    res.json((await all(db, 'SELECT * FROM products WHERE best_seller = 1 ORDER BY reviews DESC')).map(toProduct))
  }))

  r.get('/products/:id', wrap(async (req, res) => {
    const row = await one(db, 'SELECT * FROM products WHERE id = ?', [req.params.id])
    if (!row) return res.status(404).json({ error: 'Product not found.' })
    res.json(toProduct(row))
  }))

  return r
}
