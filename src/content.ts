/**
 * All text on the site lives here.
 *
 * - `site` holds facts that are the same in every language (address, phone, email, URLs).
 * - `dictionaries` holds the copy per language. To add Armenian or Russian, copy the
 *   `en` object to `hy` / `ru`, translate the strings and add it to `dictionaries`.
 *   `satisfies Dictionary` makes TypeScript flag any missing key.
 */

export const site = {
  /** Public URL of the deployed site, e.g. "https://medport.am". Used for absolute Open Graph links. Leave empty to use relative links. */
  url: '',
  company: 'Esteline LLC',
  address: ['25, 11A building, Kievyan street', 'Arabkir 0028, Yerevan, Armenia'],
  phone: { display: '+374 93 899524', href: 'tel:+37493899524' },
  // [EMAIL] placeholder: replace with the real address, e.g. "info@esteline.am".
  email: '[EMAIL]',
  year: 2026,
} as const

const en = {
  meta: {
    title: 'Medport® botulinum toxin type A | Esteline',
    description:
      'Medport® is a freeze-dried botulinum toxin type A in 150, 300 and 500 unit vials from Esteline LLC, Yerevan, Armenia. Information for healthcare professionals.',
    ogImageAlt: 'The Medport® 500 box',
  },
  nav: {
    home: 'Esteline home',
    main: 'Main',
    links: [
      { href: '#inside', label: 'Product' },
      { href: '#products', label: 'Products' },
      { href: '#handling', label: 'Handling' },
      { href: '#company', label: 'Company' },
    ],
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    wordmark: 'Medport',
    pill: 'Clostridium botulinum toxin type A',
    lede: 'Freeze-dried botulinum toxin type A in 150, 300 and 500 unit vials, from Esteline in Yerevan.',
    primary: { href: '#products', label: 'See the products' },
    secondary: { href: '#contact', label: 'Contact Esteline' },
    note: 'Prescription-only medicine. The information on this site is for healthcare professionals.',
    cue: 'Scroll to open the box',
  },
  inside: {
    title: 'Inside every box',
    body: 'One vial of Medport as a sterile freeze-dried powder, and one vial of sodium chloride 0.9% to reconstitute it.',
    specs: [
      ['Form', 'Lyophilized powder for solution for injection'],
      ['Solvent', 'Sodium chloride 0.9%, one vial'],
      ['Route', 'Intramuscular injection'],
    ],
  },
  vial: {
    title: 'The vial',
    body: 'Every vial carries its strength, storage temperature and reconstitution solvent on the label.',
    specs: [
      ['Active ingredient', 'Clostridium botulinum toxin type A'],
      ['Excipients', 'Human albumin, lactose monohydrate'],
      ['Strengths', '150, 300 or 500 units per vial'],
    ],
  },
  products: {
    title: 'Our products',
    body: 'Medport comes in three strengths, each with its own color. Pick one and open the box.',
    listLabel: 'Choose a product',
    items: [
      { name: 'Medport®', units: '150 units per vial' },
      { name: 'Medport®', units: '300 units per vial' },
      { name: 'Medport®', units: '500 units per vial' },
    ],
    selected: 'Selected',
    view: 'View',
    open: 'Open the box',
    close: 'Close the box',
    turnLeft: 'Turn box left',
    turnRight: 'Turn box right',
    prev: 'Previous product',
    next: 'Next product',
    hintDrag: 'You can also drag the box to turn it.',
    hintSwipe: 'Swipe the box to switch product.',
    hintNo3d: '3D view is not available in this browser.',
    status: (strength: string, open: boolean) => `Medport® ${strength} selected. Box ${open ? 'open' : 'closed'}.`,
  },
  handling: {
    title: 'Storage and handling',
    items: [
      { icon: 'thermo', title: 'Store at 2–8 °C', text: 'Keep in a refrigerator before and after opening.' },
      { icon: 'drop', title: 'Reconstitute with sodium chloride 0.9%', text: 'The solvent vial is supplied in the box.' },
      { icon: 'clock', title: 'Use within 8 hours', text: 'After reconstitution.' },
      { icon: 'shield', title: 'Prescription only', text: 'Keep out of the reach of children.' },
    ],
    note: 'Always follow the package leaflet.',
  },
  company: {
    title: 'Esteline',
    body: 'Esteline has produced biotechnology medicines and vaccines since 2007. Medport is made in facilities built to GMP and GLP standards, and Esteline LLC in Yerevan holds its marketing authorization.',
    specs: [
      ['Since', '2007'],
      ['Standards', 'GMP, GLP and biosafety'],
      ['Office', 'Yerevan, Armenia'],
    ],
  },
  contact: {
    title: 'Contact',
    body: 'For orders, distribution and product questions, get in touch with our team.',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    email: 'Email Esteline',
  },
  footer: {
    rx: 'Medport® is a prescription-only medicine. Information on this site is intended for healthcare professionals.',
    copyright: (year: number, company: string) => `© ${year} ${company}`,
  },
  fallbackAlt: 'The Medport® 500 box',
}

export type Dictionary = typeof en
export type Locale = 'en'

export const dictionaries: Record<Locale, Dictionary> = { en }
export const DEFAULT_LOCALE: Locale = 'en'

/** Copy for the active language. */
export const t: Dictionary = dictionaries[DEFAULT_LOCALE]
