export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { 'cf-turnstile-response': token, ...formData } = req.body || {}

    if (!token) {
      return res.status(400).json({ error: 'CAPTCHA token is missing' })
    }

    const secret = process.env.TURNSTILE_SECRET_KEY

    if (!secret) {
      return res.status(500).json({ error: 'Server configuration error' })
    }

    // Verify the CAPTCHA with Cloudflare
    const verification = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret,
          response: token,
        }),
      }
    )

    const result = await verification.json()

    if (!result.success) {
      return res.status(403).json({ error: 'CAPTCHA verification failed' })
    }

    // Forward the verified form submission to Formspree
    const formResponse = await fetch(
      'https://formspree.io/f/myejnadd',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      }
    )

    if (!formResponse.ok) {
      return res.status(502).json({ error: 'Form submission failed' })
    }

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}