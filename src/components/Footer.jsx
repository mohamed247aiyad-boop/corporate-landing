import Logo from './Logo'
import { Icon } from './Icons'
export default function Footer({ brand, footer }) {
  return (
    <footer id="footer" className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo brand={brand} className="footer__logo" /><p>{brand.tagline}</p>
          <div className="footer__social">
            {footer.socials.map((s) => <a key={s.name} href={s.href} aria-label={s.name} target="_blank" rel="noopener noreferrer"><Icon name={s.icon} size={22} /></a>)}
          </div>
        </div>
        {footer.groups.map((g) => (
          <nav key={g.title} aria-label={g.title}><h2>{g.title}</h2><ul>{g.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul></nav>
        ))}
      </div>
<div className="container footer__bottom">
  <span>© {new Date().getFullYear()} {brand.name}</span>
</div>      </footer>
  )
}
