import { Icon } from './Icons'
import Reveal from './Reveal'
export default function Collect({ id, data }) {
  return (
    <section id={id} className="sec"><div className="container">
      <Reveal className="sec__head"><h2>{data.title}</h2><p>{data.intro}</p></Reveal>
      <div className="cards" style={{ '--cols': 3 }}>
        {data.cards.map((c, i) => (
          <Reveal as="article" key={c.title} delay={i * 120} className="info-card">
            <span className="chip"><Icon name={c.icon} size={20} /></span>
            <h3>{c.title}</h3><p>{c.text}</p>
            <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </Reveal>
        ))}
      </div>
      {data.flexible && (
        <Reveal className="band"><h3>{data.flexible.title}</h3><ul className="tags">{data.flexible.tags.map((t) => <li key={t}>{t}</li>)}</ul></Reveal>
      )}
    </div></section>
  )
}
