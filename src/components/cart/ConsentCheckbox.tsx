import type { Ref } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { PRIVACY_PATH, TERMS_PATH } from '@/content/legal/paths';

/** Документы открываются в новой вкладке, чтобы не потерять заполненную форму. */
function DocLink({ to, children }: { to: string; children: string }) {
  return (
    <a href={to} target="_blank" rel="noreferrer" className="font-semibold text-ink underline underline-offset-2">
      {children}
    </a>
  );
}

interface ConsentCheckboxProps {
  ref?: Ref<HTMLInputElement>;
  checked: boolean;
  error?: string;
  onChange: (checked: boolean) => void;
}

/**
 * Явное согласие на обработку данных и их передачу через WhatsApp.
 * Передача идёт через серверы Meta за пределами КР, поэтому согласие
 * отдельное и называет цель и способ передачи.
 */
export function ConsentCheckbox({ ref, checked, error, onChange }: ConsentCheckboxProps) {
  return (
    <div>
      <label className="relative flex cursor-pointer gap-3 text-[13px] leading-snug text-ink/80">
        <input
          ref={ref}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'consent-error' : undefined}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className={cn(
            'mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] border-2 transition',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface',
            checked ? 'border-ink bg-ink text-canvas' : error ? 'border-red-500' : 'border-line',
          )}>
          {checked && <Check size={15} strokeWidth={3} />}
        </span>
        <span>
          Согласен(на) на обработку моих данных для выполнения заказа и на их передачу через WhatsApp (сервис Meta, серверы могут находиться за пределами Кыргызстана). Принимаю{' '}
          <DocLink to={TERMS_PATH}>условия заказа</DocLink> и <DocLink to={PRIVACY_PATH}>политику конфиденциальности</DocLink>.
        </span>
      </label>
      {error && (
        <p id="consent-error" className="mt-1.5 pl-[34px] text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

/** Короткое уведомление вместо галочки, если в админке согласие не требуется. */
export function ConsentNotice() {
  return (
    <p className="text-center text-xs text-muted">
      Отправляя заказ, вы принимаете <DocLink to={TERMS_PATH}>условия заказа</DocLink> и{' '}
      <DocLink to={PRIVACY_PATH}>политику конфиденциальности</DocLink>.
    </p>
  );
}
