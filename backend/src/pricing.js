import { config } from './config.js'

/** Promo ka discount nikalo. promo = promo_codes ki row ya null. */
export function discountFor(promo, subtotal) {
  if (!promo || !promo.active || subtotal < promo.min_total) return 0
  const raw = promo.type === 'percent' ? Math.round((subtotal * promo.value) / 100) : promo.value
  return Math.min(raw, subtotal)
}

export function shippingFor(subtotal) {
  return subtotal === 0 || subtotal >= config.freeShippingAbove ? 0 : config.shippingFee
}

export function totals(subtotal, promo) {
  const discount = discountFor(promo, subtotal)
  const shipping = shippingFor(subtotal)
  return { subtotal, discount, shipping, total: subtotal - discount + shipping }
}
