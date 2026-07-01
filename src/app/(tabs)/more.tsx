import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { BOOK_NAV, FOOTER_LINKS, LEGAL_LINKS } from '@/constants/site';
import { COLORS } from '@/constants/colors';
import { ROUTES } from '@/navigation/routes';
import { SectionHeader } from '@/components/ui/SectionHeader';

const ROUTE_MAP: Record<string, string> = {
  '/': ROUTES.home,
  '/about-us': ROUTES.about,
  '/birds-of-andaman': ROUTES.birdsOfAndaman,
  '/bird-tours': ROUTES.birdTours,
  '/trip-report': ROUTES.tripReport,
  '/reviews': ROUTES.reviews,
  '/gallery': ROUTES.gallery,
  '/accommodation': ROUTES.accommodation,
  '/contact-us': ROUTES.contactPage,
  '/ferry-booking': ROUTES.ferryBooking,
  '/company-terms': ROUTES.companyTerms,
  '/payment-methods': ROUTES.paymentMethods,
  '/disclaimer': ROUTES.disclaimer,
};

function LinkSection({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; path: string; description?: string }[];
}) {
  return (
    <View className="mb-6">
      <Text className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">{title}</Text>
      <View className="overflow-hidden rounded-[24px] border border-brand/5 bg-white shadow-card">
        {items.map((item, index) => (
          <Pressable
            key={item.path}
            onPress={() => router.push(ROUTE_MAP[item.path] as never)}
            className={`flex-row items-center justify-between px-4 py-4 active:bg-surface-muted ${
              index > 0 ? 'border-t border-brand/5' : ''
            }`}
          >
            <View className="flex-1 pr-3">
              <Text className="font-display text-[15px] font-semibold text-brand">{item.label}</Text>
              {item.description ? (
                <Text className="mt-1 text-sm text-ink-muted">{item.description}</Text>
              ) : null}
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.ink.subtle} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function MoreScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface-muted" edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <View className="mb-6 rounded-[28px] border border-brand/5 bg-white p-6 shadow-card">
          <SectionHeader
            label="Menu"
            title="Explore"
            subtitle="All pages from andamantour.xyz — no accounts or online checkout."
          />
        </View>

        <LinkSection title="Book" items={BOOK_NAV} />
        <LinkSection title="Discover" items={FOOTER_LINKS.filter((l) => l.path !== '/contact-us')} />
        <LinkSection title="Legal" items={LEGAL_LINKS} />

        <Pressable
          onPress={() => router.push(ROUTES.contact)}
          className="flex-row items-center justify-center gap-2 rounded-full bg-accent py-4 shadow-soft active:bg-accent-bright"
        >
          <Ionicons name="chatbubble-ellipses-outline" size={18} color={COLORS.surface.DEFAULT} />
          <Text className="font-display text-[15px] font-semibold text-white">Contact & Enquiry</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
