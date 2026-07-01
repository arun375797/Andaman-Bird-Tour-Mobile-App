import type { ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext) => ({
  ...config,
  name: 'Andaman Bird Tour',
  slug: 'andaman-tour',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  scheme: 'andamantour',
  userInterfaceStyle: 'automatic',
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#0f2e1f',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.andamantour.app',
    infoPlist: {
      NSLocationWhenInUseUsageDescription:
        'Andaman Bird Tour uses your location to show directions to our Port Blair office.',
    },
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#0f2e1f',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    package: 'com.andamantour.app',
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
    bundler: 'metro',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#0f2e1f',
        image: './assets/splash-icon.png',
        imageWidth: 200,
      },
    ],
    'expo-font',
    'expo-image',
    'expo-video',
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    websiteUrl: process.env.EXPO_PUBLIC_WEBSITE_URL ?? 'https://www.andamantour.xyz',
    eas: {
      projectId: process.env.EXPO_PUBLIC_EAS_PROJECT_ID,
    },
  },
});
