export const COLORS = {
  brand: {
    DEFAULT: '#0f2e1f',
    dark: '#0a1f14',
    light: '#2d6a4f',
    forest: '#004e3b',
  },
  accent: {
    DEFAULT: '#00bb7f',
    bright: '#00d294',
    teal: '#00d3bd',
    mint: '#00baa7',
  },
  surface: {
    DEFAULT: '#ffffff',
    muted: '#f0faf3',
    sky: '#dff4f8',
    mint: '#d8f3dc',
  },
  ink: {
    DEFAULT: '#0f172b',
    muted: '#64748b',
    subtle: '#94a3b8',
  },
  status: {
    success: '#00bb7f',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#0ea5e9',
  },
} as const;

export type ColorScheme = 'light' | 'dark' | 'system';
