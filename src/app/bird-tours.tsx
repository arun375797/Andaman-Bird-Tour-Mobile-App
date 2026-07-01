import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { TourCard } from '@/components/cards/TourCard';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ROUTES } from '@/navigation/routes';
import { getDayTours, getMultiDayTours } from '@/hooks/useWebsiteData';

export default function BirdToursScreen() {
  const dayTours = getDayTours();
  const multiDayTours = getMultiDayTours();

  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader
        title="Bird Tours"
        subtitle="Choose your Andaman birding expedition — day trips and multi-day journeys."
      />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40 }}>
        <Text className="mb-4 font-display text-xl font-bold text-brand">Day Trips</Text>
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

        <Text className="mt-8 mb-4 font-display text-xl font-bold text-brand">Multi-Day Expeditions</Text>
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
      </ScrollView>
    </View>
  );
}
