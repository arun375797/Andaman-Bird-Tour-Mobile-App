import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { WHATSAPP_MESSAGE } from '@/constants/contact';
import { openWhatsApp } from '@/utils/linking';

export function WhatsAppFab() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="WhatsApp Arun"
      onPress={() => void openWhatsApp(WHATSAPP_MESSAGE)}
      className="absolute bottom-[88px] right-5 z-50 h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-elevated active:scale-95"
    >
      <Ionicons name="logo-whatsapp" size={28} color="#ffffff" />
    </Pressable>
  );
}
