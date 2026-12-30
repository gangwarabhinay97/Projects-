import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './', // works on github.io/Projects-/ and on your own domain
  plugins: [react(), tailwindcss()],
  build: { chunkSizeWarningLimit: 900 },
})
