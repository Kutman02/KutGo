import { VenueIdentity } from '@/components/layout/VenueIdentity';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { useRestaurant } from '@/hooks/useRestaurant';
import { formatPrice } from '@/lib/format';

/** Верх экрана меню на телефоне (на ПК эту роль играет боковая панель). */
export function VenueHeader() {
  const { order } = useRestaurant();
  const money = (n: number) => formatPrice(n, order.currency);

  // Одна короткая строка вместо ряда «таблеток»
  const summary = [
    order.deliveryEnabled && order.deliveryTime && `Доставка ${order.deliveryTime}`,
    order.deliveryEnabled && (order.deliveryFee > 0 ? money(order.deliveryFee) : 'бесплатно'),
    order.minOrder > 0 && `заказ от ${money(order.minOrder)}`,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <header className="pb-1 pt-4 lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <VenueIdentity />
        <ThemeToggle />
      </div>
      {summary && <p className="mt-3 text-[13px] text-muted">{summary}</p>}
    </header>
  );
}
