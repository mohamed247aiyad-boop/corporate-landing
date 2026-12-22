import { useState } from 'react'
import Logo from './Logo'
import { Icon } from './Icons'
import './Header.css'

export default function Header({ brand, nav, auth, base = '' }) {
  const h = (x) => (x.startsWith('#') ? base + x : x)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className={`header${open ? ' is-open' : ''}`}>
      <Logo brand={brand} base={base} className="header__logo" />
      <button className="header__toggle" aria-expanded={open} aria-controls="main-nav" aria-label="Toggle menu" onClick={() => setOpen(!open)}><span /><span /></button>
      <nav id="main-nav" className="header__nav" aria-label="Primary">
        <ul>
          {nav.map((n) => (
            <li key={n.label} className={n.children ? 'has-sub' : undefined}>
              <a href={h(n.href)} onClick={close}>{n.label}{n.children && <Icon name="chevron" size={14} />}</a>
              {n.children && <ul className="sub">{n.children.map((c) => <li key={c.label}><a href={h(c.href)} onClick={close}>{c.label}</a></li>)}</ul>}
            </li>
          ))}
        </ul>
      </nav>
      <div className="header__auth">
        {auth.login && <a className="header__login" href={auth.login.href}>{auth.login.label}</a>}
        <a className="pill" href={h(auth.join.href)}>{auth.join.label}</a>
      </div>
    </header>
  )
}
