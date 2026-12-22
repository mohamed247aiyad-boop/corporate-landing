import './FactStrip.css'
export default function FactStrip({ facts }) {
  return (
    <ul className="facts" aria-label="Highlights">
      {facts.map((f) => <li key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>)}
    </ul>
  )
}
