import { Icon } from './Icons'
import Reveal from './Reveal'
export default function Collect({ data }) {
  return (
    <section id="collect" className="sec"><div className="container">
      <Reveal className="sec__head"><h2>{data.title}</h2><p>{data.intro}</p></Reveal>
      <div className="cards">
        {data.cards.map((c, i) => (
          <Reveal as="article" key={c.title} delay={i * 120} className="info-card">
            <span className="info-card__icon"><Icon name={c.icon} size={26} /></span>
            <h3>{c.title}</h3><p>{c.text}</p>
            <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </div></section>
  )
}
