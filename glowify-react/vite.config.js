import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Development mein /api ki requests backend (port 5000) ko chali jati hain
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': 'http://localhost:5000' },
  },
})
