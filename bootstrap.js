import { assertConfig } from './config.js'
import { initSchema, openDb } from './db.js'
import { seedIfEmpty } from './seed.js'
import { createApp } from './app.js'

/** Database + tables + products tayyar karke app deta hai. Local server aur Vercel dono yahi use karte hain. */
export function createReadyApp() {
  assertConfig()
  const db = openDb()
  let pending
  // Pehli request par ek baar chalta hai; fail ho to agli request dobara koshish karti hai
  const ready = () => (pending ??= (async () => {
    await initSchema(db)
    return seedIfEmpty(db)
  })().catch((e) => { pending = undefined; throw e }))
  return { app: createApp(db, ready), ready }
}
