// Everything editable lives here: copy, links, sample tables, FAQ, form fields, footer.
// Options for the "Industry" field of the contact form.
const industryList = [
  'Home Improvement', 'Roofing', 'Solar', 'Real Estate', 'Real Estate Wholesaling', 'Insurance Agencies',
  'BPO Companies', 'Outbound Call Centers', 'Legal Services', 'Financial Services', 'Nonprofit Organizations', 'SMS Outreach Providers',
]

export const site = {
  brand: { name: 'OSO', sub: 'Outbound Sourcing Operations', logoSrc: '/logo.png', tagline: 'Your Data Needs. Our Dedicated Team.' },
  nav: [
    { label: 'What We Offer', href: '#offer' },
    { label: 'Our Process', href: '#how' },
    { label: 'Data Quality', href: '#quality' },
    { label: 'Samples', href: '#samples' },
  ],
  auth: { join: { label: 'Contact us', href: '#contact' } },
  hero: {
    eyebrow: 'OSO DataWorks',
    title: 'Consumer Data. Built Around Your Business.',
    lead: 'Custom-sourced, geo-targeted B2C contact data prepared around your exact requirements, by a dedicated research team.',
    primary: { label: 'Request a Custom Sample', href: '#contact' },
  },
  heroCenter: { title: ['Not a List.', 'A Sourcing Partner.'], text: 'Your Data Needs. Our Dedicated Team.' },
  facts: [ // three highlights at the bottom of the hero card
    { title: 'Custom Targeting', text: 'By state, ZIP code, age range, and housing type' },
    { title: 'Up to 3 Phone Numbers', text: 'Per record, subject to availability' },
    { title: 'Reviewed & Cleaned', text: 'Organized to reduce errors and duplicates. 70%+ reported accuracy, based on client experience' },
  ],
  // r = distance from center, size = diameter, both in px on a 456px-wide orbit. type: dot | tile (color = inner square)
  orbit: [
    { type: 'dot', angle: 0, r: 226, size: 34 },
    { type: 'tile', angle: 329, r: 188, size: 42, color: '#8b6cf0' },
    { type: 'dot', angle: 305, r: 201, size: 30 },
    { type: 'tile', angle: 57, r: 295, size: 42, color: '#ff6b8f' },
    { type: 'dot', angle: 68, r: 228, size: 48 },
    { type: 'tile', angle: 121, r: 183, size: 42, color: '#9b7bff' },
    { type: 'dot', angle: 151, r: 251, size: 44 },
    { type: 'dot', angle: 202, r: 206, size: 32 },
    { type: 'tile', angle: 234, r: 270, size: 42, color: '#ffb340' },
  ],
  why: {
    cols: 4,
    title: 'Why OSO',
    intro: 'Not a catalog of ready-made lists. A team that works on your request.',
    items: [
      { icon: 'ring', title: 'Precision Targeting', text: 'Data sourced and filtered to the geographic and demographic criteria you define.' },
      { icon: 'ring', title: 'Dedicated Research Team', text: 'A trained team with about five years of industry experience works on every request.' },
      { icon: 'ring', title: 'Request-Specific Sourcing', text: 'Each order is built individually around your audience and campaign.' },
      { icon: 'ring', title: 'Long-Term Partnership', text: 'We aim to be your ongoing data sourcing partner, not a one-time vendor.' },
    ],
  },
  collect: {
    title: 'The Data We Provide',
    intro: 'We organize essential contact details into structured records, making information easier to review, access and manage.',
    cards: [
      { icon: 'user', title: 'Names and age', text: 'We compile individual identification details, including available first names, last names, and age information.', tags: ['First name', 'Last name', 'Age'] },
      { icon: 'pin', title: 'Addresses', text: 'Access organized address details, including street address, city names, state, and ZIP codes.', tags: ['Street address', 'City', 'State', 'ZIP code'] },
      { icon: 'phone', title: 'Phone numbers', text: 'Each record can include up to three associated phone numbers, subject to availability.', tags: ['Phone 1', 'Phone 2', 'Phone 3'] },
    ],
    flexible: { title: 'Flexible requirements', tags: ['Apartment records', 'Non-apartment records', 'Both', 'Specific age groups', 'Specific ZIP codes', 'Specific geographic areas', 'Custom record structures'] },
  },
  how: {
    cols: 5,
    title: 'How it works',
    intro: 'From your request to a ready-to-use file.',
    steps: [
      { title: 'Share your requirements', text: 'Tell us the state, ZIP codes, age range, and housing type you need.' },
      { title: 'Team review meeting', text: 'Our research team reviews your request and plans the sourcing.' },
      { title: 'Sourcing and filtering', text: 'The team prepares your sample and filters it to your criteria.' },
      { title: 'Cleaning and review', text: 'Records are cleaned, checked, and de-duplicated.' },
      { title: 'Delivery', text: 'The file is sent to you by email, ready to open and search.' },
    ],
  },
  quality: {
    cols: 3,
    title: 'Our Data Quality Process',
    intro: 'We follow a structured review process to keep records consistent and organized. The 70%+ accuracy we report is based on client experience and is not a guarantee.',
    steps: [
      { title: 'Initial Data Review', text: 'Every record goes through an initial review to identify missing details and consistency.' },
      { title: 'Information Cross-Check', text: 'We examine available details and compare related information to identify potential inconsistencies.' },
      { title: 'Final Quality Assessment', text: 'A final review helps ensure records follow our formatting and quality standards before delivery.' },
    ],
  },
  // Add, remove or edit tables freely. Empty strings show as "–". The first column is bold.
  samples: {
    title: 'Explore Data Samples',
    intro: 'Take a look at sample records to understand how our information is structured and presented. The examples below are fictional and for illustration only.',
    note: 'Phone numbers are provided up to three per record, subject to availability.',
    tables: [
      {
        label: 'Full records',
        columns: ['First name', 'Last name', 'Age', 'Street', 'City', 'State', 'Zip', '1st phone', '2nd phone', '3rd phone'],
        rows: [
          ['Alex', 'Morgan', '44', '12 Cedar Ave', 'Fairview', 'TX', '10001', '(555) 010-0111', '(555) 010-0112', ''],
          ['Dana', 'Whitfield', '37', '830 Lake St', 'Riverton', 'FL', '20002', '(555) 010-0213', '', ''],
          ['Sam', 'Okafor', '52', '9 Hill Rd', 'Oakdale', 'OH', '30003', '(555) 010-0314', '(555) 010-0315', '(555) 010-0316'],
          ['Lena', 'Brandt', '29', '401 Pine Ct', 'Greenville', 'NC', '40004', '(555) 010-0417', '(555) 010-0418', ''],
          ['Omar', 'Haddad', '61', '77 Elm Blvd', 'Lakeside', 'AZ', '50005', '(555) 010-0519', '', ''],
        ],
      },
      {
        label: 'Phone numbers',
        columns: ['Name', 'City', 'State', '1st phone', '2nd phone', '3rd phone'],
        rows: [
          ['Alex Morgan', 'Fairview', 'TX', '(555) 010-0111', '(555) 010-0112', ''],
          ['Dana Whitfield', 'Riverton', 'FL', '(555) 010-0213', '', ''],
          ['Sam Okafor', 'Oakdale', 'OH', '(555) 010-0314', '(555) 010-0315', '(555) 010-0316'],
        ],
      },
    ],
  },
  promise: {
    title: 'Your request stays yours',
    text: 'We do not resell your customized order or prepared data to another company operating in your business niche. Your audience, your criteria, your file.',
    points: ['Built around your request, not a prepackaged list', 'Never resold within your niche', 'Dedicated attention from a team that knows your requirements'],
  },
  audience: {
    title: 'Looking for a Different Audience?',
    text: 'Tell us what your business needs. Our team will review your requirements and explore a custom sourcing solution based on your request.',
    tags: ['Home Services', 'Education', 'Healthcare Outreach', 'Automotive', 'Travel', 'Retail', 'Political and Advocacy', 'Community Organizations'],
    cta: { label: 'Describe your audience', href: '#contact' },
  },
  faq: {
    title: 'Frequently asked questions',
    intro: 'Quick answers before you send a request.',
    items: [
      { q: 'What kind of data do you provide?', a: 'Structured consumer contact records: first and last names, age where available, street address, city, state and ZIP code, and up to three phone numbers per record.' },
      { q: 'How do I request a sample?', a: 'Use the form below and choose Free sample. Tell us your industry, target area and housing type, and we will reply by email.' },
      { q: 'Is my customized data resold to others in my niche?', a: 'No. We do not resell your customized order or prepared data to another company operating in your business niche.' },
      { q: 'What does "up to three phone numbers" mean?', a: 'Each record can include up to three associated phone numbers, subject to availability.' },
      { q: "What if some records don't match my request?", a: 'Replace this answer with your own policy for records that do not match a request.' },
    ],
  },
  contact: {
    title: 'Get your free sample',
    intro: 'Tell us what data you need, or ask a question. We will reply by email.',
    email: 'team.osodataworks@gmail.com', // used when no endpoint is set (opens the visitor's email app)
   captcha: {
  provider: 'turnstile',
  siteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || ''
}, // provider: 'hcaptcha' | 'turnstile'. Needs the endpoint below to be useful.
   endpoint: 'https://formspree.io/f/myejnadd',                         // optional: a form service URL (Formspree, Getform, your API...) accepting JSON POST
    submit: 'Send message',
    // type: text (default) | email | select | textarea. full: true spans both columns.
    
fields: [
  { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Your email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'industry', label: 'Industry', type: 'select', placeholder: 'Select your industry', options: [...industryList, 'Other'] },
  { name: 'type', label: 'Request type', type: 'select', options: ['Free sample', 'Custom sample', 'I have a question'] },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', placeholder: 'Enter your phone number' },
  { name: 'message', label: 'Your message', type: 'textarea', full: true, required: false, placeholder: 'Tell us what you need, or the details of your request.' },
],

  },
  footer: {
    brandName: 'OSO DataWorks',
    socials: [
      { name: 'Facebook', label: 'OSO DataWorks on Facebook (opens in a new tab)', icon: 'facebook', href: 'https://www.facebook.com/profile.php?id=61597341556887' },
      { name: 'LinkedIn', label: 'OSO DataWorks on LinkedIn (opens in a new tab)', icon: 'linkedin', href: 'https://www.linkedin.com/in/oso-dataworks-39b647456' },
    ],
    groups: [
      { title: 'Explore', links: [
        { label: 'What We Offer', href: '#offer' }, { label: 'How It Works', href: '#how' },
        { label: 'Data Quality', href: '#quality' }, { label: 'Samples', href: '#samples' }, { label: 'FAQ', href: '#faq' }, { label: 'Get in Touch', href: '#contact' },
      ] },
      { title: 'Contact', links: [
        { label: 'team.osodataworks@gmail.com', href: 'mailto:team.osodataworks@gmail.com' },
        { label: '+20 101 028 7651', href: 'tel:+201010287651', badge: 'WhatsApp' },
        { label: '+20 101 401 3859', href: 'tel:+201014013859', badge: 'WhatsApp' },
      ] },
      { title: 'Legal', links: [
        { label: 'Terms and Conditions', href: '/terms' }, { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Cookie Policy', href: '/cookies' }, { label: 'Disclaimer', href: '/disclaimer' },
      ] },
    ],
  },
  // Legal pages: fill these to replace the [Insert ...] tokens in the supplied texts (empty = shown as supplied).
  legal: { placeholders: { '[Insert Official Business Email]': '', '[Insert Website URL]': '' } },
}
