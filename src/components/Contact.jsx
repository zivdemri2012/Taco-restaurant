import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { contact, hoursSummary, socials } from '../data/site'
import { Reveal, SectionHeading } from './ui'
import SocialIcon from './SocialIcon'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading eyebrow="Visítanos" title="Find Us" intro="We'd love to see you. Drop in for tapas at the bar or book ahead for dinner." />

        <div className="contact__grid">
          <Reveal className="contact__card">
            <ul className="contact__list">
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <h3>Address</h3>
                  <p>{contact.addressLines.map((l) => <span key={l}>{l}</span>)}</p>
                </div>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <h3>Phone</h3>
                  <p><a href={contact.phoneHref}>{contact.phoneDisplay}</a></p>
                </div>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <h3>Email</h3>
                  <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
                </div>
              </li>
            </ul>
            <p className="contact__placeholder">Address, phone and email above are placeholders until the restaurant's details are confirmed.</p>

            <div className="contact__social">
              <h3>Follow along</h3>
              <div>
                {socials.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`}>
                    <SocialIcon name={s.name} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="contact__card contact__hours" delay={100}>
            <h3><Clock aria-hidden="true" /> Opening Hours</h3>
            <dl>
              {hoursSummary.map((h) => (
                <div key={h.days} className={h.time === 'Closed' ? 'is-closed' : ''}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="contact__kitchen">Kitchen closes 45 minutes before closing time. Paella orders are taken until one hour before closing.</p>
            <a href="#reserve" className="btn btn--primary btn--block">Reserve a Table</a>
          </Reveal>

          <Reveal className="map" delay={200}>
            <MapIllustration />
            <div className="map__label">
              <MapPin size={18} aria-hidden="true" />
              <span><strong>Map placeholder</strong> · An interactive map will appear here once the address is confirmed.</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** Decorative city-grid illustration (Eixample-style blocks with chamfered corners). */
function MapIllustration() {
  const blocks = []
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      const x = 14 + c * 86
      const y = 10 + r * 86
      blocks.push(<path key={`${r}-${c}`} d={`M${x + 12} ${y}h44l12 12v44l-12 12h-44l-12-12v-44z`} />)
    }
  }
  return (
    <svg className="map__svg" viewBox="0 0 620 440" role="img" aria-label="Illustrated street map placeholder">
      <rect width="620" height="440" className="map__bg" />
      <g className="map__blocks">{blocks}</g>
      <path className="map__avenue" d="M-20 470 L640 -40" />
      <path className="map__park" d="M445 268h56l12 12v44l-12 12h-56l-12-12v-44z" />
      <g className="map__pin" transform="translate(296 176)">
        <circle r="34" className="map__pulse" />
        <path d="M0-30c-13 0-22 9.5-22 21.5C-22 6-0 26 0 26S22 6 22-8.5C22-20.5 13-30 0-30z" />
        <circle cy="-9" r="7.5" className="map__pin-dot" />
      </g>
    </svg>
  )
}
