import { LegalContent } from '@/components/ui/LegalContent';
import { LEGAL_PAGES } from '@/data';

export default function CompanyTermsScreen() {
  const page = LEGAL_PAGES.companyTerms;
  return <LegalContent title={page.title} paragraphs={page.paragraphs} />;
}
