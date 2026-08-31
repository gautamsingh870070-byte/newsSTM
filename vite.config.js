import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/new_prevahnews/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/public': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/translate-api': {
        target: 'https://translate.googleapis.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/translate-api/, '')
      },
      '/translate-api-fallback': {
        target: 'https://clients5.google.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/translate-api-fallback/, '')
      }
    }
  }
})
