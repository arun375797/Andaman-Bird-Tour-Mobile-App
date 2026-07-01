import { LegalContent } from '@/components/ui/LegalContent';
import { LEGAL_PAGES } from '@/data';

export default function DisclaimerScreen() {
  const page = LEGAL_PAGES.disclaimer;
  return <LegalContent title={page.title} paragraphs={page.paragraphs} />;
}
