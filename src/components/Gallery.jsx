import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { image } from '../data/images'
import { Photo, Reveal, SectionHeading } from './ui'

const photos = [
  { slug: 'gallery-tapas', caption: 'Tapas for the table', alt: 'A table spread with tapas: pan con tomate, olives, croquetas and small clay dishes', span: 'wide' },
  { slug: 'hero-paella', caption: 'Seafood paella', alt: 'Seafood paella with langoustines and lemon in a wide pan', span: 'tall' },
  { slug: 'about-interior', caption: 'Our dining room', alt: 'Dining tables with white linen beside tall windows' },
  { slug: 'dish-churros', caption: 'Churros con chocolate', alt: 'Churros on a plate beside a cup of thick hot chocolate' },
  { slug: 'gallery-terrace', caption: 'Dining al fresco', alt: 'An outdoor restaurant terrace with tables and umbrellas under the trees', span: 'wide' },
  { slug: 'dish-gambas', caption: 'Gambas al ajillo', alt: 'Prawns in garlic and olive oil in a clay dish' },
  { slug: 'gallery-chuleton', caption: 'Chuletón, sliced to share', alt: 'A sliced rib steak served on a wooden board' },
  { slug: 'drink-sangria', caption: 'Sangria by the jug', alt: 'Two jugs of red sangria with fruit on a bar counter', span: 'tall' },
  { slug: 'gallery-albondigas', caption: 'Bar-counter classics', alt: 'A clay dish of meatballs in tomato sauce with a basket of bread' },
  { slug: 'dish-cheesecake', caption: 'Basque cheesecake', alt: 'A slice of Basque cheesecake with a dark caramelised top' },
]

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)

  const open = (i, e) => {
    triggerRef.current = e.currentTarget
    setIndex(i)
  }
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + photos.length) % photos.length), [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (index !== null && !dialog.open) dialog.showModal()
    if (index === null && dialog.open) {
      dialog.close()
      triggerRef.current?.focus()
    }
  }, [index])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, step])

  const current = index !== null ? photos[index] : null

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <SectionHeading
          eyebrow="La Galería"
          title="A glimpse of the table"
          intro="Plates, pans and the long, slow evenings in between."
        />
        <ul className="gallery__grid">
          {photos.map((p, i) => (
            <Reveal as="li" key={p.slug} className={`gallery__item ${p.span ? `gallery__item--${p.span}` : ''}`} delay={(i % 4) * 70}>
              <button className="gallery__button" onClick={(e) => open(i, e)} aria-label={`View larger: ${p.caption}`}>
                <Photo slug={p.slug} alt={p.alt} sizes="(max-width: 720px) 50vw, 33vw" />
                <span className="gallery__caption">
                  {p.caption}
                  <Expand size={16} aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <figure className="lightbox__figure">
            <img src={image(current.slug).src} alt={current.alt} />
            <figcaption>
              {current.caption}
              <span>{index + 1} / {photos.length}</span>
            </figcaption>
          </figure>
        )}
        <button className="lightbox__btn lightbox__close" onClick={close} aria-label="Close photo viewer"><X size={24} /></button>
        <button className="lightbox__btn lightbox__prev" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft size={28} /></button>
        <button className="lightbox__btn lightbox__next" onClick={() => step(1)} aria-label="Next photo"><ChevronRight size={28} /></button>
      </dialog>
    </section>
  )
}
