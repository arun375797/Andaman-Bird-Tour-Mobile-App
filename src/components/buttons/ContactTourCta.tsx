import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { WHATSAPP_MESSAGE } from '@/constants/contact';
import { ROUTES } from '@/navigation/routes';
import { openWhatsApp } from '@/utils/linking';

interface ContactTourCtaProps {
  title?: string;
  description?: string;
}

export function ContactTourCta({
  title = 'Plan this tour',
  description = 'Contact us by phone, WhatsApp, or enquiry form — same as the website.',
}: ContactTourCtaProps) {
  return (
    <View className="rounded-2xl bg-brand p-5">
      <Text className="font-display text-xl font-bold text-white">{title}</Text>
      <Text className="mt-2 text-sm leading-6 text-white/80">{description}</Text>
      <View className="mt-4 gap-3">
        <Pressable
          onPress={() => router.push(ROUTES.contactPage)}
          className="rounded-full bg-white px-5 py-3 active:opacity-90"
        >
          <Text className="text-center font-display font-semibold text-brand">Send Enquiry</Text>
        </Pressable>
        <Pressable
          onPress={() => void openWhatsApp(WHATSAPP_MESSAGE)}
          className="rounded-full bg-accent px-5 py-3 active:opacity-90"
        >
          <Text className="text-center font-display font-semibold text-brand-dark">WhatsApp Arun</Text>
        </Pressable>
      </View>
    </View>
  );
}
