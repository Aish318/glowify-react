import { config } from './config.js'
import { createReadyApp } from './bootstrap.js'

const { app, ready } = createReadyApp()
console.log('Catalog ready:', await ready())
app.listen(config.port, () => console.log(`GlowiFy API running on http://localhost:${config.port}`))
