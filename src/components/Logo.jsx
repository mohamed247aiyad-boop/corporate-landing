export default function Logo({ brand, base = '', className = '' }) {
  return (
    <a href={`${base}#top`} className={className} aria-label={`${brand.name} home`}>
      {brand.logoSrc ? <img src={brand.logoSrc} alt="" /> : (
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="currentColor" /></svg>
      )}
      <span className="logo__text"><b>{brand.name}</b>{brand.sub && <small>{brand.sub}</small>}</span>
    </a>
  )
}
