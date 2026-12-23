import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { calcTotals } from '@/services/pricing';
import { formatPrice } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import { CartLineItem } from './CartLineItem';

/** Корзина сбоку от меню (только на широких экранах). */
export function CartSidePanel() {
  const cart = useCart();
  const { order } = useRestaurant();
  const totals = calcTotals(cart.subtotal, order, order.deliveryEnabled ? 'delivery' : 'pickup');

  return (
    <aside className="sticky top-[96px] hidden max-h-[calc(100dvh-120px)] w-[360px] shrink-0 flex-col rounded-3xl bg-surface p-5 shadow-soft ring-1 ring-line/60 lg:flex">
      <h2 className="text-lg font-semibold">Ваш заказ</h2>

      {cart.isEmpty ? (
        <div className="flex flex-col items-center py-10 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-surface-2 text-muted">
            <ShoppingBag size={26} />
          </div>
          <p className="text-sm font-semibold">Корзина пуста</p>
          <p className="mt-1 text-xs text-muted">Добавьте блюда из меню</p>
        </div>
      ) : (
        <>
          <ul className="-mr-2 mt-2 flex-1 divide-y divide-line overflow-y-auto pr-2">
            {cart.lines.map((line) => (
              <CartLineItem key={line.key} line={line} compact />
            ))}
          </ul>
          <div className="mt-3 border-t border-line pt-4">
            {totals.missingForMinOrder > 0 && (
              <p className="mb-3 rounded-xl bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-700 dark:text-amber-400">
                Минимальный заказ {formatPrice(order.minOrder, order.currency)}. Добавьте ещё на{' '}
                {formatPrice(totals.missingForMinOrder, order.currency)}
              </p>
            )}
            <Link to="/cart" tabIndex={-1}>
              <Button block size="lg">
                Оформить · {formatPrice(cart.subtotal, order.currency)}
              </Button>
            </Link>
          </div>
        </>
      )}
    </aside>
  );
}
