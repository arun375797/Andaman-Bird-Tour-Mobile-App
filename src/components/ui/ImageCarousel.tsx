import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';

import { imageUrl } from '@/utils/images';

interface ImageCarouselSlide {
  src: string;
  alt?: string;
}

interface ImageCarouselProps {
  slides: readonly ImageCarouselSlide[];
  height?: number;
  intervalMs?: number;
  showCaption?: boolean;
}

export function ImageCarousel({
  slides,
  height = 300,
  intervalMs = 4500,
  showCaption = true,
}: ImageCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [slides.length, intervalMs]);

  if (slides.length === 0) return null;

  const active = slides[index] ?? slides[0];

  return (
    <View className="overflow-hidden rounded-[28px] border border-brand/5 bg-white shadow-card">
      <View style={{ height }}>
        <Image
          source={{ uri: imageUrl(active.src, 1200) }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={450}
          accessibilityLabel={active.alt}
        />
      </View>

      {showCaption && active.alt ? (
        <View className="border-t border-brand/5 bg-white px-4 py-3">
          <Text className="text-center text-sm text-ink-muted">{active.alt}</Text>
        </View>
      ) : null}

      {slides.length > 1 ? (
        <View className="flex-row items-center justify-center gap-2 bg-white py-3">
          {slides.map((slide, slideIndex) => (
            <Pressable
              key={slide.src}
              accessibilityRole="button"
              accessibilityLabel={`Show photo ${slideIndex + 1}`}
              onPress={() => setIndex(slideIndex)}
              hitSlop={8}
            >
              <View
                className={`rounded-full ${
                  slideIndex === index ? 'h-2 w-6 bg-accent' : 'h-2 w-2 bg-brand/20'
                }`}
              />
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}
