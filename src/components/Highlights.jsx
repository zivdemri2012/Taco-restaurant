import { Flame, UtensilsCrossed, Wine } from 'lucide-react'
import { Reveal } from './ui'

const items = [
  { icon: UtensilsCrossed, title: 'Tapas to share', text: 'Small plates made for passing around the table, from crisp bravas to sizzling gambas.' },
  { icon: Flame, title: 'Paella to order', text: 'Bomba rice and saffron, cooked slowly in the pan for each table. Worth every minute.' },
  { icon: Wine, title: 'Sangria & Spanish wine', text: 'House sangria by the glass or the jug, and a list of wines from across Spain.' },
]

export default function Highlights() {
  return (
    <section id="highlights" className="highlights" aria-label="What we offer">
      <div className="container highlights__grid">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} className="highlight" delay={i * 120}>
            <span className="highlight__icon"><Icon size={22} strokeWidth={1.5} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
