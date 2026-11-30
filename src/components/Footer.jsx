import { useRef } from 'react'
import { X } from 'lucide-react'
import credits from '../data/credits.json'
import { contact, hoursSummary, navLinks, socials } from '../data/site'
import { Logo } from './ui'
import SocialIcon from './SocialIcon'

export default function Footer() {
  const dialogRef = useRef(null)
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__tiles" aria-hidden="true" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <Logo className="footer__mark" />
            <span>La Restarunta<br /><em>De Maya</em></span>
          </a>
          <p>Spanish home cooking in a warm, modern Mediterranean dining room. ¡Buen provecho!</p>
          <div className="footer__social">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`}>
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <h3>Explore</h3>
          <ul>
            {navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}
            <li><a href="#reserve">Reservations</a></li>
          </ul>
        </nav>

        <div className="footer__col">
          <h3>Hours</h3>
          <ul>
            {hoursSummary.map((h) => <li key={h.days}><span>{h.days}</span><br /><small>{h.time}</small></li>)}
          </ul>
        </div>

        <div className="footer__col">
          <h3>Contact</h3>
          <ul>
            {contact.addressLines.map((l) => <li key={l}>{l}</li>)}
            <li><a href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} La Restarunta De Maya. All rights reserved.</p>
        <p>
          Online reservations are a demo. ·{' '}
          <button type="button" className="link-button" onClick={() => dialogRef.current?.showModal()}>Photo credits</button>
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="credits"
        aria-labelledby="credits-title"
        onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
      >
        <div className="credits__inner">
          <div className="credits__head">
            <h2 id="credits-title">Photo credits</h2>
            <button className="icon-button" onClick={() => dialogRef.current.close()} aria-label="Close photo credits"><X size={22} /></button>
          </div>
          <p>Photographs from Wikimedia Commons, resized and cropped for this site.</p>
          <ul>
            {Object.entries(credits).map(([slug, c]) => (
              <li key={slug}>
                <a href={c.page} target="_blank" rel="noopener noreferrer">{c.title.replace(/\.(jpe?g)$/i, '')}</a>
                <span> by {c.author}, </span>
                {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a> : c.license}
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </footer>
  )
}
