import { Router } from 'express'
import { z } from 'zod'
import { optionalAuth, requireAuth } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { totals } from '../pricing.js'

const mobileOk = (s) => /^(\+92|0)3\d{9}$/.test(s.replace(/[\s-]/g, ''))

const orderSchema = z.object({
  items: z
    .array(z.object({ id: z.string().min(1), qty: z.number().int().min(1).max(20) }))
    .min(1, 'Your cart is empty.')
    .max(50),
  customer: z.object({
    fullName: z.string().trim().min(3, 'Please enter your full name'),
    email: z.string().trim().toLowerCase().email('Please enter a valid email'),
    mobile: z.string().trim().refine(mobileOk, 'Enter a valid number e.g. 03XX XXXXXXX'),
    address: z.string().trim().min(6, 'Please enter your complete address'),
    city: z.string().trim().min(1, 'City is required'),
    province: z.string().trim().min(1, 'Province is required'),
    postal: z.string().trim().max(10).optional().default(''),
  }),
  // Card ka number/CVV backend ko bheja hi nahi jata, sirf method save hota hai.
  paymentMethod: z.enum(['card', 'cod']),
  promoCode: z.string().trim().optional(),
})

const makeNumber = (db) => {
  for (;;) {
    const n = 'GLW-' + Math.floor(10000 + Math.random() * 90000)
    if (!db.prepare('SELECT 1 FROM orders WHERE number = ?').get(n)) return n
  }
}

export function ordersRouter(db) {
  const r = Router()

  const load = (order) => ({
    ...shape(order),
    items: db.prepare('SELECT product_id AS id, name, price, qty, line_total AS lineTotal FROM order_items WHERE order_id = ?').all(order.id),
  })

  r.post('/', optionalAuth, validate(orderSchema), (req, res) => {
    const { items, customer, paymentMethod, promoCode } = req.body

    // Same product do baar aaye to qty jama kar do
    const merged = new Map()
    for (const i of items) merged.set(i.id, (merged.get(i.id) || 0) + i.qty)

    // Price hamesha DB se; frontend ki bheji hui price par bharosa nahi.
    const lines = []
    for (const [id, qty] of merged) {
      const p = db.prepare('SELECT id, name, price, in_stock FROM products WHERE id = ?').get(id)
      if (!p) return res.status(400).json({ error: `Product "${id}" does not exist.` })
      if (!p.in_stock) return res.status(400).json({ error: `${p.name} is out of stock.` })
      lines.push({ id: p.id, name: p.name, price: p.price, qty, lineTotal: p.price * qty })
    }
    const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0)

    let promo = null
    if (promoCode) {
      promo = db.prepare('SELECT * FROM promo_codes WHERE code = ? AND active = 1').get(promoCode.toUpperCase())
      if (!promo) return res.status(400).json({ error: 'Invalid promo code.' })
      if (subtotal < promo.min_total) return res.status(400).json({ error: 'Promo code minimum order not met.' })
    }
    const t = totals(subtotal, promo)

    const create = db.transaction(() => {
      const number = makeNumber(db)
      const info = db.prepare(`
        INSERT INTO orders (number, user_id, full_name, email, mobile, address, city, province, postal,
                            payment_method, subtotal, discount, shipping, total, promo_code)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(number, req.userId ?? null, customer.fullName, customer.email, customer.mobile, customer.address,
          customer.city, customer.province, customer.postal, paymentMethod, t.subtotal, t.discount, t.shipping,
          t.total, promo ? promo.code : null)
      const ins = db.prepare('INSERT INTO order_items (order_id, product_id, name, price, qty, line_total) VALUES (?,?,?,?,?,?)')
      for (const l of lines) ins.run(info.lastInsertRowid, l.id, l.name, l.price, l.qty, l.lineTotal)
      return db.prepare('SELECT * FROM orders WHERE id = ?').get(info.lastInsertRowid)
    })

    res.status(201).json(load(create()))
  })

  // Meri saari orders (login zaroori)
  r.get('/', requireAuth, (req, res) => {
    const rows = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC').all(req.userId)
    res.json(rows.map(load))
  })

  // Ek order number se; sirf us ka malik dekh sakta hai (guest orders ka number hi uska "password" hai)
  r.get('/:number', optionalAuth, (req, res) => {
    const order = db.prepare('SELECT * FROM orders WHERE number = ?').get(req.params.number)
    if (!order) return res.status(404).json({ error: 'Order not found.' })
    if (order.user_id && order.user_id !== req.userId) return res.status(403).json({ error: 'Not your order.' })
    res.json(load(order))
  })

  return r
}

function shape(o) {
  return {
    number: o.number,
    status: o.status,
    name: o.full_name,
    email: o.email,
    mobile: o.mobile,
    address: `${o.address}, ${o.city}, ${o.province}${o.postal ? ' ' + o.postal : ''}`,
    payment: o.payment_method === 'card' ? 'Credit / Debit Card' : 'Cash on Delivery',
    paymentMethod: o.payment_method,
    subtotal: o.subtotal,
    discount: o.discount,
    shipping: o.shipping,
    total: o.total,
    promoCode: o.promo_code,
    createdAt: o.created_at,
  }
}
