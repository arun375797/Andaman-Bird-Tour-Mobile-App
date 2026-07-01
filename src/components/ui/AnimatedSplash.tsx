import { ActivityIndicator, Text, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { APP_CONFIG } from '@/constants/config';
import { COLORS } from '@/constants/colors';

interface AnimatedSplashProps {
  message?: string;
}

export function AnimatedSplash({ message = 'Loading your adventure...' }: AnimatedSplashProps) {
  return (
    <View className="flex-1 items-center justify-center bg-brand px-8">
      <Animated.View entering={FadeIn.duration(800)} className="items-center">
        <Animated.View entering={FadeInDown.delay(200).duration(700)}>
          <Image
            source={require('../../../assets/icon.png')}
            style={{ width: 120, height: 120, borderRadius: 28 }}
            contentFit="contain"
            accessibilityLabel={`${APP_CONFIG.name} logo`}
          />
        </Animated.View>

        <Animated.Text
          entering={FadeInDown.delay(400).duration(700)}
          className="mt-6 font-display text-3xl font-bold text-white"
        >
          {APP_CONFIG.name}
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(550).duration(700)}
          className="mt-2 text-center text-base text-white/80"
        >
          {APP_CONFIG.tagline}
        </Animated.Text>
      </Animated.View>

      <Animated.View entering={FadeIn.delay(900).duration(600)} className="absolute bottom-16 items-center">
        <ActivityIndicator size="large" color={COLORS.accent.DEFAULT} />
        <Text className="mt-4 text-sm text-white/70">{message}</Text>
      </Animated.View>
    </View>
  );
}
