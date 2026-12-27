import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { config } from './config.js'
import { productsRouter } from './routes/products.js'
import { authRouter } from './routes/auth.js'
import { ordersRouter } from './routes/orders.js'
import { promoRouter } from './routes/promo.js'

export function createApp(db, ready = async () => {}) {
  const app = express()
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
  app.use(cors({ origin: config.clientOrigins }))
  app.use(express.json({ limit: '100kb' }))

  // Pehli request par database tayyar hone ka intezar
  app.use(async (_req, _res, next) => {
    try { await ready(); next() } catch (e) { next(e) }
  })

  app.get('/', (_req, res) => res.json({ name: 'GlowiFy API', ok: true }))
  app.get('/api/health', (_req, res) => res.json({ ok: true }))
  app.use('/api', productsRouter(db))
  app.use('/api/auth', authRouter(db))
  app.use('/api/promo', promoRouter(db))
  app.use('/api/orders', ordersRouter(db))

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Route not found.' }))

  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' })
    console.error(err)
    res.status(500).json({ error: 'Something went wrong on the server.' })
  })
  return app
}
