import { useMemo } from 'react';
import { useRestaurant } from '@/hooks/useRestaurant';
import { buildTerms } from '@/content/legal/terms';
import { LegalDocumentView } from '@/components/legal/LegalDocumentView';
import { LegalLinks } from '@/components/legal/LegalLinks';

export default function TermsPage() {
  const config = useRestaurant();
  const document = useMemo(() => buildTerms(config), [config]);
  return <LegalDocumentView document={document} footer={<LegalLinks className="px-1" />} />;
}
