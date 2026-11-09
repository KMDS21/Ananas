/* Site copy for the home page, structured the way the reference organization
   lays it out (limoplusinfinity.com): hero → counters → logo strip →
   services grid → percent band → video CTA → partner grid → testimonials →
   contact. All text is plain — no emoji glyphs anywhere in this build.   */

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Our Services' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
]

/* Placeholder figures — confirm with Globura before launch (logged). */
export const STATS = [
  { value: 50, suffix: '+', label: 'Hectares farmed' },
  { value: 3, suffix: '', label: 'Pineapple varieties' },
  { value: 10, suffix: '+', label: 'Markets served' },
  { value: 100, suffix: '%', label: 'Naturally grown' },
]

export const PARTNER_NAMES = [
  'Reta Lanka', 'Sunmart', 'Ceylon Grocers', 'FreshHub',
  'Kotuwa Foods', 'Island Hotels', 'AgroDirect', 'Colo Trade',
]

export const SERVICES = [
  {
    idx: '01',
    title: 'Fresh pineapples',
    copy: 'Field-picked MD2, Mauritius and Kew, graded and ready for the shelf.',
    tint: 'tile-tint-1',
  },
  {
    idx: '02',
    title: 'Bulk supply',
    copy: 'Standing orders for markets, hotels and kitchens — cooled and routed direct.',
    tint: 'tile-tint-2',
  },
  {
    idx: '03',
    title: 'Export packing',
    copy: 'Export-grade fruit packed, labelled and documented for overseas buyers.',
    tint: 'tile-tint-3',
  },
  {
    idx: '04',
    title: 'Processing fruit',
    copy: 'Juice and processing grades for industrial buyers, by the pallet.',
    tint: 'tile-tint-4',
  },
]

export const PERCENTS = [
  { value: 100, label: 'Farm-grown', desc: 'Every fruit from our own plantation.' },
  { value: 85, label: 'Water recycled', desc: 'Irrigation drawn back through the fields.' },
  { value: 60, label: 'Picked by hand', desc: 'Harvested ripe, never artificially ripened.' },
]

export const TESTIMONIALS = [
  {
    quote: 'Consistent grade, honest ripeness, and deliveries that arrive when they say they will.',
    cite: 'Produce buyer, Colombo retailer — placeholder',
  },
  {
    quote: 'The MD2 runs sweet all year. Our hotel kitchens stopped shopping around.',
    cite: 'Executive chef, island resort — placeholder',
  },
  {
    quote: 'Clean documentation and proper cooling — exactly what an importer needs.',
    cite: 'Import partner, Middle East — placeholder',
  },
]

export const FOOTER_LINKS = [
  ['/', 'Home'],
  ['/services', 'Our Services'],
  ['/about', 'About Us'],
  ['/contact', 'Contact Us'],
]
