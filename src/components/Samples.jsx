import { useState } from 'react'
import Reveal from './Reveal'
export default function Samples({ data }) {
  const [i, setI] = useState(0)
  const t = data.tables[i]
  return (
    <section id="samples" className="sec"><div className="container">
      <Reveal className="sec__head"><h2>{data.title}</h2><p>{data.intro}</p></Reveal>
      <Reveal className="win">
        <div className="win__bar">
          <span className="win__dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="win__title">Results</span>
          {data.tables.length > 1 && (
            <div className="win__tabs">
              {data.tables.map((x, n) => <button key={x.label} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.label}</button>)}
            </div>
          )}
        </div>
        <div className="win__scroll" tabIndex={0} role="region" aria-label={`${t.label} sample table`}>
          <table key={i}>
            <thead><tr>{t.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {t.rows.map((r, n) => (
                <tr key={n} style={{ '--i': n }}>{r.map((v, k) => <td key={k}>{v || '–'}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="win__note">{data.note}</p>
      </Reveal>
    </div></section>
  )
}
