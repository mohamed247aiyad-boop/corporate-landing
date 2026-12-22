import Reveal from './Reveal'
// Highlight panel: title + text (+ optional tags, button, and a list of points on the right).
export default function Panel({ id, data }) {
  return (
    <section id={id} className="sec sec--tight"><div className="container">
      <Reveal className={`panel${data.points ? '' : ' panel--single'}`}>
        <div>
          <h2>{data.title}</h2><p>{data.text}</p>
          {data.tags && <ul className="tags">{data.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
          {data.cta && <a className="btn btn--light" href={data.cta.href}>{data.cta.label}</a>}
        </div>
        {data.points && <ul className="panel__points">{data.points.map((p) => <li key={p}>{p}</li>)}</ul>}
      </Reveal>
    </div></section>
  )
}
