// Vercel is file ko Express ka entry point banata hai (wo "import express" dhoondta hai
// aur "export default app" chahta hai). Local par `npm start` src/server.js se chalta hai.
import express from 'express'
import { createReadyApp } from './src/bootstrap.js'

export const framework = express // sirf is liye ke Vercel is file ko Express pehchane
export default createReadyApp().app
