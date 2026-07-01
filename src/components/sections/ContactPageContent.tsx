import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { QuickContactBar, ContactMethodCard } from '@/components/cards/ContactMethodCard';
import { ContactEnquiryForm } from '@/components/forms/ContactEnquiryForm';
import { ContactHero } from '@/components/sections/ContactHero';
import { Button } from '@/components/buttons/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CONTACT, ENQUIRY_FORM, WHATSAPP_MESSAGE } from '@/constants/contact';
import { COLORS } from '@/constants/colors';
import { CONTACT_PAGE } from '@/data';
import {
  openDirections,
  openEmail,
  openExternalUrl,
  openMaps,
  openPhone,
  openWhatsApp,
} from '@/utils/linking';

interface ContactPageContentProps {
  showHero?: boolean;
}

export function ContactPageContent({ showHero = true }: ContactPageContentProps) {
  return (
    <>
      {showHero ? <ContactHero /> : null}

      <View className="px-5 pt-5">
        <QuickContactBar
          actions={[
            {
              key: 'whatsapp',
              icon: 'logo-whatsapp',
              label: 'WhatsApp',
              variant: 'whatsapp',
              onPress: () => void openWhatsApp(WHATSAPP_MESSAGE),
            },
            {
              key: 'call',
              icon: 'call',
              label: 'Call',
              variant: 'phone',
              onPress: () => void openPhone(),
            },
            {
              key: 'email',
              icon: 'mail',
              label: 'Email',
              variant: 'email',
              onPress: () =>
                void openEmail(
                  CONTACT.email,
                  ENQUIRY_FORM.subjectPlaceholder,
                  ENQUIRY_FORM.messagePlaceholder,
                ),
            },
          ]}
        />

        <View className="mt-5 overflow-hidden rounded-[28px] border border-brand/5 bg-white shadow-card">
          <View className="border-b border-brand/5 bg-surface-muted/80 p-6">
            <SectionHeader
              label={CONTACT_PAGE.bookingLabel}
              title={CONTACT_PAGE.bookingTitle}
              subtitle={CONTACT_PAGE.bookingDesc}
              className="mb-0"
            />
            <View className="mt-5 gap-3">
              {CONTACT_PAGE.benefits.map((benefit) => (
                <View key={benefit} className="flex-row items-start gap-3">
                  <View className="mt-0.5 h-5 w-5 items-center justify-center rounded-full bg-accent/20">
                    <Ionicons name="checkmark" size={12} color={COLORS.accent.teal} />
                  </View>
                  <Text className="flex-1 text-[14px] leading-6 text-ink-muted">{benefit}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="flex-row gap-3 p-5">
            {CONTACT_PAGE.supportFeatures.map((feature) => (
              <View
                key={feature.title}
                className="flex-1 rounded-2xl border border-brand/5 bg-surface-muted p-4"
              >
                <View className="h-9 w-9 items-center justify-center rounded-xl bg-white">
                  <Ionicons name={feature.icon as keyof typeof Ionicons.glyphMap} size={18} color={COLORS.brand.DEFAULT} />
                </View>
                <Text className="mt-3 font-display text-sm font-bold text-brand">{feature.title}</Text>
                <Text className="mt-1.5 text-xs leading-5 text-ink-muted">{feature.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-6">
          <SectionHeader
            label={CONTACT_PAGE.speakLabel}
            title={CONTACT_PAGE.speakTitle}
            subtitle={CONTACT_PAGE.speakDesc}
          />
          <View className="gap-3">
            <ContactMethodCard
              icon="logo-whatsapp"
              label="WhatsApp"
              value="Message Arun directly"
              accent
              onPress={() => void openWhatsApp(WHATSAPP_MESSAGE)}
            />
            <ContactMethodCard
              icon="call-outline"
              label="Primary phone"
              value={CONTACT.phone}
              onPress={() => void openPhone(CONTACT.phone)}
            />
            <ContactMethodCard
              icon="call-outline"
              label="Alternate phone"
              value={CONTACT.phoneAlt}
              onPress={() => void openPhone(CONTACT.phoneAlt)}
            />
            <ContactMethodCard
              icon="mail-outline"
              label="Email"
              value={CONTACT.email}
              onPress={() =>
                void openEmail(
                  CONTACT.email,
                  ENQUIRY_FORM.subjectPlaceholder,
                  ENQUIRY_FORM.messagePlaceholder,
                )
              }
            />
          </View>
        </View>

        <View className="mt-8 rounded-[28px] border border-brand/5 bg-white p-6 shadow-card">
          <Text className="font-display text-xl font-bold text-brand">Send an enquiry</Text>
          <Text className="mt-2 text-[15px] leading-6 text-ink-muted">{CONTACT_PAGE.responseNote}</Text>
          <View className="mt-6">
            <ContactEnquiryForm />
          </View>
        </View>

        <View className="mt-8 overflow-hidden rounded-[28px] border border-brand/5 bg-brand shadow-card">
          <View className="p-6">
            <SectionHeader
              label="Visit us"
              title={CONTACT_PAGE.mapTitle}
              subtitle={CONTACT_PAGE.mapDesc}
              light
              className="mb-0"
            />
            <View className="mt-5 rounded-2xl bg-white/10 px-4 py-4">
              <View className="flex-row items-start gap-3">
                <Ionicons name="location-outline" size={18} color={COLORS.accent.bright} />
                <Text className="flex-1 text-sm leading-6 text-white/90">{CONTACT.address}</Text>
              </View>
              <View className="mt-3 flex-row items-center gap-3">
                <Ionicons name="time-outline" size={18} color={COLORS.accent.bright} />
                <Text className="text-sm text-white/85">{CONTACT.hours}</Text>
              </View>
            </View>
            <View className="mt-5 flex-row gap-3">
              <Button
                label="Get directions"
                variant="secondary"
                size="sm"
                className="flex-1"
                onPress={() => void openDirections()}
              />
              <Button
                label="Open maps"
                variant="outlineLight"
                size="sm"
                className="flex-1"
                onPress={() => void openMaps()}
              />
            </View>
          </View>
        </View>

        <View className="mt-8 mb-2 items-center">
          <Text className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Follow us</Text>
          <View className="mt-4 flex-row gap-4">
            {(
              [
                { key: 'instagram', icon: 'logo-instagram', url: CONTACT.social.instagram },
                { key: 'facebook', icon: 'logo-facebook', url: CONTACT.social.facebook },
                { key: 'youtube', icon: 'logo-youtube', url: CONTACT.social.youtube },
              ] as const
            ).map((social) => (
              <Pressable
                key={social.key}
                onPress={() => void openExternalUrl(social.url)}
                className="h-12 w-12 items-center justify-center rounded-2xl border border-brand/10 bg-white shadow-card active:bg-surface-muted"
              >
                <Ionicons name={social.icon} size={22} color={COLORS.brand.DEFAULT} />
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </>
  );
}
