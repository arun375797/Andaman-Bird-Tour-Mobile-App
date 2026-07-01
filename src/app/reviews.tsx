import { ScrollView, View } from 'react-native';

import { ReviewCard } from '@/components/cards/ReviewCard';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { REVIEWS } from '@/data';

export default function ReviewsScreen() {
  return (
    <View className="flex-1 bg-surface-muted">
      <ScreenHeader title="Reviews" subtitle="Positive feedback from our birding guests." />
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40, gap: 16 }}>
        {REVIEWS.map((review) => (
          <ReviewCard key={review.name} name={review.name} text={review.text} image={review.image} />
        ))}
      </ScrollView>
    </View>
  );
}
