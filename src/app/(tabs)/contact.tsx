import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContactPageContent } from '@/components/sections/ContactPageContent';

export default function ContactTab() {
  return (
    <SafeAreaView className="flex-1 bg-surface-muted" edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <ContactPageContent />
      </ScrollView>
    </SafeAreaView>
  );
}
