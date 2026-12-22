// Legal pages: the text lives in the .md files next to this one, exactly as supplied.
import privacy from './privacy.md?raw'
import terms from './terms.md?raw'
import cookies from './cookies.md?raw'
import disclaimer from './disclaimer.md?raw'

export const legalPages = {
  '/privacy': { title: 'Privacy Policy', md: privacy },
  '/terms': { title: 'Terms & Conditions', md: terms },
  '/cookies': { title: 'Cookie Policy', md: cookies },
  '/disclaimer': { title: 'Disclaimer', md: disclaimer },
}
