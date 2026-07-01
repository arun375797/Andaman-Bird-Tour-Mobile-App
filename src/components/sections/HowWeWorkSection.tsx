import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import { resolveImageSource } from '@/utils/images';

interface HowWeWorkStep {
  title: string;
  image: string;
  description: string;
}

interface HowWeWorkSectionProps {
  steps: readonly HowWeWorkStep[];
}

export function HowWeWorkSection({ steps }: HowWeWorkSectionProps) {
  return (
    <View className="flex-row flex-wrap gap-3">
      {steps.map((step, index) => (
        <View
          key={step.title}
          className="rounded-[22px] border border-brand/5 bg-white p-4 shadow-soft"
          style={{ width: '48%', flexGrow: 1 }}
        >
          <View className="mx-auto h-20 w-20 items-center justify-center rounded-2xl bg-surface-muted">
            <Image
              source={resolveImageSource(step.image, 480)}
              style={{ width: 56, height: 56 }}
              contentFit="contain"
            />
          </View>
          <View className="mx-auto mt-3 h-7 w-7 items-center justify-center rounded-full bg-brand">
            <Text className="text-xs font-bold text-white">{index + 1}</Text>
          </View>
          <Text className="mt-3 text-center font-display text-[15px] font-bold text-brand">{step.title}</Text>
          <Text className="mt-2 text-center text-xs leading-5 text-ink-muted">{step.description}</Text>
        </View>
      ))}
    </View>
  );
}
