// Vercel is file ko serverless function bana deta hai; sari requests yahin aati hain.
import { createReadyApp } from '../src/bootstrap.js'

export default createReadyApp().app
