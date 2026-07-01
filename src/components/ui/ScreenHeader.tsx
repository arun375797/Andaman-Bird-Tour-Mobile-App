import { COLORS } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export function ScreenHeader({ title, subtitle, showBack = true }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-b border-brand/8 bg-surface-muted px-5 pb-5"
      style={{ paddingTop: insets.top + 10 }}
    >
      {showBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          className="mb-4 flex-row items-center gap-1 self-start rounded-full bg-surface-muted px-3 py-2 active:bg-surface-sky"
        >
          <Ionicons name="chevron-back" size={18} color={COLORS.brand.DEFAULT} />
          <Text className="font-display text-sm font-semibold text-brand">Back</Text>
        </Pressable>
      ) : null}
      <Text className="font-display text-[28px] font-bold leading-tight text-brand">{title}</Text>
      {subtitle ? <Text className="mt-2 text-[15px] leading-6 text-ink-muted">{subtitle}</Text> : null}
    </View>
  );
}
