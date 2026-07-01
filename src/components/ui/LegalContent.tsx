import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/buttons/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { CONTACT } from '@/constants/contact';
import { ROUTES } from '@/navigation/routes';

interface LegalContentProps {
  title: string;
  paragraphs: readonly string[];
  list?: readonly string[];
  footer?: readonly string[];
}

export function LegalContent({ title, paragraphs, list, footer }: LegalContentProps) {
  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader title={title} />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40 }}>
        <View className="gap-5 rounded-2xl bg-white p-5">
          {paragraphs.map((paragraph) => (
            <Text key={paragraph.slice(0, 40)} className="text-base leading-7 text-ink-muted">
              {paragraph}
            </Text>
          ))}
          {list && list.length > 0 ? (
            <View className="gap-2 pl-2">
              {list.map((item) => (
                <View key={item} className="flex-row gap-2">
                  <Text className="text-accent">•</Text>
                  <Text className="flex-1 text-base leading-7 text-ink-muted">{item}</Text>
                </View>
              ))}
            </View>
          ) : null}
          {footer?.map((paragraph) => (
            <Text key={paragraph.slice(0, 40)} className="text-base leading-7 text-ink-muted">
              {paragraph}
            </Text>
          ))}
          <Text className="text-base leading-7 text-ink-muted">
            For full details, please contact us at {CONTACT.email} or call {CONTACT.phone}.
          </Text>
          <Button label="Contact Us" onPress={() => router.push(ROUTES.contactPage)} />
        </View>
      </ScrollView>
    </View>
  );
}
