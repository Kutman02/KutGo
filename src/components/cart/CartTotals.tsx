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
    <dl className="flex flex-col gap-2 text-[15px]">
      <div className="flex justify-between">
        <dt className="text-muted">Блюда</dt>
        <dd className="font-semibold">{money(totals.subtotal)}</dd>
      </div>
      {showDelivery && (
        <div className="flex justify-between">
          <dt className="text-muted">Доставка</dt>
          <dd className="font-semibold">{totals.deliveryFee > 0 ? money(totals.deliveryFee) : 'бесплатно'}</dd>
        </div>
      )}
      {showDelivery && totals.missingForFreeDelivery > 0 && (
        <p className="text-[13px] text-muted">
          Ещё {money(totals.missingForFreeDelivery)} до бесплатной доставки
        </p>
      )}
      <div className="mt-2 flex items-baseline justify-between border-t border-dashed border-line pt-3">
        <dt className="font-bold">Итого</dt>
        <dd className="text-2xl font-extrabold tabular-nums">{money(totals.total)}</dd>
      </div>
    </dl>
  );
}
