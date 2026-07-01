import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '@/constants/colors';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqItem[];
  limit?: number;
}

export function FaqAccordion({ items, limit }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const visible = limit ? items.slice(0, limit) : items;

  return (
    <View className="gap-2.5">
      {visible.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <View
            key={item.question}
            className={`overflow-hidden rounded-2xl border bg-white ${
              isOpen ? 'border-accent/30 shadow-soft' : 'border-brand/8'
            }`}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              onPress={() => setOpenIndex(isOpen ? null : index)}
              className="flex-row items-center gap-3 px-4 py-4 active:bg-surface-muted"
            >
              <View
                className={`h-8 w-8 items-center justify-center rounded-full ${
                  isOpen ? 'bg-accent/15' : 'bg-surface-muted'
                }`}
              >
                <Ionicons
                  name={isOpen ? 'remove' : 'add'}
                  size={18}
                  color={isOpen ? COLORS.accent.DEFAULT : COLORS.brand.DEFAULT}
                />
              </View>
              <Text className="flex-1 font-display text-[15px] font-semibold leading-snug text-brand">
                {item.question}
              </Text>
            </Pressable>
            {isOpen ? (
              <View className="border-t border-brand/5 px-4 pb-4 pt-1">
                <Text className="text-sm leading-6 text-ink-muted">{item.answer}</Text>
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}
