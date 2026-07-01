import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useResolvedColorScheme } from '@/hooks/useColorScheme';

export function RootNavigator() {
  const colorScheme = useResolvedColorScheme();

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="about-us" />
        <Stack.Screen name="bird-tours" />
        <Stack.Screen name="day-trips" />
        <Stack.Screen name="birds-of-andaman" />
        <Stack.Screen name="birds/[slug]" />
        <Stack.Screen name="tours/[slug]" />
        <Stack.Screen name="trip-report" />
        <Stack.Screen name="contact-us" />
        <Stack.Screen name="accommodation" />
        <Stack.Screen name="ferry-booking" />
        <Stack.Screen name="reviews" />
        <Stack.Screen name="gallery" />
        <Stack.Screen name="company-terms" />
        <Stack.Screen name="payment-methods" />
        <Stack.Screen name="disclaimer" />
      </Stack>
    </>
  );
}
