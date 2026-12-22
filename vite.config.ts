import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      // Two pages: the portfolio and the printable CV.
      input: { main: resolve(import.meta.dirname, 'index.html'), cv: resolve(import.meta.dirname, 'cv.html') },
    },
  },
})
