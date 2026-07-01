import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';

import { ContactTourCta } from '@/components/buttons/ContactTourCta';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { getTourBySlug } from '@/hooks/useWebsiteData';
import { imageUrl } from '@/utils/images';

export default function TourDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const tour = slug ? getTourBySlug(slug) : undefined;

  if (!tour) {
    return (
      <View className="flex-1 bg-surface">
        <ScreenHeader title="Tour not found" />
      </View>
    );
  }

  const hero = tour.heroImage ?? tour.image;
  const title = tour.heading ?? tour.title ?? tour.cardTitle ?? tour.slug;

  return (
    <View className="flex-1 bg-surface">
      <ScreenHeader title={title} subtitle={tour.subtitle} />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Image
          source={{ uri: imageUrl(hero, 1200) }}
          style={{ width: '100%', height: 240 }}
          contentFit="cover"
        />

        <View className="px-6 py-5">
          {tour.intro || tour.description ? (
            <Text className="text-base leading-7 text-ink-muted">
              {tour.intro ?? tour.description}
            </Text>
          ) : null}

          {tour.stats && tour.stats.length > 0 ? (
            <View className="mt-6 flex-row flex-wrap gap-3">
              {tour.stats.map((stat) => (
                <View key={stat.label} className="min-w-[45%] flex-1 rounded-xl bg-surface-muted p-3">
                  <Text className="text-xs text-ink-subtle">{stat.label}</Text>
                  <Text className="mt-1 font-display text-sm font-semibold text-brand">{stat.value}</Text>
                </View>
              ))}
            </View>
          ) : null}

          <View className="mt-8">
            <ContactTourCta
              title="Book this tour"
              description="Share your dates, group size, and target birds. We confirm availability by phone, WhatsApp, or email."
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
