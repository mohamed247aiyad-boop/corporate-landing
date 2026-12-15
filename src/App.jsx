import { site } from './config/siteConfig'
import Header from './components/Header'
import Hero from './components/Hero'
import FactStrip from './components/FactStrip'
import Collect from './components/Collect'
import Steps from './components/Steps'
import Samples from './components/Samples'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <div className="page">
        <div className="card">
          <Header brand={site.brand} nav={site.nav} auth={site.auth} />
          <main><Hero hero={site.hero} stat={site.stat} orbit={site.orbit} /></main>
          <FactStrip facts={site.facts} />
        </div>
      </div>
      <div className="below">
        <Collect data={site.collect} />
        <Steps id="how" data={site.how} />
        <Steps id="accuracy" data={site.accuracy} />
        <Samples data={site.samples} />
        <ContactForm data={site.contact} />
        <Footer brand={site.brand} footer={site.footer} />
      </div>
    </>
  )
}
