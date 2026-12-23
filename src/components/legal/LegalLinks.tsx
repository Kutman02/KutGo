import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { PRIVACY_PATH, TERMS_PATH } from '@/content/legal/paths';

/** Ссылки на документы — для подвалов панелей и страниц документов. */
export function LegalLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="Документы" className={cn('flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted', className)}>
      <Link to={TERMS_PATH} className="underline-offset-2 hover:text-ink hover:underline">
        Условия заказа
      </Link>
      <Link to={PRIVACY_PATH} className="underline-offset-2 hover:text-ink hover:underline">
        Политика конфиденциальности
      </Link>
    </nav>
  );
}
