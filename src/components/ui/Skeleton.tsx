import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';

import { cn } from '@/utils';

interface SkeletonProps {
  className?: string;
  width?: number | `${number}%`;
  height?: number;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
}

const roundedMap = {
  sm: 'rounded-md',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  full: 'rounded-full',
};

export function Skeleton({
  className,
  width = '100%',
  height = 16,
  rounded = 'md',
}: SkeletonProps) {
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 900 }), -1, true);
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View
      className={cn('overflow-hidden bg-surface-muted', roundedMap[rounded], className)}
      style={{ width, height }}
    >
      <Animated.View className="h-full w-full bg-surface-sky/70" style={animatedStyle} />
    </View>
  );
}

export function SkeletonCard() {
  return (
    <View className="overflow-hidden rounded-2xl bg-white shadow-card">
      <Skeleton height={180} rounded="lg" />
      <View className="gap-3 p-4">
        <Skeleton height={20} width="70%" />
        <Skeleton height={14} width="45%" />
        <Skeleton height={14} width="90%" />
      </View>
    </View>
  );
}
