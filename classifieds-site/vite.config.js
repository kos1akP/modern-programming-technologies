import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/modern-programming-technologies/',
  build: {
    rollupOptions: {
      output: {
        entryFileNames: `assets/[name].${new Date().getTime()}.js`, // <-- Добавить это
        chunkFileNames: `assets/[name].${new Date().getTime()}.js`, // <-- И это
        assetFileNames: `assets/[name].${new Date().getTime()}.[ext]`, // <-- И это
      }
    }
  }
})