
import { defineConfig } from 'vite'

const backend = ['http:', '', '127.0.0.1:8000'].join('/')

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    proxy: {
      '/health': backend,
      '/api': backend
    }
  }
})
