import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

import { CONTACT_PAGE } from '@/data';
import { imageUrl } from '@/utils/images';

export function ContactHero() {
  const slides = CONTACT_PAGE.heroImages;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <View className="relative h-[320px] overflow-hidden">
      <Image
        source={{ uri: imageUrl(slides[index] ?? slides[0], 1200) }}
        style={{ width: '100%', height: '100%' }}
        contentFit="cover"
        transition={500}
      />
      <LinearGradient
        colors={['rgba(15,46,31,0.15)', 'rgba(15,46,31,0.65)', 'rgba(15,46,31,0.95)']}
        locations={[0, 0.5, 1]}
        style={{ position: 'absolute', inset: 0 }}
      />
      <View className="absolute inset-x-0 bottom-0 px-5 pb-8 pt-16">
        <Text className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-200">
          Get in touch
        </Text>
        <Text className="mt-2 font-display text-[28px] font-bold leading-tight text-white">
          {CONTACT_PAGE.heroTitle}
        </Text>
        <Text className="mt-3 text-[15px] leading-6 text-white/85">{CONTACT_PAGE.heroSubtitle}</Text>
      </View>
      {slides.length > 1 ? (
        <View className="absolute bottom-4 right-5 flex-row gap-1.5">
          {slides.map((slide, dotIndex) => (
            <View
              key={slide}
              className={`h-1.5 rounded-full ${dotIndex === index ? 'w-5 bg-accent' : 'w-1.5 bg-white/40'}`}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
