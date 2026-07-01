import { ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';

import { Button } from '@/components/buttons/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { TRIP_REPORT_PAGE, TRIP_REPORTS } from '@/data';
import { openExternalUrl } from '@/utils/linking';
import { imageUrl } from '@/utils/images';

export default function TripReportScreen() {
  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader title={TRIP_REPORT_PAGE.title} subtitle={TRIP_REPORT_PAGE.subtitle} />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40, gap: 20 }}>
        <View className="rounded-2xl bg-white p-5">
          <Text className="text-center font-display text-xl font-bold text-brand">
            {TRIP_REPORT_PAGE.introTitle}
          </Text>
          <Text className="mt-3 text-center text-base leading-7 text-ink-muted">{TRIP_REPORT_PAGE.intro}</Text>
        </View>

        {TRIP_REPORTS.map((report) => (
          <View
            key={report.id}
            className="overflow-hidden rounded-2xl bg-white shadow-card"
          >
            <Image
              source={{ uri: imageUrl(report.image, 800) }}
              style={{ width: '100%', height: 200 }}
              contentFit="cover"
            />
            <View className="p-5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-accent">{report.id}</Text>
              <Text className="mt-1 font-display text-xl font-bold text-brand">{report.name}</Text>
              <Text className="mt-1 text-base font-medium text-brand/80">{report.title}</Text>
              <Text className="mt-3 text-sm leading-6 text-ink-muted">{report.description}</Text>
              <Button
                label="eBird trip report"
                variant="outline"
                className="mt-4"
                onPress={() => void openExternalUrl(report.url)}
              />
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
