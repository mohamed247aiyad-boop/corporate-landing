import { useState } from 'react'
import Reveal from './Reveal'
export default function ContactForm({ data }) {
  const [status, setStatus] = useState('idle')
  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    if (f.company) return // honeypot: bots fill this hidden field
    if (!data.endpoint) { // no form service configured: open the visitor's email app
      const body = `${f.message}\n\n${f.name} <${f.email}>`
      window.location.href = `mailto:${data.email}?subject=${encodeURIComponent(`${f.type} – ${f.name}`)}&body=${encodeURIComponent(body)}`
      setStatus('mailto'); return
    }
    setStatus('sending')
    try {
      const r = await fetch(data.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
      if (!r.ok) throw new Error('failed')
      form.reset(); setStatus('sent')
    } catch { setStatus('error') }
  }
  const msg = { sent: 'Thank you! We received your message.', error: 'Something went wrong. Please try again.', mailto: 'Your email app should open with the message ready to send.' }[status]
  return (
    <section id="contact" className="sec"><div className="container contact">
      <Reveal className="sec__head"><h2>{data.title}</h2><p>{data.intro}</p></Reveal>
      <Reveal delay={120} as="form" className="form" onSubmit={onSubmit}>
        <div className="form__row">
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
        </div>
        <label>Request type<select name="type" defaultValue={data.requestTypes[0]}>{data.requestTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Your message<textarea name="message" rows="6" required placeholder="Tell us what you need, or the details of your request." /></label>
        <input className="hp" name="company" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <button className="pill form__submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : data.submit}</button>
        <p className="form__status" role="status">{msg}</p>
      </Reveal>
    </div></section>
  )
}
