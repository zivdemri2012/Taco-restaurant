import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Source entry lives in src/index.html. `npm run publish` builds to dist/ and copies the
// result to the repo root, which GitHub Pages ("Deploy from a branch": main, /root) serves at
// https://zivdemri2012.github.io/Taco-restaurant/
export default defineConfig({
  plugins: [react()],
  root: 'src',
  publicDir: '../public',
  base: '/Taco-restaurant/',
  build: { outDir: '../dist', emptyOutDir: true },
})
