import { config } from './config.js'
import { openDb } from './db.js'
import { seed } from './seed.js'
import { createApp } from './app.js'

if (process.env.NODE_ENV === 'production' && config.jwtSecret === 'dev-only-secret-change-me') {
  console.error('JWT_SECRET set karein (.env) — production mein default secret allowed nahi.')
  process.exit(1)
}

const db = openDb()
console.log('Catalog ready:', seed(db)) // har start par products sync ho jate hain
createApp(db).listen(config.port, () => console.log(`GlowiFy API running on http://localhost:${config.port}`))
