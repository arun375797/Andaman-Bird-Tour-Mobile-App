import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';

import { GRADIENTS } from '@/constants/colors';
import { imageUrl } from '@/utils/images';

interface BirdCardProps {
  name: string;
  scientificName: string;
  image: string;
  category: string;
  onPress: () => void;
}

export function BirdCard({ name, scientificName, image, category, onPress }: BirdCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="overflow-hidden rounded-[20px] border border-brand/5 bg-white shadow-soft active:opacity-95"
    >
      <View className="relative">
        <Image
          source={{ uri: imageUrl(image, 480) }}
          style={{ width: '100%', height: 132 }}
          contentFit="cover"
          transition={300}
        />
        <LinearGradient
          colors={[...GRADIENTS.card]}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 48 }}
        />
        <Text className="absolute bottom-2 left-2 text-[9px] font-bold uppercase tracking-wide text-sky-100">
          {category}
        </Text>
      </View>
      <View className="p-3">
        <Text className="font-display text-[15px] font-bold leading-snug text-brand">{name}</Text>
        <Text className="mt-0.5 text-[11px] italic text-ink-muted">{scientificName}</Text>
      </View>
    </Pressable>
  );
}
