import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, View } from 'react-native';
import { router } from 'expo-router';

import { Button } from '@/components/buttons/Button';
import { ROUTES } from '@/navigation/routes';
import { GRADIENTS } from '@/constants/colors';
import { imageUrl } from '@/utils/images';

interface AboutPreviewSectionProps {
  title: string;
  subtitle: string;
  excerpt: string;
  founderImage: string;
  founderRole: string;
  stats: readonly { value: string; label: string }[];
}

export function AboutPreviewSection({
  title,
  subtitle,
  excerpt,
  founderImage,
  founderRole,
  stats,
}: AboutPreviewSectionProps) {
  return (
    <View className="overflow-hidden rounded-[28px] border border-brand/5 bg-white shadow-card">
      <View className="relative">
        <Image
          source={{ uri: imageUrl(founderImage, 800) }}
          style={{ width: '100%', height: 220 }}
          contentFit="cover"
        />
        <LinearGradient
          colors={[...GRADIENTS.cardSoft]}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 100 }}
        />
        <View className="absolute bottom-4 left-4 right-4">
          <Text className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-100">
            {founderRole}
          </Text>
          <Text className="mt-1 font-display text-2xl font-bold text-white">{title}</Text>
          <Text className="mt-0.5 text-sm text-white/80">{subtitle}</Text>
        </View>
      </View>
      <View className="p-5">
        <Text className="text-[15px] leading-6 text-ink-muted">{excerpt}</Text>
        <View className="mt-5 flex-row gap-2.5">
          {stats.map((stat) => (
            <View key={stat.label} className="flex-1 rounded-2xl bg-surface-muted px-2 py-3">
              <Text className="text-center font-display text-lg font-bold text-brand">{stat.value}</Text>
              <Text className="mt-1 text-center text-[9px] font-semibold uppercase tracking-wide text-ink-muted">
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
        <Button
          label="About Arun Singh"
          variant="outline"
          className="mt-5"
          onPress={() => router.push(ROUTES.about)}
        />
      </View>
    </View>
  );
}
