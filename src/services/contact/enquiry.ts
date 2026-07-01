import { ENQUIRY_FORM, CONTACT } from '@/constants/contact';
import { openEmail } from '@/utils/linking';

export interface EnquiryPayload {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<void> {
  const body = [
    `Name: ${payload.firstName} ${payload.lastName}`,
    `Email: ${payload.email}`,
    '',
    payload.message,
    '',
    ENQUIRY_FORM.consent,
  ].join('\n');

  await openEmail(CONTACT.email, payload.subject, body);
}
