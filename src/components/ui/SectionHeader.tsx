import { Pressable, Text, View } from 'react-native';

import { cn } from '@/utils';

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
  light?: boolean;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  actionLabel,
  onAction,
  className,
  light = false,
}: SectionHeaderProps) {
  return (
    <View className={cn('mb-5', className)}>
      {label ? (
        <Text
          className={cn(
            'text-[11px] font-bold uppercase tracking-[0.22em]',
            light ? 'text-emerald-200' : 'text-accent',
          )}
        >
          {label}
        </Text>
      ) : null}
      <Text
        className={cn(
          'font-display text-[26px] font-bold leading-tight',
          light ? 'text-white' : 'text-brand',
          label ? 'mt-1.5' : '',
        )}
      >
        {title}
      </Text>
      {subtitle ? (
        <Text
          className={cn(
            'mt-2 text-[15px] leading-6',
            light ? 'text-white/80' : 'text-ink-muted',
          )}
        >
          {subtitle}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} className="mt-3 self-start active:opacity-70">
          <Text className="font-display text-sm font-semibold text-accent">{actionLabel} →</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
