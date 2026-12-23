import { Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { formatPrice, plural } from '@/lib/format';

/** Плавающая кнопка корзины внизу экрана (мобильные и планшеты). */
export function MobileCartBar() {
  const { count, subtotal, isEmpty } = useCart();
  const { order } = useRestaurant();
  if (isEmpty) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-safe lg:hidden">
      <Link
        to="/cart"
        className="pointer-events-auto mx-auto flex h-14 max-w-xl animate-slide-up items-center gap-3 rounded-2xl bg-brand px-4 text-white shadow-lift transition active:scale-[0.98]">
        <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
          <ShoppingBag size={18} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[15px] font-bold">Корзина</span>
          <span className="text-xs text-white/80">
            {count} {plural(count, ['товар', 'товара', 'товаров'])}
          </span>
        </span>
        <span className="ml-auto flex items-center gap-1 text-base font-bold">
          {formatPrice(subtotal, order.currency)}
          <ChevronRight size={18} />
        </span>
      </Link>
    </div>
  );
}
