export const APP_CONFIG = {
  name: 'Andaman Bird Tour',
  tagline: "India's Last Birding Frontier",
  description:
    'Professional bird watching and wildlife tours in the Andaman Islands. Explore endemic birds with expert guides.',
  scheme: 'andamantour',
  version: '1.0.0',
} as const;

export const STORAGE_KEYS = {
  THEME_MODE: '@andaman/theme_mode',
  OFFLINE_CACHE: '@andaman/offline_cache',
} as const;

export const QUERY_KEYS = {
  tours: 'tours',
  tour: 'tour',
  birds: 'birds',
  bird: 'bird',
  reviews: 'reviews',
  gallery: 'gallery',
  home: 'home',
  tripReports: 'tripReports',
} as const;

export const PAGINATION = {
  defaultLimit: 12,
  maxLimit: 50,
} as const;
