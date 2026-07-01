import { Linking, Platform } from 'react-native';

import { CONTACT, WHATSAPP_MESSAGE } from '@/constants/contact';

export async function openPhone(phone: string = CONTACT.phone): Promise<void> {
  const url = `tel:${phone.replace(/\s/g, '')}`;
  await Linking.openURL(url);
}

export async function openEmail(
  email = CONTACT.email,
  subject?: string,
  body?: string,
): Promise<void> {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  const url = query ? `mailto:${email}?${query}` : `mailto:${email}`;
  await Linking.openURL(url);
}

export async function openWhatsApp(message = WHATSAPP_MESSAGE): Promise<void> {
  const encoded = encodeURIComponent(message);
  const url = Platform.select({
    ios: `whatsapp://send?phone=${CONTACT.whatsappRaw}&text=${encoded}`,
    default: `https://wa.me/${CONTACT.whatsappRaw}?text=${encoded}`,
  });
  if (!url) return;
  await Linking.openURL(url);
}

export async function openMaps(): Promise<void> {
  await Linking.openURL(CONTACT.map.openUrl);
}

export async function openDirections(): Promise<void> {
  await Linking.openURL(CONTACT.map.directionsUrl);
}

export async function openExternalUrl(url: string): Promise<void> {
  await Linking.openURL(url);
}
