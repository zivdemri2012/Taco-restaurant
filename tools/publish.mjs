// Copy the production build from dist/ to the repo root so GitHub Pages can serve it from main.
import fs from 'node:fs'

fs.rmSync('assets', { recursive: true, force: true })
for (const entry of fs.readdirSync('dist')) {
  fs.cpSync(`dist/${entry}`, entry, { recursive: true })
}
fs.writeFileSync('.nojekyll', '')
console.log('Published dist/ to repo root:', fs.readdirSync('dist').join(', '))
