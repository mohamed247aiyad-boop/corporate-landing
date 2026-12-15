import './FactStrip.css'
export default function FactStrip({ facts }) {
  return (
    <ul className="facts" aria-label="Key facts">
      {facts.map((f) => <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>)}
    </ul>
  )
}
