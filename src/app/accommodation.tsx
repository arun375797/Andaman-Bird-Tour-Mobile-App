import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

import { Button } from '@/components/buttons/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { COLORS } from '@/constants/colors';
import { ACCOMMODATION, ACCOMMODATION_PAGE } from '@/data';
import { ROUTES } from '@/navigation/routes';
import { imageUrl } from '@/utils/images';

function HotelCard({
  hotel,
}: {
  hotel: (typeof ACCOMMODATION)[number];
}) {
  const [photoIndex, setPhotoIndex] = useState(0);

  return (
    <View className="overflow-hidden rounded-2xl bg-white shadow-card">
      <Image
        source={{ uri: imageUrl(hotel.images[photoIndex] ?? hotel.images[0], 800) }}
        style={{ width: '100%', height: 220 }}
        contentFit="cover"
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 py-3">
        {hotel.images.map((image, index) => (
          <Pressable key={image} onPress={() => setPhotoIndex(index)}>
            <Image
              source={{ uri: imageUrl(image, 200) }}
              style={{
                width: 72,
                height: 54,
                marginRight: 8,
                borderRadius: 8,
                borderWidth: photoIndex === index ? 2 : 0,
                borderColor: COLORS.brand.DEFAULT,
              }}
              contentFit="cover"
            />
          </Pressable>
        ))}
      </ScrollView>
      <View className="p-5">
        <Text className="text-xs font-semibold uppercase tracking-wider text-accent">{hotel.location}</Text>
        <Text className="mt-1 font-display text-2xl font-bold text-brand">{hotel.name}</Text>
        <Text className="mt-1 text-sm font-medium text-accent">{hotel.tagline}</Text>
        <Text className="mt-1 text-sm text-ink-muted">{hotel.roomType}</Text>
        <Text className="mt-4 text-sm leading-6 text-ink-muted">{hotel.description}</Text>
        <Text className="mt-3 text-sm leading-6 text-ink-muted">{hotel.extendedDescription}</Text>
        <Text className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand">Amenities</Text>
        <View className="mt-2 gap-1">
          {hotel.amenities.map((item) => (
            <Text key={item} className="text-sm text-ink-muted">
              • {item}
            </Text>
          ))}
        </View>
        <Text className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand">Ideal for</Text>
        <View className="mt-2 flex-row flex-wrap gap-2">
          {hotel.idealFor.map((item) => (
            <View key={item} className="rounded-full bg-surface-muted px-3 py-1">
              <Text className="text-xs text-ink-muted">{item}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

export default function AccommodationScreen() {
  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader title={ACCOMMODATION_PAGE.title} subtitle={ACCOMMODATION_PAGE.subtitle} />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40, gap: 20 }}>
        <Image
          source={{ uri: imageUrl(ACCOMMODATION_PAGE.heroImage, 1000) }}
          style={{ width: '100%', height: 200, borderRadius: 16 }}
          contentFit="cover"
        />
        <View className="gap-4 rounded-2xl bg-white p-5">
          {ACCOMMODATION_PAGE.intro.map((paragraph) => (
            <Text key={paragraph.slice(0, 40)} className="text-base leading-7 text-ink-muted">
              {paragraph}
            </Text>
          ))}
        </View>

        {ACCOMMODATION.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}

        <View className="rounded-2xl bg-brand/5 p-5">
          <Text className="font-display text-lg font-bold text-brand">Included on Multi-Day Tours</Text>
          <Text className="mt-2 text-sm leading-6 text-ink-muted">{ACCOMMODATION_PAGE.includedNote}</Text>
          <Button
            label="Contact Us"
            className="mt-4"
            onPress={() => router.push(ROUTES.contactPage)}
          />
        </View>
      </ScrollView>
    </View>
  );
}
