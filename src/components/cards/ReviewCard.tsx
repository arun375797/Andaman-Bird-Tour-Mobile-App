import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '@/constants/colors';
import { resolveImageSource } from '@/utils/images';

interface ReviewCardProps {
  name: string;
  text: string;
  image?: string;
  compact?: boolean;
}

export function ReviewCard({ name, text, image, compact }: ReviewCardProps) {
  return (
    <View
      className={`rounded-[24px] border border-brand/5 bg-white shadow-card ${
        compact ? 'w-[300px] p-4' : 'p-5'
      }`}
    >
      <View className="mb-3 flex-row items-center gap-3">
        {image ? (
          <Image
            source={resolveImageSource(image, 480)}
            style={{ width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: COLORS.surface.sky }}
            contentFit="cover"
          />
        ) : (
          <View className="h-12 w-12 items-center justify-center rounded-full bg-surface-muted">
            <Text className="font-display font-bold text-brand">{name.charAt(0)}</Text>
          </View>
        )}
        <View className="flex-1">
          <Text className="font-display text-base font-bold text-brand">{name}</Text>
          <View className="mt-1 flex-row gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons key={star} name="star" size={12} color={COLORS.accent.bright} />
            ))}
          </View>
        </View>
      </View>
      <Text className="text-sm leading-6 text-ink-muted" numberOfLines={compact ? 6 : undefined}>
        {text}
      </Text>
    </View>
  );
}
