import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '@/constants/colors';
import { ROUTES } from '@/navigation/routes';
import type { WebsiteBird } from '@/types/tours';

interface BirdChipListProps {
  birds: readonly WebsiteBird[];
}

export function BirdChipList({ birds }: BirdChipListProps) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {birds.map((bird) => (
        <Pressable
          key={bird.slug}
          onPress={() => router.push(ROUTES.birdDetail(bird.slug))}
          className="flex-row items-center gap-1.5 rounded-full border border-brand/8 bg-surface-muted px-3.5 py-2 active:border-accent/30 active:bg-accent/10"
        >
          <Text className="text-sm font-medium text-brand">{bird.name}</Text>
          <Ionicons name="chevron-forward" size={12} color={COLORS.accent.teal} />
        </Pressable>
      ))}
    </View>
  );
}
