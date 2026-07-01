import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { cn } from '@/utils';
import { COLORS } from '@/constants/colors';

interface ContactMethodCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  onPress: () => void;
  accent?: boolean;
}

export function ContactMethodCard({ icon, label, value, onPress, accent }: ContactMethodCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className={cn(
        'flex-row items-center gap-4 rounded-2xl border p-4 active:opacity-90',
        accent
          ? 'border-accent/30 bg-accent/10'
          : 'border-brand/8 bg-white shadow-card',
      )}
    >
      <View
        className={cn(
          'h-11 w-11 items-center justify-center rounded-xl',
          accent ? 'bg-accent' : 'bg-brand',
        )}
      >
        <Ionicons name={icon} size={20} color={accent ? COLORS.surface.DEFAULT : COLORS.surface.DEFAULT} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-[11px] font-bold uppercase tracking-wide text-ink-muted">{label}</Text>
        <Text className="mt-1 text-[15px] font-semibold leading-snug text-brand">{value}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={COLORS.ink.subtle} />
    </Pressable>
  );
}

interface QuickContactActionProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  variant?: 'whatsapp' | 'phone' | 'email';
  showDivider?: boolean;
}

const quickIconBg = {
  whatsapp: 'bg-[#25D366]',
  phone: 'bg-brand',
  email: 'bg-surface-sky',
};

const quickIconColors = {
  whatsapp: COLORS.surface.DEFAULT,
  phone: COLORS.surface.DEFAULT,
  email: COLORS.brand.DEFAULT,
};

export function QuickContactAction({
  icon,
  label,
  onPress,
  variant = 'phone',
  showDivider = false,
}: QuickContactActionProps) {
  return (
    <Pressable
      onPress={onPress}
      className="relative h-[72px] flex-1 items-center justify-center active:opacity-80"
    >
      {showDivider ? (
        <View className="absolute left-0 top-3 h-10 w-px bg-brand/10" />
      ) : null}
      <View
        className={cn(
          'h-9 w-9 items-center justify-center rounded-full',
          quickIconBg[variant],
        )}
      >
        <Ionicons name={icon} size={18} color={quickIconColors[variant]} />
      </View>
      <Text className="mt-1.5 text-[11px] font-semibold text-brand">{label}</Text>
    </Pressable>
  );
}

export function QuickContactBar({
  actions,
}: {
  actions: Array<QuickContactActionProps & { key: string }>;
}) {
  return (
    <View className="flex-row overflow-hidden rounded-2xl border border-brand/8 bg-white shadow-card">
      {actions.map((action, index) => (
        <QuickContactAction
          key={action.key}
          icon={action.icon}
          label={action.label}
          variant={action.variant}
          onPress={action.onPress}
          showDivider={index > 0}
        />
      ))}
    </View>
  );
}
