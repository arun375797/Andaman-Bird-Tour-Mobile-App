import { LinearGradient } from 'expo-linear-gradient';
import { Text, View } from 'react-native';

import { Button } from '@/components/buttons/Button';

interface CTABannerProps {
  title: string;
  description: string;
  buttonLabel: string;
  onPress: () => void;
}

export function CTABanner({ title, description, buttonLabel, onPress }: CTABannerProps) {
  return (
    <View className="overflow-hidden rounded-[28px]">
      <LinearGradient
        colors={['#0f2e1f', '#1a4d35', '#0f2e1f']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 24, borderRadius: 28 }}
      >
        <View
          style={{
            position: 'absolute',
            right: -32,
            top: -32,
            width: 128,
            height: 128,
            borderRadius: 64,
            backgroundColor: 'rgba(0, 187, 127, 0.2)',
          }}
        />
        <Text className="font-display text-xl font-bold text-white">{title}</Text>
        <Text className="mt-2 text-sm leading-6 text-emerald-100/90">{description}</Text>
        <Button label={buttonLabel} variant="secondary" className="mt-5 self-start" onPress={onPress} />
      </LinearGradient>
    </View>
  );
}
