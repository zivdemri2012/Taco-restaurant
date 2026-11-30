import { Photo, Reveal, SectionHeading } from './ui'

const values = [
  { title: 'Cocina de siempre', text: 'Recipes from the Spanish home kitchen, cooked the slow way, without shortcuts.' },
  { title: 'Product first', text: 'Good olive oil, ripe tomatoes, saffron, fresh seafood. Simple food depends on its ingredients.' },
  { title: 'Sobremesa', text: 'Nobody rushes you here. Stay after the plates are cleared and order another coffee.' },
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal className="about__media">
          <div className="about__arch">
            <Photo
              slug="about-interior"
              alt="A bright dining room with white tablecloths set beside large windows and green trees outside"
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </div>
          <div className="about__badge" aria-hidden="true">
            <span>Hecho</span>
            <span>con</span>
            <span>cariño</span>
          </div>
        </Reveal>

        <div className="about__text">
          <SectionHeading eyebrow="Nuestra Historia" title="Where Spain sits down to dinner" align="left" />
          <Reveal as="p" className="about__lead" delay={80}>
            La Restarunta De Maya is built around the Spanish table: the one that gets crowded with small plates, where
            the bread goes round twice and conversation lasts longer than the meal.
          </Reveal>
          <Reveal as="p" delay={140}>
            In the kitchen we cook the classics the way they are made at home in Spain: patatas bravas with a proper
            pimentón sauce, croquetas rolled by hand, paella that takes its time in the pan. We don't reinvent these
            dishes. We just try to make them as well as we can, every service.
          </Reveal>
          <Reveal as="p" delay={200}>
            The room around them is lighter and more modern, with Mediterranean colours, natural light and
            terracotta. Come for a quick vermut and a few tapas at the bar, or settle in for a long dinner with
            friends. Either way, you're welcome.
          </Reveal>

          <ul className="about__values">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={240 + i * 80}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
