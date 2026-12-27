import 'dotenv/config'

const DEFAULT_SECRET = 'dev-only-secret-change-me'

export const config = {
  port: Number(process.env.PORT) || 5000,
  jwtSecret: process.env.JWT_SECRET || DEFAULT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean),
  // Local: file:./data/glowify.db  |  Deploy: libsql://xxxx.turso.io (+ token)
  dbUrl: process.env.TURSO_DATABASE_URL || 'file:./data/glowify.db',
  dbToken: process.env.TURSO_AUTH_TOKEN || undefined,
  freeShippingAbove: 3000,
  shippingFee: 250,
}

export function assertConfig() {
  if (process.env.NODE_ENV === 'production' && config.jwtSecret === DEFAULT_SECRET) {
    throw new Error('JWT_SECRET environment variable set karein (production mein default secret allowed nahi).')
  }
}
