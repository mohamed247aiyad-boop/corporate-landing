import { useRef, useState } from 'react'
import Reveal from './Reveal'
import Captcha from './Captcha'

function Field({ f }) {
  const common = { name: f.name, required: f.required, autoComplete: f.autoComplete }
  return (
    <label className={f.full ? 'full' : undefined}>{f.label}
      {f.type === 'textarea' ? <textarea {...common} rows="5" placeholder={f.placeholder} />
        : f.type === 'select' ? (
          <select {...common} defaultValue={f.placeholder ? '' : f.options[0]}>
            {f.placeholder && <option value="" disabled>{f.placeholder}</option>}
            {f.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        ) : <input {...common} type={f.type || 'text'} placeholder={f.placeholder} />}
    </label>
  )
}

export default function ContactForm({ id, data }) {
  const [status, setStatus] = useState('idle')
  const [token, setToken] = useState('')
  const capRef = useRef(null)
  // A CAPTCHA only protects when a server checks the token, so it is active only with a form endpoint + site key.
  const captchaOn = Boolean(data.captcha?.siteKey && data.endpoint)
  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    if (f.company) return // honeypot: bots fill this hidden field
    if (captchaOn && !token) { setStatus('captcha'); return }
    if (!data.endpoint) { // no form service configured: open the visitor's email app
      const lines = data.fields.filter((x) => f[x.name]).map((x) => `${x.label}: ${f[x.name]}`).join('\n')
      window.location.href = `mailto:${data.email}?subject=${encodeURIComponent(`${f.type || 'Request'} – ${f.name}`)}&body=${encodeURIComponent(lines)}`
      setStatus('mailto'); return
    }
    setStatus('sending')
    try {
      const r = await fetch('/api/contact', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  },
  body: JSON.stringify({
    ...f,
    'cf-turnstile-response': token
  })
})
      if (!r.ok) throw new Error('failed')
      form.reset(); setStatus('sent')
    } catch { setStatus('error') }
    capRef.current?.reset() // tokens are single-use
  }
  const msg = { sent: 'Thank you! We received your message.', error: 'Something went wrong. Please try again.', mailto: 'Your email app should open with the message ready to send.', captcha: 'Please complete the verification before sending.', captchaLoad: 'The verification could not be loaded. Please reload the page and try again.' }[status]
  return (
    <section id={id} className="sec"><div className="container contact">
      <Reveal className="sec__head"><h2>{data.title}</h2><p>{data.intro}</p></Reveal>
      <Reveal delay={120} as="form" className="form" onSubmit={onSubmit}>
        <div className="form__grid">{data.fields.map((f) => <Field key={f.name} f={f} />)}</div>
        {captchaOn && <Captcha ref={capRef} provider={data.captcha.provider} siteKey={data.captcha.siteKey} onToken={setToken} onError={() => setStatus('captchaLoad')} />}
        <input className="hp" name="company" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <button className="pill form__submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : data.submit}</button>
        <p className="form__status" role="status">{msg}</p>
      </Reveal>
    </div></section>
  )
}
