export default function Logo({ brand, className = '' }) {
  return (
    <a href="#top" className={className} aria-label={`${brand.name} home`}>
      {brand.logoSrc ? <img src={brand.logoSrc} alt="" /> : (
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="currentColor" /><rect x="7" y="7" width="10" height="10" rx="2" fill="#c9b3f2" /></svg>
      )}
      <span>{brand.name}</span>
    </a>
  )
}
