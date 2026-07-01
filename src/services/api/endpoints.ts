import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra as { websiteUrl?: string } | undefined;

export const WEBSITE_URL =
  process.env.EXPO_PUBLIC_WEBSITE_URL ?? extra?.websiteUrl ?? 'https://www.andamantour.xyz';

export const IMAGE_BASE_URL = WEBSITE_URL;

export const API_ENDPOINTS = {
  contact: {
    submit: '/contact',
  },
} as const;
