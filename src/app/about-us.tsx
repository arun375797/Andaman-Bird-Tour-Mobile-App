import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';

import { VIDEO_ARUN_SINGH_INTRO } from '@/assets';
import { Button } from '@/components/buttons/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { LocalVideo } from '@/components/ui/LocalVideo';
import { ABOUT } from '@/data';
import { ROUTES } from '@/navigation/routes';
import { imageUrl } from '@/utils/images';

export default function AboutUsScreen() {
  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader title={ABOUT.title} subtitle={ABOUT.subtitle} />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          {ABOUT.heroImages.map((image) => (
            <Image
              key={image}
              source={{ uri: imageUrl(image, 800) }}
              style={{ width: 280, height: 180, marginRight: 12, marginLeft: 12, borderRadius: 16 }}
              contentFit="cover"
            />
          ))}
        </ScrollView>

        <View className="mx-6 overflow-hidden rounded-2xl bg-white shadow-card">
          <Image
            source={{ uri: imageUrl(ABOUT.founderImage, 800) }}
            style={{ width: '100%', height: 320 }}
            contentFit="cover"
          />
          <View className="bg-brand px-5 py-4">
            <Text className="text-xs uppercase tracking-widest text-white/70">{ABOUT.founderRole}</Text>
            <Text className="mt-1 font-display text-2xl font-bold text-white">Arun Singh</Text>
            <Text className="mt-1 text-sm text-white/80">{ABOUT.founderSubtitle}</Text>
          </View>
          <View className="gap-4 p-5">
            <Text className="text-xs font-semibold uppercase tracking-wider text-accent">
              {ABOUT.meetGuideLabel}
            </Text>
            <Text className="font-display text-xl font-bold text-brand">{ABOUT.meetGuideTitle}</Text>
            <Text className="text-base leading-7 text-ink-muted">{ABOUT.meetGuideDesc}</Text>
            {ABOUT.bio.map((paragraph) => (
              <Text key={paragraph.slice(0, 40)} className="text-base leading-7 text-ink-muted">
                {paragraph}
              </Text>
            ))}
            <View className="flex-row gap-3">
              {ABOUT.stats.map((stat) => (
                <View key={stat.label} className="flex-1 rounded-xl bg-surface-muted px-2 py-3">
                  <Text className="text-center font-display text-lg font-bold text-brand">{stat.value}</Text>
                  <Text className="mt-1 text-center text-[10px] font-medium uppercase text-ink-muted">
                    {stat.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="mx-6 mt-6">
          <Text className="font-display text-xl font-bold text-brand">Arun Singh introduction</Text>
          <View className="mt-3 overflow-hidden rounded-2xl bg-black">
            <LocalVideo
              source={VIDEO_ARUN_SINGH_INTRO}
              style={{ width: '100%', height: 420 }}
              contentFit="contain"
              autoPlay={false}
              loop={false}
              muted={false}
              accessibilityLabel="Arun Singh introduction video"
            />
          </View>
        </View>

        <View className="mx-6 mt-6 gap-4">
          <Text className="font-display text-2xl font-bold text-brand">Mission and Vision</Text>
          <View className="rounded-2xl bg-white p-5 shadow-card">
            <Text className="font-display text-lg font-bold text-brand">Mission</Text>
            <Text className="mt-2 text-base leading-7 text-ink-muted">{ABOUT.mission}</Text>
          </View>
          <View className="rounded-2xl bg-white p-5 shadow-card">
            <Text className="font-display text-lg font-bold text-brand">Vision</Text>
            <Text className="mt-2 text-base leading-7 text-ink-muted">{ABOUT.vision}</Text>
          </View>
          <Button label="Plan Your Tour" onPress={() => router.push(ROUTES.contactPage)} />
        </View>
      </ScrollView>
    </View>
  );
}
