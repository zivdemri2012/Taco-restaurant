import { ChevronDown } from 'lucide-react'
import { Photo } from './ui'
import OpenStatus from './OpenStatus'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <Photo
        slug="hero-paella"
        alt="A large pan of seafood paella with langoustines, prawns, mussels and lemon wedges"
        className="hero__image"
        sizes="100vw"
        eager
      />
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content container">
        <OpenStatus className="hero__status" />
        <p className="hero__brand">La Restarunta De Maya</p>
        <h1 className="hero__title">
          A Taste of Spain,
          <br />
          <em>Made with Love.</em>
        </h1>
        <p className="hero__lead">
          Tapas to share, paella cooked to order and long evenings over a jug of sangria. Our kitchen
          follows the recipes of Spanish home cooking, served in a warm Mediterranean dining room.
        </p>
        <div className="hero__actions">
          <a href="#menu" className="btn btn--primary">Explore Our Menu</a>
          <a href="#reserve" className="btn btn--ghost">Reserve a Table</a>
        </div>
      </div>

      <a href="#highlights" className="hero__scroll" aria-label="Scroll to learn more">
        <ChevronDown size={22} />
      </a>
    </section>
  )
}
