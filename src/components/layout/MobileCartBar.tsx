import { Link, useLocation } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { formatPrice, plural } from '@/lib/format';

/**
 * Плавающая кнопка корзины над вкладками (телефон) / внизу контента (ПК без боковой корзины).
 */
export function MobileCartBar() {
  const { count, subtotal, isEmpty } = useCart();
  const { order } = useRestaurant();
  const { pathname } = useLocation();
  if (isEmpty || pathname !== '/') return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom)+0.75rem)] z-40 px-4 lg:bottom-6 lg:left-[272px] xl:hidden">
      <Link
        to="/cart"
        className="pointer-events-auto mx-auto flex h-14 max-w-md items-center gap-3 rounded-full bg-brand pl-2 pr-5 text-brand-ink shadow-float transition active:scale-[0.98]">
        <span key={count} className="flex h-10 min-w-10 animate-bump items-center justify-center rounded-full bg-brand-ink px-2 text-sm font-extrabold text-brand">
          {count}
        </span>
        <span className="text-[15px] font-bold">
          {plural(count, ['товар', 'товара', 'товаров'])} в корзине
        </span>
        <span className="ml-auto text-[15px] font-extrabold">{formatPrice(subtotal, order.currency)}</span>
      </Link>
    </div>
  );
}
