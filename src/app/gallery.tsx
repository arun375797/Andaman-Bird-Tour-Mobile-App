import { Dimensions, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';

import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { GALLERY } from '@/data';
import { imageUrl } from '@/utils/images';

const COLUMN_GAP = 12;
const PADDING = 24;
const columnWidth = (Dimensions.get('window').width - PADDING * 2 - COLUMN_GAP) / 2;

export default function GalleryScreen() {
  return (
    <View className="flex-1 bg-surface">
      <ScreenHeader
        title="Gallery"
        subtitle="Birds, landscapes, and moments from the Andaman Islands."
      />
      <ScrollView contentContainerStyle={{ padding: PADDING, paddingBottom: 40 }}>
        <View className="flex-row flex-wrap" style={{ gap: COLUMN_GAP }}>
          {GALLERY.map((item) => (
            <View
              key={item.src}
              className="overflow-hidden rounded-2xl bg-white shadow-card"
              style={{ width: columnWidth }}
            >
              <Image
                source={{ uri: imageUrl(item.src, 800) }}
                style={{ width: '100%', height: columnWidth * 0.75 }}
                contentFit="cover"
                transition={300}
              />
              <Text className="p-3 text-xs leading-5 text-ink-muted">{item.alt}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
