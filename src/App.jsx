import { useEffect, useRef, useState } from 'react'
import { site } from './config/siteConfig'
import { legalPages } from './content/legal'
import Header from './components/Header'
import Hero from './components/Hero'
import FactStrip from './components/FactStrip'
import CardGrid from './components/CardGrid'
import Collect from './components/Collect'
import Steps from './components/Steps'
import Samples from './components/Samples'
import Panel from './components/Panel'
import Faq from './components/Faq'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import LegalPage from './components/LegalPage'

function Home() {
  return (
    <>
      <div className="page">
        <div className="card">
          <Header brand={site.brand} nav={site.nav} auth={site.auth} />
          <main><Hero hero={site.hero} center={site.heroCenter} orbit={site.orbit} /></main>
          <FactStrip facts={site.facts} />
        </div>
      </div>
      <div className="below">
        <CardGrid id="why" data={site.why} />
        <Collect id="offer" data={site.collect} />
        <Steps id="how" data={site.how} />
        <Steps id="quality" data={site.quality} />
        <Samples data={site.samples} />
        <Panel id="promise" data={site.promise} />
        <Panel id="audience" data={site.audience} />
        <Faq id="faq" data={site.faq} />
        <ContactForm id="contact" data={site.contact} />
        <Footer brand={site.brand} footer={site.footer} />
      </div>
    </>
  )
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const fromClick = useRef(false)
  const homeTitle = useRef(document.title)

  useEffect(() => { // client-side navigation for same-site links (no router dependency)
    const onPop = () => setPath(window.location.pathname)
    const onClick = (e) => {
      const a = e.target.closest?.('a')
      if (!a || a.target || a.hasAttribute('download') || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const u = new URL(a.href, window.location.href)
      if (u.origin !== window.location.origin || u.pathname === window.location.pathname) return
      e.preventDefault(); fromClick.current = true
      window.history.pushState({}, '', u.pathname + u.search + u.hash); setPath(u.pathname)
    }
    window.addEventListener('popstate', onPop); document.addEventListener('click', onClick)
    return () => { window.removeEventListener('popstate', onPop); document.removeEventListener('click', onClick) }
  }, [])

  const key = path.replace(/\/+$/, '') || '/'
  const doc = legalPages[key]
  useEffect(() => {
    document.title = doc ? `${doc.title} – ${site.footer.brandName}` : homeTitle.current
    if (!fromClick.current) return
    fromClick.current = false
    const el = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0)
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps

  return doc ? <LegalPage site={site} doc={doc} /> : <Home />
}
