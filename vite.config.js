import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = nome do repositório, porque o GitHub Pages publica em /<repo>/
export default defineConfig({
  plugins: [react()],
  base: '/Seu-Capivara-Landing-page/',
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
})
