import { ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

import { Button } from '@/components/buttons/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { FERRY } from '@/data';
import { ROUTES } from '@/navigation/routes';
import { imageUrl } from '@/utils/images';

export default function FerryBookingScreen() {
  const { routes, operators, tips, page } = FERRY;

  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader title={page.title} subtitle={page.subtitle} />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40, gap: 20 }}>
        <Image
          source={{ uri: imageUrl(page.heroImage, 1000) }}
          style={{ width: '100%', height: 200, borderRadius: 16 }}
          contentFit="cover"
        />
        <Text className="text-base leading-7 text-ink-muted">{page.intro}</Text>

        <View>
          <Text className="font-display text-xl font-bold text-brand">{page.routesTitle}</Text>
          <Text className="mt-2 text-sm text-ink-muted">{page.routesNote}</Text>
          <View className="mt-4 gap-4">
            {routes.map((route) => (
              <View key={route.id} className="overflow-hidden rounded-2xl bg-white shadow-card">
                <Image
                  source={{ uri: imageUrl(route.image, 800) }}
                  style={{ width: '100%', height: 160 }}
                  contentFit="cover"
                />
                <View className="p-4">
                  {route.popular ? (
                    <View className="mb-2 self-start rounded-full bg-accent px-3 py-1">
                      <Text className="text-xs font-semibold text-white">Most Popular</Text>
                    </View>
                  ) : null}
                  <Text className="text-xs uppercase tracking-wider text-ink-muted">From</Text>
                  <Text className="font-display text-lg font-bold text-brand">{route.from}</Text>
                  <Text className="mt-2 text-xs uppercase tracking-wider text-ink-muted">To</Text>
                  <Text className="font-display text-lg font-bold text-brand">{route.to}</Text>
                  <View className="mt-3 flex-row flex-wrap gap-2">
                    <View className="rounded-full bg-surface-muted px-3 py-1">
                      <Text className="text-xs text-ink-muted">{route.duration}</Text>
                    </View>
                    <View className="rounded-full bg-surface-muted px-3 py-1">
                      <Text className="text-xs text-ink-muted">{route.frequency}</Text>
                    </View>
                    <View className="rounded-full bg-surface-muted px-3 py-1">
                      <Text className="text-xs font-semibold text-brand">
                        {route.priceFrom} {route.priceNote}
                      </Text>
                    </View>
                  </View>
                  <Text className="mt-3 text-sm text-ink-muted">
                    Departures: {route.departures.join(', ')}
                  </Text>
                  <Text className="mt-2 text-sm leading-6 text-ink-muted">{route.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View>
          <Text className="font-display text-xl font-bold text-brand">Ferry Operators</Text>
          <View className="mt-4 gap-4">
            {operators.map((operator) => (
              <View key={operator.name} className="overflow-hidden rounded-2xl bg-white shadow-card">
                <Image
                  source={{ uri: imageUrl(operator.image, 600) }}
                  style={{ width: '100%', height: 120 }}
                  contentFit="cover"
                />
                <View className="p-4">
                  <View className="flex-row items-center justify-between">
                    <Text className="font-display text-lg font-bold text-brand">{operator.name}</Text>
                    <View className="rounded-full bg-accent/15 px-3 py-1">
                      <Text className="text-xs font-semibold text-brand">{operator.tag}</Text>
                    </View>
                  </View>
                  <Text className="mt-1 text-sm text-ink-muted">{operator.speed}</Text>
                  {operator.highlights.map((item) => (
                    <Text key={item} className="mt-2 text-sm text-ink-muted">
                      • {item}
                    </Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className="gap-4">
          {page.highlights.map((item) => (
            <View key={item.title} className="rounded-2xl bg-brand p-4">
              <Text className="font-display text-lg font-bold text-white">{item.title}</Text>
              <Text className="mt-2 text-sm leading-6 text-white/85">{item.description}</Text>
            </View>
          ))}
        </View>

        <View>
          <Text className="font-display text-xl font-bold text-brand">{page.tipsTitle}</Text>
          <View className="mt-4 gap-3">
            {tips.map((tip) => (
              <View key={tip} className="rounded-2xl bg-white p-4">
                <Text className="text-sm leading-6 text-ink-muted">{tip}</Text>
              </View>
            ))}
          </View>
        </View>

        <Button label="Contact Us" onPress={() => router.push(ROUTES.contactPage)} />
      </ScrollView>
    </View>
  );
}
