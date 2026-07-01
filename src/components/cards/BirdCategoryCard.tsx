import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { GRADIENTS, COLORS } from '@/constants/colors';
import { ROUTES } from '@/navigation/routes';
import { imageUrl } from '@/utils/images';

interface BirdCategoryCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
}

export function BirdCategoryCard({ id, title, description, image }: BirdCategoryCardProps) {
  return (
    <Pressable
      onPress={() => router.push(ROUTES.birdsOfAndaman)}
      className="overflow-hidden rounded-[24px] border border-brand/5 bg-white shadow-card active:opacity-95"
    >
      <View className="relative">
        <Image
          source={{ uri: imageUrl(image, 800) }}
          style={{ width: '100%', height: 168 }}
          contentFit="cover"
        />
        <LinearGradient
          colors={[...GRADIENTS.card]}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 72 }}
        />
        <Text className="absolute bottom-3 left-4 font-display text-lg font-bold text-white">{title}</Text>
      </View>
      <View className="p-4">
        <Text className="text-sm leading-6 text-ink-muted" numberOfLines={3}>
          {description}
        </Text>
        <View className="mt-3 flex-row items-center gap-1">
          <Text className="text-sm font-semibold text-accent">Explore birds</Text>
          <Ionicons name="arrow-forward" size={14} color={COLORS.accent.DEFAULT} />
        </View>
      </View>
    </Pressable>
  );
}
