import './OrbitGraphic.css'

const R = 577 // reference orbit diameter in px
const RINGS = [137, 189, 238, 288] // ring 1..4 radii in px at reference
const ringR = RINGS.map((r) => (r / R) * 100)

const glyphs = {
  cloud: <path d="M8 19a5 5 0 0 1 .5-10 6 6 0 0 1 11.500 1.500A4.500 4.500 0 0 1 19 19z" fill="#3a82f5" />,
  wave: <g fill="none" stroke="#ff5a8a" strokeWidth="2.200" strokeLinecap="round"><path d="M6 10c-2 2-2 5 0 7M22 10c2 2 2 5 0 7" /><path d="M10 8c4-2 8 0 8 5s-3 7-6 6-4-5-2-11z" fill="#ff5a8a" /></g>,
  chat: <g fill="#a99cff"><path d="M6 7h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" /><circle cx="10" cy="13" r="1.300" fill="#07051a" /><circle cx="14" cy="13" r="1.300" fill="#07051a" /><circle cx="18" cy="13" r="1.300" fill="#07051a" /></g>,
  people: <g fill="#ff9a5a"><circle cx="13" cy="9" r="4.500" /><path d="M4 22c0-5 4-7 9-7s9 2 9 7z" /></g>,
}

function Avatar({ src }) {
  return src ? <img src={src} alt="" /> : (
    <svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#e9defa" /><circle cx="20" cy="16" r="7" fill="#b59be0" /><path d="M6 40c0-9 6-13 14-13s14 4 14 13z" fill="#b59be0" /></svg>
  )
}

export default function OrbitGraphic({ stat, items }) {
  return (
    <div className="orbit">
      <svg className="orbit__rings" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="ringStroke" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".4" /><stop offset="1" stopColor="#fff" stopOpacity=".04" /></linearGradient>
          <radialGradient id="disc"><stop offset="0" stopColor="rgb(70,80,200)" stopOpacity=".28" /><stop offset="1" stopColor="rgb(70,80,200)" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="50" cy="50" r={ringR[0]} fill="url(#disc)" />
        {ringR.map((r) => <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="url(#ringStroke)" strokeWidth=".2" />)}
      </svg>
      <div className="orbit__stat"><strong>{stat.value}</strong><span>{stat.label}</span></div>
      {items.map((it, i) => (
        <span
          key={i}
          className={`orbit__item orbit__item--${it.type}${it.big ? ' is-big' : ''}`}
          style={{ '--a': `${it.angle}deg`, '--r': RINGS[it.ring - 1] / R, '--s': it.size / R, '--tilt': `${it.tilt || 0}deg`, '--g': it.glow }}
          aria-hidden="true"
        >
          {it.type === 'avatar' ? <Avatar src={it.src} /> : <svg viewBox="0 0 28 28">{glyphs[it.icon]}</svg>}
        </span>
      ))}
    </div>
  )
}
