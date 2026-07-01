import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Button } from '@/components/buttons/Button';
import { CONTACT, ENQUIRY_FORM, WHATSAPP_MESSAGE } from '@/constants/contact';
import { COLORS } from '@/constants/colors';
import { submitEnquiry } from '@/services/contact/enquiry';
import { openPhone, openWhatsApp } from '@/utils/linking';

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address';
  multiline?: boolean;
}) {
  return (
    <View>
      <Text className="mb-2 text-sm font-semibold text-brand">{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? label}
        placeholderTextColor={COLORS.ink.subtle}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
        multiline={multiline}
        numberOfLines={multiline ? 5 : 1}
        textAlignVertical={multiline ? 'top' : 'center'}
        className={`rounded-2xl border border-brand/10 bg-surface-muted px-4 text-base text-ink ${
          multiline ? 'min-h-[128px] py-3.5' : 'py-3.5'
        }`}
      />
    </View>
  );
}

export function ContactEnquiryForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    await submitEnquiry({ firstName, lastName, email, subject, message });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <View className="items-center rounded-[24px] border border-brand/10 bg-surface-muted px-6 py-10">
        <View className="h-14 w-14 items-center justify-center rounded-full bg-accent/20">
          <Ionicons name="checkmark-circle" size={32} color={COLORS.accent.teal} />
        </View>
        <Text className="mt-5 text-center font-display text-xl font-bold text-brand">
          {ENQUIRY_FORM.successTitle}
        </Text>
        <Text className="mt-3 text-center text-[15px] leading-6 text-ink-muted">
          {ENQUIRY_FORM.successNote}
        </Text>
        <View className="mt-6 w-full gap-3">
          <Button label={`Call ${CONTACT.phone}`} onPress={() => void openPhone()} />
          <Button
            label="WhatsApp Arun"
            variant="secondary"
            onPress={() => void openWhatsApp(WHATSAPP_MESSAGE)}
          />
        </View>
      </View>
    );
  }

  return (
    <View className="gap-4">
      <View className="flex-row gap-3">
        <View className="flex-1">
          <FormField label="First name" value={firstName} onChangeText={setFirstName} />
        </View>
        <View className="flex-1">
          <FormField label="Last name" value={lastName} onChangeText={setLastName} />
        </View>
      </View>
      <FormField
        label="Email address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <FormField
        label="Subject"
        value={subject}
        onChangeText={setSubject}
        placeholder={ENQUIRY_FORM.subjectPlaceholder}
      />
      <FormField
        label="Message"
        value={message}
        onChangeText={setMessage}
        placeholder={ENQUIRY_FORM.messagePlaceholder}
        multiline
      />
      <Text className="text-xs leading-5 text-ink-subtle">{ENQUIRY_FORM.consent}</Text>
      <Button label="Send Message" size="lg" onPress={() => void handleSubmit()} />
    </View>
  );
}
