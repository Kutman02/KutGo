import { Link } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { useOrderState } from '@/hooks/useOrderState';
import { formatPrice } from '@/lib/format';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { CartLineItem } from './CartLineItem';

/** Колонка заказа справа от меню (широкие экраны). */
export function CartSidePanel() {
  const cart = useCart();
  const { order } = useRestaurant();
  const { blockers } = useOrderState(order.deliveryEnabled ? 'delivery' : 'pickup');
  const minOrder = blockers.find((b) => b.kind === 'minOrder');

  return (
    <aside className="sticky top-6 mt-6 hidden max-h-[calc(100dvh-48px)] w-[340px] shrink-0 flex-col rounded-[28px] bg-surface p-5 xl:flex">
      <h2 className="text-xl font-extrabold">Ваш заказ</h2>

      {cart.isEmpty ? (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <div className="poster text-6xl text-line">0</div>
          <p className="mt-4 text-sm font-semibold">Пока ничего не выбрано</p>
          <p className="mt-1 text-[13px] text-muted">Нажмите «Добавить» у любого блюда</p>
        </div>
      ) : (
        <>
          <ul className="-mr-2 mt-2 flex-1 divide-y divide-line overflow-y-auto pr-2">
            {cart.lines.map((line) => (
              <CartLineItem key={line.key} line={line} compact />
            ))}
          </ul>
          <div className="mt-3 border-t border-line pt-4">
            {minOrder && <p className="mb-3 text-[13px] text-muted">{minOrder.message}</p>}
            <Link to="/cart" className={buttonClasses({ size: 'lg', block: true, className: 'justify-between!' })}>
              <span>Оформить заказ</span>
              <span>{formatPrice(cart.subtotal, order.currency)}</span>
            </Link>
          </div>
        </>
      )}
    </aside>
  );
}
