import Header from './Header'
import Footer from './Footer'
import LegalDoc from './LegalDoc'

export default function LegalPage({ site, doc }) {
  let md = doc.md
  // Optional: fill the "[Insert ...]" tokens from site.legal.placeholders (left as supplied when empty).
  Object.entries(site.legal.placeholders).forEach(([token, value]) => { if (value) md = md.split(token).join(value) })
  return (
    <div id="top">
      <div className="page"><div className="card card--legal"><Header brand={site.brand} nav={site.nav} auth={site.auth} base="/" /></div></div>
      <div className="below">
        <main className="container"><LegalDoc md={md} /></main>
        <Footer brand={site.brand} footer={site.footer} base="/" />
      </div>
    </div>
  )
}
