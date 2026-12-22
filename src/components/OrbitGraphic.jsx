import './OrbitGraphic.css'
const R = 456 // reference orbit diameter in px; item r/size are px at this scale

export default function OrbitGraphic({ center, items }) {
  return (
    <div className="orbit">
      <svg className="orbit__rings" viewBox="0 0 100 100" aria-hidden="true">
        {[50, 36.9, 24].map((r) => <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth=".18" />)}
      </svg>
      <div className="orbit__center">
        <strong>{center.title.map((l) => <span key={l}>{l}</span>)}</strong>
        <small>{center.text}</small>
      </div>
      {items.map((it, i) => (
        <span key={i} className={`orbit__item orbit__item--${it.type}`} aria-hidden="true"
          style={{ '--a': `${it.angle}deg`, '--r': it.r / R, '--s': it.size / R, '--c': it.color }} />
      ))}
    </div>
  )
}
