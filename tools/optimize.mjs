// Convert raw photos to optimized WebP in two sizes (large + small for srcset).
import sharp from 'sharp'
import fs from 'node:fs'
const out = 'src/assets/images'
for (const f of fs.readdirSync('raw-photos').filter(f => f.endsWith('.jpg'))) {
  const name = f.replace('.jpg', '')
  const img = sharp(`raw-photos/${f}`).rotate()
  await img.clone().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${out}/${name}.webp`)
  await img.clone().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 70 }).toFile(`${out}/${name}-sm.webp`)
}
console.log('done')
