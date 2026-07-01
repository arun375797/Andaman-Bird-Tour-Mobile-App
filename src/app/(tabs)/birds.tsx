import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BirdChipList } from '@/components/sections/BirdChipList';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TARGET_BIRDS } from '@/data';
import { getAllBirds, getBirdsByCategoryKey } from '@/hooks/useWebsiteData';
import { ROUTES } from '@/navigation/routes';

export default function BirdsTab() {
  const totalBirds = getAllBirds().length;
  const endemicCount =
    getBirdsByCategoryKey('endemic-andaman').length + getBirdsByCategoryKey('endemic-nicobar').length;

  return (
    <SafeAreaView className="flex-1 bg-surface-muted" edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <View className="rounded-[28px] border border-brand/5 bg-white p-6 shadow-card">
          <SectionHeader
            label="Target birds"
            title={TARGET_BIRDS.pageTitle}
            subtitle={TARGET_BIRDS.pageSubtitle}
          />
          <View className="mt-2 flex-row gap-3">
            {[
              { label: 'Species', value: `${totalBirds}` },
              { label: 'Endemic', value: `${endemicCount}` },
              { label: 'Migratory', value: `${getBirdsByCategoryKey('migratory').length}` },
            ].map((stat) => (
              <View key={stat.label} className="flex-1 rounded-2xl bg-surface-muted px-3 py-3">
                <Text className="font-display text-xl font-bold text-brand">{stat.value}</Text>
                <Text className="text-[11px] font-medium uppercase text-ink-muted">{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-6 gap-4">
          {TARGET_BIRDS.sections.map((section) => (
            <View key={section.id} className="rounded-[24px] border border-brand/5 bg-white p-5 shadow-card">
              <SectionHeader
                label={section.label}
                title={section.title}
                subtitle={section.subtitle}
              />
              <BirdChipList birds={getBirdsByCategoryKey(section.id)} />
            </View>
          ))}
        </View>

        <Pressable
          onPress={() => router.push(ROUTES.birdsOfAndaman)}
          className="mt-6 rounded-full border border-brand/10 bg-white py-4 shadow-soft active:bg-surface-muted"
        >
          <Text className="text-center font-display text-sm font-semibold text-accent">
            Full species guide →
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
