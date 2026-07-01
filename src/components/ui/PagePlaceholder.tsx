import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface PagePlaceholderProps {
  title: string;
  description?: string;
}

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <SafeAreaView className="flex-1 bg-surface px-6">
      <View className="flex-1 items-center justify-center">
        <Text className="text-center font-display text-2xl font-bold text-brand">{title}</Text>
        {description ? (
          <Text className="mt-3 text-center text-base leading-6 text-ink-muted">{description}</Text>
        ) : null}
      </View>
    </SafeAreaView>
  );
}
