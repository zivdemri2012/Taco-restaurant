// Resolves an image slug to its optimized WebP URLs (large + small) for srcset.
const files = import.meta.glob('../assets/images/*.webp', { eager: true, import: 'default' })

const bySlug = {}
for (const [path, url] of Object.entries(files)) {
  const file = path.split('/').pop().replace('.webp', '')
  const small = file.endsWith('-sm')
  const slug = small ? file.slice(0, -3) : file
  bySlug[slug] ??= {}
  bySlug[slug][small ? 'small' : 'large'] = url
}

export function image(slug) {
  const entry = bySlug[slug]
  if (!entry) throw new Error(`Unknown image: ${slug}`)
  return {
    src: entry.large,
    srcSet: `${entry.small} 720w, ${entry.large} 1600w`,
  }
}
