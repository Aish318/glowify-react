import { Router } from 'express'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'
import { discountFor } from '../pricing.js'
import { one, wrap } from '../db.js'

const schema = z.object({
  code: z.string().trim().min(1, 'Enter a promo code.'),
  subtotal: z.number().int().nonnegative(),
})

export function promoRouter(db) {
  const r = Router()

  r.post('/validate', validate(schema), wrap(async (req, res) => {
    const code = req.body.code.toUpperCase()
    const promo = await one(db, 'SELECT * FROM promo_codes WHERE code = ? AND active = 1', [code])
    if (!promo) return res.status(404).json({ error: 'Invalid promo code.' })
    if (req.body.subtotal < promo.min_total) {
      return res.status(400).json({ error: `This code needs a minimum order of Rs. ${promo.min_total.toLocaleString('en-PK')}.` })
    }
    res.json({ code: promo.code, discount: discountFor(promo, req.body.subtotal) })
  }))

  return r
}
