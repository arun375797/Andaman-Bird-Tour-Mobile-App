import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Button } from '@/components/buttons/Button';
import { COLORS, GRADIENTS } from '@/constants/colors';
import { HOME_CONTENT } from '@/data';
import { ROUTES } from '@/navigation/routes';
import { imageUrl } from '@/utils/images';

const STAT_ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'binoculars-outline',
  'leaf-outline',
  'camera-outline',
];

export function HomeHero() {
  const slides = HOME_CONTENT.heroSlides;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <View className="bg-brand pb-2">
      <View className="relative h-[400px]">
        <Image
          source={{ uri: imageUrl(slides[index]?.src ?? slides[0].src, 1200) }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={500}
        />
        <LinearGradient
          colors={[...GRADIENTS.hero]}
          locations={[0, 0.45, 1]}
          style={{ position: 'absolute', inset: 0 }}
        />

        <View className="absolute inset-x-0 top-12 px-5">
          <View className="flex-row items-center gap-2 self-start rounded-full border border-white/20 bg-black/25 px-3 py-1.5">
            <View className="h-2 w-2 rounded-full bg-accent" />
            <Text className="text-xs font-semibold text-white/95">
              Welcome · {HOME_CONTENT.brandName}
            </Text>
          </View>
        </View>

        <View className="absolute inset-x-0 bottom-3 flex-row justify-center gap-1.5">
          {slides.map((slide, slideIndex) => (
            <Pressable
              key={slide.src}
              accessibilityRole="button"
              accessibilityLabel={`Show slide ${slideIndex + 1}`}
              onPress={() => setIndex(slideIndex)}
              hitSlop={8}
            >
              <View
                className={`h-1.5 rounded-full ${
                  slideIndex === index ? 'w-7 bg-accent' : 'w-1.5 bg-white/35'
                }`}
              />
            </Pressable>
          ))}
        </View>
      </View>

      <View className="mx-5 -mt-14 rounded-[28px] border border-brand/5 bg-white px-6 py-6 shadow-elevated">
        <Text className="font-display text-[28px] font-bold leading-tight text-brand">
          {HOME_CONTENT.brandName}
        </Text>
        <Text className="mt-1 font-display text-base font-semibold text-accent">
          {HOME_CONTENT.tagline}
        </Text>
        <Text className="mt-3 text-[15px] leading-6 text-ink-muted" numberOfLines={3}>
          {HOME_CONTENT.heroDescription}
        </Text>

        <View className="mt-5 flex-row flex-wrap gap-3">
          <Button
            label="Plan Your Trip"
            size="md"
            className="flex-1 min-w-[140px]"
            onPress={() => router.push(ROUTES.contactPage)}
          />
          <Button
            label="Learn More"
            variant="outline"
            size="md"
            className="flex-1 min-w-[120px]"
            onPress={() => router.push(ROUTES.about)}
          />
        </View>
      </View>

      <View className="mx-5 mt-4 flex-row gap-3">
        {HOME_CONTENT.stats.map((stat, statIndex) => (
          <View
            key={stat.label}
            className="flex-1 rounded-2xl border border-white/15 bg-white/10 px-3 py-4"
          >
            <View className="mb-2 h-9 w-9 items-center justify-center rounded-xl bg-accent/25">
              <Ionicons
                name={STAT_ICONS[statIndex] ?? 'sparkles-outline'}
                size={18}
                color={COLORS.accent.bright}
              />
            </View>
            <Text className="font-display text-sm font-bold text-white">{stat.label}</Text>
            <Text className="mt-1 text-[11px] leading-4 text-sky-100/80">{stat.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
