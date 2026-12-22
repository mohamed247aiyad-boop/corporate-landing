import { Icon } from './Icons'
import Reveal from './Reveal'
// variant "compact" = small label tiles (industries); default = icon + title + text cards.
export default function CardGrid({ id, data }) {
  const compact = data.variant === 'compact'
  return (
    <section id={id} className="sec"><div className="container">
      <Reveal className="sec__head"><h2>{data.title}</h2><p>{data.intro}</p></Reveal>
      <div className={compact ? 'industries' : 'cards'} style={{ '--cols': data.cols || 4 }}>
        {data.items.map((it, i) => (
          <Reveal key={it.title || it.label} delay={(i % 6) * 70} className={compact ? 'ind' : 'info-card'}>
            <span className="chip"><Icon name={it.icon || 'ring'} size={20} /></span>
            {compact ? <span className="ind__label">{it.label}</span> : <><h3>{it.title}</h3><p>{it.text}</p></>}
          </Reveal>
        ))}
      </div>
    </div></section>
  )
}
