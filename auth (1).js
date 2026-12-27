import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { requireAuth, signToken } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { one, wrap } from '../db.js'

const email = z.string().trim().toLowerCase().email('Please enter a valid email address.')
const password = z.string().min(6, 'Password must be at least 6 characters.').max(100)

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  email,
  password,
})
const loginSchema = z.object({ email, password: z.string().min(1, 'Password is required.') })

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email })

export function authRouter(db) {
  const r = Router()

  r.post('/register', validate(registerSchema), wrap(async (req, res) => {
    const { name, email, password } = req.body
    if (await one(db, 'SELECT 1 AS x FROM users WHERE email = ?', [email])) {
      return res.status(409).json({ error: 'An account with this email already exists.' })
    }
    const hash = bcrypt.hashSync(password, 10)
    const info = await db.execute({ sql: 'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', args: [name, email, hash] })
    const user = { id: Number(info.lastInsertRowid), name, email }
    res.status(201).json({ token: signToken(user), user: publicUser(user) })
  }))

  r.post('/login', validate(loginSchema), wrap(async (req, res) => {
    const { email, password } = req.body
    const user = await one(db, 'SELECT * FROM users WHERE email = ?', [email])
    // Same message dono halat mein: attacker ko pata na chale email register hai ya nahi
    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: 'Incorrect email or password.' })
    }
    res.json({ token: signToken(user), user: publicUser(user) })
  }))

  r.get('/me', requireAuth, wrap(async (req, res) => {
    const user = await one(db, 'SELECT id, name, email FROM users WHERE id = ?', [req.userId])
    if (!user) return res.status(401).json({ error: 'Account not found.' })
    res.json({ user })
  }))

  return r
}
