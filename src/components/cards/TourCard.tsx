import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';

import { GRADIENTS, COLORS } from '@/constants/colors';
import { imageUrl } from '@/utils/images';

interface TourCardProps {
  title: string;
  subtitle?: string;
  image: string;
  badge?: string;
  duration?: string;
  location?: string;
  tags?: readonly string[];
  onPress: () => void;
}

export function TourCard({
  title,
  subtitle,
  image,
  badge,
  duration,
  location,
  tags,
  onPress,
}: TourCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="overflow-hidden rounded-[24px] border border-brand/5 bg-white shadow-card active:scale-[0.99]"
    >
      <View className="relative">
        <Image
          source={{ uri: imageUrl(image, 800) }}
          style={{ width: '100%', height: 196 }}
          contentFit="cover"
          transition={300}
        />
        <LinearGradient
          colors={[...GRADIENTS.card]}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 80 }}
        />
        <View className="absolute bottom-3 left-4 right-4 flex-row items-end justify-between">
          <View className="flex-1">
            {badge ? (
              <View className="mb-2 self-start rounded-full bg-accent px-2.5 py-1">
                <Text className="text-[10px] font-bold uppercase tracking-wide text-white">
                  {badge}
                </Text>
              </View>
            ) : null}
            {duration ? (
              <Text className="text-xs font-medium text-white/90">{duration}</Text>
            ) : null}
          </View>
          <View className="h-9 w-9 items-center justify-center rounded-full bg-white/20">
            <Ionicons name="arrow-forward" size={16} color="#ffffff" />
          </View>
        </View>
      </View>
      <View className="p-4">
        <Text className="font-display text-lg font-bold leading-snug text-brand">{title}</Text>
        {subtitle ? (
          <Text className="mt-1.5 text-sm leading-5 text-ink-muted" numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
        {location ? (
          <View className="mt-3 flex-row items-center gap-1.5">
            <Ionicons name="location-outline" size={14} color={COLORS.accent.teal} />
            <Text className="text-sm font-medium text-accent">{location}</Text>
          </View>
        ) : null}
        {tags && tags.length > 0 ? (
          <View className="mt-3 flex-row flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => (
              <View key={tag} className="rounded-full bg-surface-muted px-2.5 py-1">
                <Text className="text-[11px] font-medium text-ink-muted">{tag}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}
