import { useReveal } from '../hooks/useReveal'
import { image } from '../data/images'

export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ '--delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

export function SectionHeading({ eyebrow, title, intro, align = 'center', light = false }) {
  return (
    <Reveal className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <Flourish />
      {intro && <p className="section-heading__intro">{intro}</p>}
    </Reveal>
  )
}

/** Small ornamental divider: two rules with a stylised eight-point tile star between them. */
export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 120 16" aria-hidden="true">
      <path d="M0 8h46M74 8h46" stroke="currentColor" strokeWidth="1" />
      <path d="M60 1l2.5 4.5L67 8l-4.5 2.5L60 15l-2.5-4.5L53 8l4.5-2.5z" fill="currentColor" />
      <circle cx="49" cy="8" r="1.4" fill="currentColor" />
      <circle cx="71" cy="8" r="1.4" fill="currentColor" />
    </svg>
  )
}

export function Photo({ slug, alt, sizes = '(max-width: 720px) 100vw, 50vw', className = '', eager = false }) {
  const { src, srcSet } = image(slug)
  return (
    <img
      className={className}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}

export function Logo({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 48" aria-hidden="true">
      <path d="M4 46V20a16 16 0 0 1 32 0v26" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9 46V21a11 11 0 0 1 22 0v25" fill="none" stroke="currentColor" strokeWidth="1" opacity=".6" />
      <path d="M13 38V24l7 9 7-9v14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="20" cy="12" r="1.8" fill="currentColor" />
    </svg>
  )
}

export const euro = (n) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 }).format(n)
