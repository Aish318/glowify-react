import { Router } from 'express'
import { z } from 'zod'
import { optionalAuth, requireAuth } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { totals } from '../pricing.js'
import { all, one, wrap } from '../db.js'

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

async function makeNumber(db) {
  for (;;) {
    const n = 'GLW-' + Math.floor(10000 + Math.random() * 90000)
    if (!(await one(db, 'SELECT 1 AS x FROM orders WHERE number = ?', [n]))) return n
  }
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

export function ordersRouter(db) {
  const r = Router()

  const load = async (order) => ({
    ...shape(order),
    items: await all(db, 'SELECT product_id AS id, name, price, qty, line_total AS lineTotal FROM order_items WHERE order_id = ?', [order.id]),
  })

  r.post('/', optionalAuth, validate(orderSchema), wrap(async (req, res) => {
    const { items, customer, paymentMethod, promoCode } = req.body

    // Same product do baar aaye to qty jama kar do
    const merged = new Map()
    for (const i of items) merged.set(i.id, (merged.get(i.id) || 0) + i.qty)

    // Price hamesha DB se; frontend ki bheji hui price par bharosa nahi.
    const ids = [...merged.keys()]
    const found = await all(db, `SELECT id, name, price, in_stock FROM products WHERE id IN (${ids.map(() => '?').join(',')})`, ids)
    const byId = new Map(found.map((p) => [p.id, p]))
    const lines = []
    for (const [id, qty] of merged) {
      const p = byId.get(id)
      if (!p) return res.status(400).json({ error: `Product "${id}" does not exist.` })
      if (!p.in_stock) return res.status(400).json({ error: `${p.name} is out of stock.` })
      lines.push({ id: p.id, name: p.name, price: p.price, qty, lineTotal: p.price * qty })
    }
    const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0)

    let promo = null
    if (promoCode) {
      promo = await one(db, 'SELECT * FROM promo_codes WHERE code = ? AND active = 1', [promoCode.toUpperCase()])
      if (!promo) return res.status(400).json({ error: 'Invalid promo code.' })
      if (subtotal < promo.min_total) return res.status(400).json({ error: 'Promo code minimum order not met.' })
    }
    const t = totals(subtotal, promo)
    const number = await makeNumber(db)

    // Order aur uske items ek saath save hote hain (ya dono, ya koi nahi)
    await db.batch([
      {
        sql: `INSERT INTO orders (number, user_id, full_name, email, mobile, address, city, province, postal,
                                  payment_method, subtotal, discount, shipping, total, promo_code)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [number, req.userId ?? null, customer.fullName, customer.email, customer.mobile, customer.address,
          customer.city, customer.province, customer.postal, paymentMethod, t.subtotal, t.discount, t.shipping,
          t.total, promo ? promo.code : null],
      },
      ...lines.map((l) => ({
        sql: `INSERT INTO order_items (order_id, product_id, name, price, qty, line_total)
              VALUES ((SELECT id FROM orders WHERE number = ?), ?, ?, ?, ?, ?)`,
        args: [number, l.id, l.name, l.price, l.qty, l.lineTotal],
      })),
    ], 'write')

    res.status(201).json(await load(await one(db, 'SELECT * FROM orders WHERE number = ?', [number])))
  }))

  // Meri saari orders (login zaroori)
  r.get('/', requireAuth, wrap(async (req, res) => {
    const rows = await all(db, 'SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC', [req.userId])
    res.json(await Promise.all(rows.map(load)))
  }))

  // Ek order number se; sirf us ka malik dekh sakta hai (guest orders ka number hi uska "password" hai)
  r.get('/:number', optionalAuth, wrap(async (req, res) => {
    const order = await one(db, 'SELECT * FROM orders WHERE number = ?', [req.params.number])
    if (!order) return res.status(404).json({ error: 'Order not found.' })
    if (order.user_id && order.user_id !== req.userId) return res.status(403).json({ error: 'Not your order.' })
    res.json(await load(order))
  }))

  return r
}
