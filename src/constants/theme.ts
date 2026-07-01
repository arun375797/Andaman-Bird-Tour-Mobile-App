import { COLORS } from './colors';

export const THEME = {
  light: {
    background: COLORS.surface.DEFAULT,
    foreground: COLORS.ink.DEFAULT,
    card: COLORS.surface.DEFAULT,
    cardForeground: COLORS.ink.DEFAULT,
    primary: COLORS.brand.DEFAULT,
    primaryForeground: COLORS.surface.DEFAULT,
    secondary: COLORS.surface.muted,
    secondaryForeground: COLORS.brand.DEFAULT,
    accent: COLORS.accent.DEFAULT,
    accentForeground: COLORS.surface.DEFAULT,
    muted: COLORS.surface.sky,
    mutedForeground: COLORS.ink.muted,
    border: 'rgba(15, 46, 31, 0.12)',
    ring: COLORS.accent.DEFAULT,
    destructive: COLORS.status.error,
  },
  dark: {
    background: COLORS.brand.dark,
    foreground: COLORS.surface.DEFAULT,
    card: COLORS.brand.DEFAULT,
    cardForeground: COLORS.surface.DEFAULT,
    primary: COLORS.accent.DEFAULT,
    primaryForeground: COLORS.brand.dark,
    secondary: COLORS.brand.light,
    secondaryForeground: COLORS.surface.DEFAULT,
    accent: COLORS.accent.teal,
    accentForeground: COLORS.brand.dark,
    muted: COLORS.brand.forest,
    mutedForeground: COLORS.ink.subtle,
    border: 'rgba(255, 255, 255, 0.12)',
    ring: COLORS.accent.bright,
    destructive: COLORS.status.error,
  },
} as const;

export const TYPOGRAPHY = {
  fontFamily: {
    sans: 'Inter',
    display: 'Poppins',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;
