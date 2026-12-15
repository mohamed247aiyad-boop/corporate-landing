import OrbitGraphic from './OrbitGraphic'
import './Hero.css'

export default function Hero({ hero, stat, orbit }) {
  return (
    <section id="top" className="hero">
      <div className="hero__text">
        <h1 className="hero__title">
          <span className="hero__dark">{hero.dark.map((l) => <span key={l}>{l}</span>)}</span>
          <span className="hero__light">{hero.light.map((l) => <span key={l}>{l}</span>)}</span>
        </h1>
        <a className="pill hero__cta" href={hero.cta.href}>
          {hero.cta.label}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 1.5L8.500 6 4 10.500" /></svg>
        </a>
      </div>
      <OrbitGraphic stat={stat} items={orbit} />
    </section>
  )
}
