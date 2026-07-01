import { LegalContent } from '@/components/ui/LegalContent';
import { LEGAL_PAGES } from '@/data';

export default function PaymentMethodsScreen() {
  const page = LEGAL_PAGES.paymentMethods;
  return (
    <LegalContent
      title={page.title}
      paragraphs={page.paragraphs}
      list={page.list}
      footer={page.footer}
    />
  );
}
