// Everything editable lives here: copy, links, sample tables, form settings.
export const site = {
  brand: { name: 'OSO', logoSrc: '/logo.png', tagline: 'Contact data, collected and organized for you.' },
  nav: [
    { label: 'What We Offer', href: '#collect' },
    { label: 'Our Process', href: '#how' },
    { label: 'Accuracy', href: '#accuracy' },
    { label: 'Samples', href: '#samples' },
  ],
  auth: { join: { label: 'Contact us', href: '#contact' } },
  hero: {
    dark: ['Organized Contact Data'],
    light: ['Built Around Your Business Needs'],
    cta: { label: 'Get your free sample', href: '#contact' }, // scrolls to the form
  },
  stat: { value: '41K', label: 'US Zip Codes covered' },
  facts: [ // strip at the bottom of the hero card
    { value: '9', label: 'Data fields included in each profile' },
    { value: '3', label: 'Contact numbers available per record' },
    { value: '3', label: 'Verification stages for better data quality' },
  ],
  collect: {
    title: 'The Data We Provide',
    intro: 'We organize essential contact details into structured records making information easier to review , access and manage.',
    cards: [
      { icon: 'user', title: 'Names and age', text: 'We compile individual identification details, including available first names, last names, and age information.', tags: ['First name', 'Last name', 'Age'] },
      { icon: 'pin', title: 'Addresses', text: 'Access organized address details, including street information, city names, ZIP codes, and available address history.', tags: ['Street address', 'City', 'Zip code'] },
      { icon: 'phone', title: 'Phone numbers', text: 'Each record can include up to three associated phone numbers, organized for convenient reference', tags: ['Primary phone', 'Additional phone', 'Alternate phone'] },
    ],
  },
  how: {
    title: 'How it works',
    intro: 'From your request to a ready-to-use file.',
    steps: [
      { title: 'Tell us what you need', text: 'Describe the data you are looking for in the form below. ' },
      { title: 'We collect and organize', text: 'We gather the records and arrange them in the same nine columns. ' },
      { title: 'You receive clean records', text: 'We send the results by email, ready to open and search. ' },
    ],
  },
  accuracy: {
    title: 'Our Data Quality Process',
    intro: 'We follow a structured review process to maintain consistent, organized, and reliable information across our records. Replace this text with your own description of your accuracy process.',
    steps: [
      { title: 'Initial Data Review', text: 'Every record goes through an initial review to identify missing details and information consistency.' },
      { title: 'Information Cross-Check', text: 'We examine available details and compare related information to identify potential inconsistencies.' },
      { title: 'Final Quality Assessment', text: 'A final review helps ensure records follow our formatting and quality standards before delivery.' },
    ],
  },
  // Add, remove or edit tables freely. Empty strings show as "–". The first column is bold.
  samples: {
    title: 'Explore Data Samples',
    intro: 'Take a look at sample records to understand how our information is structured and presented. You cancustomize the displayed examples to match your requirements',
    note: 'View Complete Records and Browse Phone Details.',
    tables: [
      {
        label: 'Full records',
        columns: ['First name', 'Last name', 'Age', 'Street', 'City', 'Zip', '1st phone', '2nd phone', '3rd phone'],
        rows: [
          ['Alex', 'Morgan', '44', '12 Cedar Ave', 'Fairview', '10001', '(555) 010-0111', '(555) 010-0112', ''],
          ['Dana', 'Whitfield', '37', '830 Lake St', 'Riverton', '20002', '(555) 010-0213', '', ''],
          ['Sam', 'Okafor', '52', '9 Hill Rd', 'Oakdale', '30003', '(555) 010-0314', '(555) 010-0315', '(555) 010-0316'],
          ['Lena', 'Brandt', '29', '401 Pine Ct', 'Greenville', '40004', '(555) 010-0417', '(555) 010-0418', ''],
          ['Omar', 'Haddad', '61', '77 Elm Blvd', 'Lakeside', '50005', '(555) 010-0519', '', ''],
        ],
      },
      {
        label: 'Phone numbers',
        columns: ['Name', 'City', '1st phone', '2nd phone', '3rd phone'],
        rows: [
          ['Alex Morgan', 'Fairview', '(555) 010-0111', '(555) 010-0112', ''],
          ['Dana Whitfield', 'Riverton', '(555) 010-0213', '', ''],
          ['Sam Okafor', 'Oakdale', '(555) 010-0314', '(555) 010-0315', '(555) 010-0316'],
        ],
      },
    ],
  },
  contact: {
    title: 'Get your free sample',
    intro: 'Tell us what data you need, or ask us a question. We will reply by email.',
    email: 'hello@example.com', // used when no endpoint is set (opens the visitor's email app)
    endpoint: '',               // optional: a form service URL (Formspree, Getform, your API...) that accepts JSON POST
    requestTypes: ['Free sample', 'I need data', 'I have a question'],
    submit: 'Send message',
  },
  footer: {
    groups: [
      { title: 'Explore', links: [{ label: 'What We Offer', href: '#collect' }, { label: 'Our Process', href: '#how' }, { label: 'Data Quality', href: '#accuracy' }, { label: 'Samples', href: '#samples' }, { label: 'Get in Touch', href: '#contact' }] },
      { title: 'Our links', links: [{ label: 'Your link one', href: '#' }, { label: 'Your link two', href: '#' }, { label: 'Your link three', href: '#' }] },
    ],
    socials: [{ name: 'Facebook', icon: 'facebook', href: '#' }, { name: 'X', icon: 'x', href: '#' }, { name: 'LinkedIn', icon: 'linkedin', href: '#' }],
    privacy: { label: 'Privacy', href: '#' },
  },
  orbit: [
    { type: 'avatar', ring: 4, angle: 12, size: 46, src: '' },
    { type: 'avatar', ring: 4, angle: 300, size: 46, src: '' },
    { type: 'tile', icon: 'cloud', ring: 2, angle: 325, size: 48, tilt: -15, glow: '60,130,255' },
    { type: 'avatar', ring: 2, angle: 46, size: 62, src: '', big: true },
    { type: 'tile', icon: 'wave', ring: 4, angle: 86, size: 66, tilt: 15, glow: '255,80,130' },
    { type: 'tile', icon: 'chat', ring: 1, angle: 131, size: 50, tilt: -10, glow: '150,130,255' },
    { type: 'avatar', ring: 3, angle: 171, size: 62, src: '', big: true },
    { type: 'avatar', ring: 2, angle: 231, size: 46, src: '' },
    { type: 'tile', icon: 'people', ring: 4, angle: 253, size: 66, tilt: -20, glow: '255,150,70' },
  ],
}
