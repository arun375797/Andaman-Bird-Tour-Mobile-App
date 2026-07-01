import { ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';

import { BirdCategoryCard } from '@/components/cards/BirdCategoryCard';
import { BirdChipList } from '@/components/sections/BirdChipList';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { BIRD_CATEGORY_CARDS, TARGET_BIRDS } from '@/data';
import { getAllBirds, getBirdsByCategoryKey } from '@/hooks/useWebsiteData';
import { imageUrl } from '@/utils/images';

export default function BirdsOfAndamanScreen() {
  const totalBirds = getAllBirds().length;

  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader title={TARGET_BIRDS.pageTitle} subtitle={TARGET_BIRDS.pageSubtitle} />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40 }}>
        <Text className="text-center text-base leading-7 text-ink-muted">{TARGET_BIRDS.pageIntro}</Text>

        <View className="mt-8">
          <Text className="text-xs font-semibold uppercase tracking-wider text-accent">Birds of Interest</Text>
          <Text className="mt-1 font-display text-2xl font-bold text-brand">{TARGET_BIRDS.featuredTitle}</Text>
          <Text className="mt-2 text-sm leading-6 text-ink-muted">{TARGET_BIRDS.featuredDescription}</Text>
          <View className="mt-4 gap-4">
            {BIRD_CATEGORY_CARDS.map((category) => (
              <BirdCategoryCard
                key={category.id}
                id={category.id}
                title={category.title}
                description={category.description}
                image={category.image}
              />
            ))}
          </View>
        </View>

        {TARGET_BIRDS.sections.map((section) => {
          const birds = getBirdsByCategoryKey(section.id);

          return (
            <View key={section.id} className="mt-10 overflow-hidden rounded-2xl bg-white shadow-card">
              <Image
                source={{ uri: imageUrl(section.image, 800) }}
                style={{ width: '100%', height: 200 }}
                contentFit="cover"
              />
              <View className="p-5">
                <Text className="text-xs font-semibold uppercase tracking-wider text-accent">{section.label}</Text>
                <Text className="mt-1 font-display text-2xl font-bold text-brand">{section.title}</Text>
                <Text className="mt-1 text-sm font-medium text-brand/70">{section.subtitle}</Text>
                <Text className="mt-3 text-sm leading-6 text-ink-muted">{section.description}</Text>
                <Text className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand">
                  {birds.length} species
                </Text>
                <View className="mt-3">
                  <BirdChipList birds={birds} />
                </View>
              </View>
            </View>
          );
        })}

        <Text className="mt-8 text-center text-sm text-ink-muted">
          {totalBirds} target species synced from andamantour.xyz
        </Text>
      </ScrollView>
    </View>
  );
}
