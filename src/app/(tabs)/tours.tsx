import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TourCard } from '@/components/cards/TourCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getDayTours, getMultiDayTours, getAllTours } from '@/hooks/useWebsiteData';
import { ROUTES } from '@/navigation/routes';

export default function ToursTab() {
  const dayTours = getDayTours();
  const multiDayTours = getMultiDayTours();

  return (
    <SafeAreaView className="flex-1 bg-surface-muted" edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <View className="mb-2 rounded-[28px] border border-brand/5 bg-white p-6 shadow-card">
          <SectionHeader
            label="Bird tours"
            title="Plan your expedition"
            subtitle="Same tours as andamantour.xyz — contact us to book. No in-app checkout."
          />
          <View className="mt-2 flex-row gap-3">
            <View className="flex-1 rounded-2xl bg-surface-muted px-3 py-3">
              <Text className="font-display text-xl font-bold text-brand">{getAllTours().length}</Text>
              <Text className="text-[11px] font-medium uppercase text-ink-muted">Tours</Text>
            </View>
            <View className="flex-1 rounded-2xl bg-surface-muted px-3 py-3">
              <Text className="font-display text-xl font-bold text-brand">{dayTours.length}</Text>
              <Text className="text-[11px] font-medium uppercase text-ink-muted">Day trips</Text>
            </View>
            <View className="flex-1 rounded-2xl bg-surface-muted px-3 py-3">
              <Text className="font-display text-xl font-bold text-brand">{multiDayTours.length}</Text>
              <Text className="text-[11px] font-medium uppercase text-ink-muted">Multi-day</Text>
            </View>
          </View>
        </View>

        <View className="mt-6">
          <SectionHeader label="Half & full day" title="Day trips" />
          <View className="gap-4">
            {dayTours.map((tour) => (
              <TourCard
                key={tour.slug}
                title={tour.cardTitle ?? tour.title ?? tour.slug}
                subtitle={tour.subtitle}
                image={tour.image}
                location={tour.location}
                duration={`${tour.startTime} – ${tour.endTime}`}
                onPress={() => router.push(ROUTES.tourDetail(tour.slug))}
              />
            ))}
          </View>
        </View>

        <View className="mt-8">
          <SectionHeader label="Expeditions" title="Multi-day tours" />
          <View className="gap-4">
            {multiDayTours.map((tour) => (
              <TourCard
                key={tour.slug}
                title={tour.title ?? tour.slug}
                subtitle={tour.subtitle}
                image={tour.image}
                badge={tour.badge}
                duration={tour.duration}
                tags={tour.tags}
                onPress={() => router.push(ROUTES.tourDetail(tour.slug))}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
