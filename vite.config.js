import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from GitHub Pages at https://zivdemri2012.github.io/Taco-restaurant/
export default defineConfig({
  plugins: [react()],
  base: '/Taco-restaurant/',
})
