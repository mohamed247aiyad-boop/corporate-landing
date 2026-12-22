import Reveal from './Reveal'
export default function Faq({ id, data }) {
  return (
    <section id={id} className="sec"><div className="container">
      <Reveal className="sec__head"><h2>{data.title}</h2><p>{data.intro}</p></Reveal>
      <div className="faq">
        {data.items.map((it, i) => (
          <Reveal as="details" key={it.q} delay={i * 70} className="faq__item"><summary>{it.q}</summary><p>{it.a}</p></Reveal>
        ))}
      </div>
    </div></section>
  )
}
