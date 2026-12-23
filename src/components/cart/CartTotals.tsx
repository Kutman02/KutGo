import type { CartTotals as Totals } from '@/services/pricing';
import { formatPrice } from '@/lib/format';

interface CartTotalsProps {
  totals: Totals;
  currency: string;
  showDelivery: boolean;
}

export function CartTotals({ totals, currency, showDelivery }: CartTotalsProps) {
  const money = (n: number) => formatPrice(n, currency);
  return (
    <dl className="flex flex-col gap-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted">Товары</dt>
        <dd className="font-semibold">{money(totals.subtotal)}</dd>
      </div>
      {showDelivery && (
        <div className="flex justify-between">
          <dt className="text-muted">Доставка</dt>
          <dd className="font-semibold">
            {totals.deliveryFee > 0 ? money(totals.deliveryFee) : <span className="text-emerald-600 dark:text-emerald-400">Бесплатно</span>}
          </dd>
        </div>
      )}
      {showDelivery && totals.missingForFreeDelivery > 0 && (
        <p className="rounded-xl bg-surface-2 px-3 py-2 text-xs text-muted">
          Добавьте ещё на <b className="text-ink">{money(totals.missingForFreeDelivery)}</b> — доставка будет бесплатной
        </p>
      )}
      <div className="mt-1 flex items-baseline justify-between border-t border-line pt-3">
        <dt className="text-base font-bold">Итого</dt>
        <dd className="font-display text-xl font-semibold">{money(totals.total)}</dd>
      </div>
    </dl>
  );
}
