import { useRef, useState } from 'react'
import { categories, menu } from '../data/menu'
import { Photo, Reveal, SectionHeading, euro } from './ui'

const tabs = [{ id: 'all', label: 'Full Menu', spanish: 'La carta' }, ...categories]

export default function Menu() {
  const [active, setActive] = useState('all')
  const tabRefs = useRef([])

  const visibleCategories = active === 'all' ? categories : categories.filter((c) => c.id === active)

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e, index) => {
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!delta) return
    const next = (index + delta + tabs.length) % tabs.length
    setActive(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <SectionHeading
          eyebrow="La Carta"
          title="Our Menu"
          intro="Order a few tapas for the table, a main to share, and leave room for churros. Prices include VAT."
        />

        <Reveal className="menu__tabs" role="tablist" aria-label="Menu categories">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls="menu-panel"
              tabIndex={active === tab.id ? 0 : -1}
              className={`menu__tab ${active === tab.id ? 'is-active' : ''}`}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className="menu__tab-label">{tab.label}</span>
              <span className="menu__tab-es">{tab.spanish}</span>
            </button>
          ))}
        </Reveal>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="menu__panel" key={active}>
          {visibleCategories.map((cat) => (
            <div key={cat.id} className="menu__category">
              <div className="menu__category-head">
                <h3>{cat.label}</h3>
                <span>{cat.spanish}</span>
              </div>
              <ul className="menu__grid">
                {menu
                  .filter((d) => d.category === cat.id)
                  .map((dish, i) => (
                    <li key={dish.id} className="dish" style={{ '--i': i }}>
                      <div className="dish__media">
                        <Photo slug={dish.image} alt={dish.name} sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                      </div>
                      <div className="dish__body">
                        <div className="dish__title-row">
                          <h4>{dish.name}</h4>
                          <span className="dish__leader" aria-hidden="true" />
                          <span className="dish__price">{euro(dish.price)}</span>
                        </div>
                        <p className="dish__es">
                          {dish.spanish}
                          {dish.priceNote && <span className="dish__note"> · {dish.priceNote}</span>}
                        </p>
                        <p className="dish__desc">{dish.description}</p>
                        <ul className="dish__tags" aria-label="Dietary notes">
                          {dish.tags.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="menu__allergens">
          Please tell your server about any allergies or dietary requirements. Our full allergen information is available on request.
        </p>
      </div>
    </section>
  )
}
