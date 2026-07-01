export const SITE = {
  name: 'Andaman Bird Tour',
  tagline: "India's Last Birding Frontier",
  taglineSuffix: ', based in the Andaman & Nicobar Islands',
  description:
    'Professional bird watching and wildlife tours in the Andaman Islands. Explore endemic birds with expert guides.',
  websiteUrl: 'https://www.andamantour.xyz',
} as const;

export const MAIN_NAV = [
  { label: 'Home', path: '/' },
  { label: 'About us', path: '/about-us' },
  {
    label: 'Bird Tours',
    path: '/bird-tours',
    children: [
      { label: 'Day Trips', path: '/day-trips' },
      { label: 'Half-Day Morning Tour', path: '/half-day-morning-tour' },
      { label: 'Half-Day Afternoon Tour', path: '/half-day-afternoon-tour' },
      { label: 'Full-Day Tour', path: '/full-day-tour' },
      { label: '05 Nights & 06 Days', path: '/05-nights-south-andaman-bird-tour' },
      { label: '07 Nights & 08 Days', path: '/07-nights-little-and-south-andaman-bird-tour' },
      { label: '12 Nights & 13 Days', path: '/great-nicobar-bird-tour' },
    ],
  },
  { label: 'Target Birds', path: '/birds-of-andaman' },
  { label: 'Trip Report', path: '/trip-report' },
  { label: 'Contact Us', path: '/contact-us' },
] as const;

export const BOOK_NAV = [
  {
    label: 'Accommodation',
    path: '/accommodation',
    description: 'Tour base camps in Port Blair & Little Andaman',
  },
  {
    label: 'Ferry Booking',
    path: '/ferry-booking',
    description: 'Island ferry routes, timings & operators',
  },
] as const;

export const FOOTER_LINKS = [
  { label: 'Homepage', path: '/' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Target Birds', path: '/birds-of-andaman' },
  { label: 'Bird Tours', path: '/bird-tours' },
  { label: 'Trip Report', path: '/trip-report' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Accommodation', path: '/accommodation' },
  { label: 'Contact Us', path: '/contact-us' },
] as const;

export const LEGAL_LINKS = [
  { label: 'Company Terms', path: '/company-terms' },
  { label: 'Payment Methods', path: '/payment-methods' },
  { label: 'Disclaimer', path: '/disclaimer' },
] as const;

export const TOUR_SLUGS = [
  'half-day-morning-tour',
  'half-day-afternoon-tour',
  'full-day-tour',
  '05-nights-south-andaman-bird-tour',
  '07-nights-little-and-south-andaman-bird-tour',
  'great-nicobar-bird-tour',
] as const;

export type TourSlug = (typeof TOUR_SLUGS)[number];

export const BIRD_CATEGORIES = [
  { id: 'endemic', label: 'Endemic Birds' },
  { id: 'special', label: 'Non-Endemic Special Birds' },
  { id: 'migratory', label: 'Migratory Birds' },
] as const;
