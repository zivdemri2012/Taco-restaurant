// Build a labelled contact sheet of candidate thumbnails for visual review.
import sharp from 'sharp'
import fs from 'node:fs'
const [dir, prefix, outFile] = process.argv.slice(2)
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg') && f.startsWith(prefix)).sort()
const W = 300, H = 210, cols = 6
const tiles = await Promise.all(files.map(async f => {
  const img = await sharp(`${dir}/${f}`).resize(W, H, { fit: 'cover' }).toBuffer()
  const label = Buffer.from(`<svg width="${W}" height="24"><rect width="100%" height="100%" fill="black"/><text x="6" y="17" font-size="15" fill="yellow" font-family="sans-serif">${f.replace('.jpg','')}</text></svg>`)
  return sharp(img).composite([{ input: label, top: 0, left: 0 }]).toBuffer()
}))
const rows = Math.ceil(tiles.length / cols)
await sharp({ create: { width: cols * W, height: rows * H, channels: 3, background: '#fff' } })
  .composite(tiles.map((t, i) => ({ input: t, left: (i % cols) * W, top: Math.floor(i / cols) * H })))
  .jpeg({ quality: 70 }).toFile(outFile)
console.log(files.length, 'tiles ->', outFile)
