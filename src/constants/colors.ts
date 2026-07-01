/** Coastal Island — ocean teal, warm sand neutrals, coral sunset accents (travel / nature UX) */
export const COLORS = {
  brand: {
    DEFAULT: '#1A3C40',
    dark: '#0F2829',
    light: '#2D6A6F',
    ocean: '#3D7A8C',
  },
  accent: {
    DEFAULT: '#E07A5F',
    bright: '#F4A261',
    teal: '#3D9DA6',
    sage: '#5BAF9A',
  },
  surface: {
    DEFAULT: '#ffffff',
    muted: '#F7F4EF',
    sky: '#E8F4F8',
    sand: '#F0E8DC',
  },
  ink: {
    DEFAULT: '#1A2B32',
    muted: '#5C6B73',
    subtle: '#8A9BA8',
  },
  status: {
    success: '#3D9DA6',
    warning: '#F4A261',
    error: '#E07A5F',
    info: '#3D7A8C',
  },
  social: {
    whatsapp: '#25D366',
  },
} as const;

export const GRADIENTS = {
  hero: ['rgba(26,60,64,0.08)', 'rgba(26,60,64,0.52)', 'rgba(26,60,64,0.94)'] as const,
  card: ['transparent', 'rgba(26,60,64,0.78)'] as const,
  cardSoft: ['transparent', 'rgba(26,60,64,0.88)'] as const,
  cta: ['#1A3C40', '#2D6A6F', '#3D7A8C'] as const,
} as const;

export type ColorScheme = 'light' | 'dark' | 'system';
