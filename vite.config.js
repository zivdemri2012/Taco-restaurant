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
  // Broad browser support so older phones (e.g. iOS 13+) don't get a blank page.
  build: { outDir: '../dist', emptyOutDir: true, target: ['es2019', 'safari13', 'chrome80', 'firefox78'], cssTarget: ['safari13', 'chrome80'] },
})
