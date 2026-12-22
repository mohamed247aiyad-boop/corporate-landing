import OrbitGraphic from './OrbitGraphic'
import './Hero.css'

export default function Hero({ hero, center, orbit }) {
  return (
    <section id="top" className="hero">
      <div className="hero__text">
        <p className="hero__eyebrow">{hero.eyebrow}</p>
        <h1 className="hero__title">{hero.title}</h1>
        <p className="hero__lead">{hero.lead}</p>
        <div className="hero__actions">
          <a className="btn btn--light" href={hero.primary.href}>{hero.primary.label}</a>
          {hero.secondary && <a className="btn btn--ghost" href={hero.secondary.href}>{hero.secondary.label}</a>}
        </div>
      </div>
      <OrbitGraphic center={center} items={orbit} />
    </section>
  )
}
