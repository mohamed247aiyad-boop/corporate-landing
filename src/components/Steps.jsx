import Reveal from './Reveal'
// Used for both "How it works" and "Accuracy".
export default function Steps({ id, data }) {
  return (
    <section id={id} className="sec"><div className="container">
      <Reveal className="sec__head"><h2>{data.title}</h2><p>{data.intro}</p></Reveal>
      <ol className="steps" style={{ '--cols': data.cols || 3 }}>
        {data.steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 130} className="step">
            <span className="step__n">{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </div></section>
  )
}
