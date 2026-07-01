import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';

import { ContactTourCta } from '@/components/buttons/ContactTourCta';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { getBirdBySlug } from '@/hooks/useWebsiteData';
import { imageUrl } from '@/utils/images';

function DetailRow({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <View className="mb-4">
      <Text className="text-xs font-semibold uppercase tracking-wide text-accent">{label}</Text>
      <Text className="mt-1 text-base leading-6 text-ink-muted">{value}</Text>
    </View>
  );
}

export default function BirdDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const bird = slug ? getBirdBySlug(slug) : undefined;

  if (!bird) {
    return (
      <View className="flex-1 bg-surface">
        <ScreenHeader title="Bird not found" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-surface">
      <ScreenHeader title={bird.name} subtitle={bird.scientificName} />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Image
          source={{ uri: imageUrl(bird.image, 800) }}
          style={{ width: '100%', height: 260 }}
          contentFit="cover"
          transition={300}
        />

        <View className="px-6 py-5">
          <View className="flex-row flex-wrap gap-2">
            <View className="rounded-full bg-accent/15 px-3 py-1">
              <Text className="text-xs font-semibold capitalize text-brand">{bird.category}</Text>
            </View>
            {bird.iucnStatus ? (
              <View className="rounded-full bg-surface-muted px-3 py-1">
                <Text className="text-xs text-ink-muted">{bird.iucnStatus}</Text>
              </View>
            ) : null}
          </View>

          <DetailRow label="Description" value={bird.description} />
          <DetailRow label="Identification" value={bird.identification} />
          <DetailRow label="Habitat" value={bird.habitat} />
          <DetailRow label="Where to see" value={bird.whereToSee} />
          <DetailRow label="Behaviour" value={bird.behaviour} />
          <DetailRow label="Size" value={bird.size} />
          <DetailRow label="Best season" value={bird.bestSeason} />

          <View className="mt-6">
            <ContactTourCta
              title="Target this species"
              description="Tell us your travel dates and we'll suggest the best tour and sites for this bird."
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
