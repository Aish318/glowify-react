import jwt from 'jsonwebtoken'
import { config } from '../config.js'

export function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, config.jwtSecret, { expiresIn: config.jwtExpiresIn })
}

function readToken(req) {
  const h = req.headers.authorization || ''
  return h.startsWith('Bearer ') ? h.slice(7) : null
}

/** Login zaroori hai. */
export function requireAuth(req, res, next) {
  const token = readToken(req)
  if (!token) return res.status(401).json({ error: 'Please sign in first.' })
  try {
    const payload = jwt.verify(token, config.jwtSecret)
    req.userId = Number(payload.sub)
    next()
  } catch {
    res.status(401).json({ error: 'Session expired. Please sign in again.' })
  }
}

/** Login ho to user pehchano, na ho to guest chalne do (guest checkout). */
export function optionalAuth(req, _res, next) {
  const token = readToken(req)
  if (token) {
    try {
      req.userId = Number(jwt.verify(token, config.jwtSecret).sub)
    } catch {
      /* kharab token ko guest samjho */
    }
  }
  next()
}
