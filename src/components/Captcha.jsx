
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

const PROVIDERS = {
  hcaptcha: {
    src: 'https://js.hcaptcha.com/1/api.js?render=explicit',
    api: 'hcaptcha',
  },
  turnstile: {
    src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',
    api: 'turnstile',
  },
}

function loadApi(provider) {
  return new Promise((resolve, reject) => {
    if (window[provider.api]?.render) {
      return resolve(window[provider.api])
    }

    let script = document.querySelector(`script[src="${provider.src}"]`)

    if (!script) {
      script = document.createElement('script')
      script.src = provider.src
      script.async = true
      document.head.appendChild(script)
    }

    script.addEventListener('load', () => {
      if (window[provider.api]?.render) {
        resolve(window[provider.api])
      } else {
        reject(new Error('CAPTCHA API unavailable'))
      }
    }, { once: true })

    script.addEventListener('error', reject, { once: true })
  })
}

const Captcha = forwardRef(function Captcha(
  { provider = 'turnstile', siteKey, onToken, onError },
  ref
) {
  const box = useRef(null)
  const api = useRef(null)
  const widget = useRef(null)

  useImperativeHandle(ref, () => ({
    reset() {
      if (api.current && widget.current !== null) {
        api.current.reset(widget.current)
      }
      onToken('')
    },
  }))

  useEffect(() => {
    let cancelled = false

    loadApi(PROVIDERS[provider])
      .then((captchaApi) => {
        if (cancelled || !box.current) return

        api.current = captchaApi

        widget.current = captchaApi.render(box.current, {
          sitekey: siteKey,
          theme: 'dark',
          callback: onToken,
          'expired-callback': () => onToken(''),
          'error-callback': () => {
            onToken('')
            onError?.()
          },
        })
      })
      .catch(() => {
        if (!cancelled) onError?.()
      })

    return () => {
      cancelled = true

      if (api.current && widget.current !== null) {
        api.current.remove?.(widget.current)
      }

      widget.current = null
      api.current = null

      if (box.current) {
        box.current.innerHTML = ''
      }
    }
  }, [provider, siteKey])

  return <div ref={box} className="form__captcha" />
})

export default Captcha
