import { ScrollView, View } from 'react-native';

import { ContactPageContent } from '@/components/sections/ContactPageContent';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { CONTACT_PAGE } from '@/data';

export default function ContactUsScreen() {
  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader title={CONTACT_PAGE.heroTitle} subtitle={CONTACT_PAGE.heroSubtitle} />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <ContactPageContent showHero={false} />
      </ScrollView>
    </View>
  );
}
