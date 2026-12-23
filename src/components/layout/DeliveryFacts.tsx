import type { ReactNode } from 'react';
import { Bike, Clock, Gift, Wallet } from 'lucide-react';
import { useRestaurant } from '@/hooks/useRestaurant';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';

/** Условия доставки: время, стоимость, минимальный заказ. */
export function DeliveryFacts({ layout = 'row' }: { layout?: 'row' | 'column' }) {
  const { order } = useRestaurant();
  const money = (n: number) => formatPrice(n, order.currency);

  const facts = [
    order.deliveryEnabled && order.deliveryTime && { icon: <Clock size={15} />, text: order.deliveryTime },
    order.deliveryEnabled && {
      icon: <Bike size={15} />,
      text: order.deliveryFee === 0 ? 'Доставка бесплатно' : `Доставка ${money(order.deliveryFee)}`,
    },
    order.deliveryEnabled &&
      order.deliveryFee > 0 &&
      order.freeDeliveryFrom > 0 && { icon: <Gift size={15} />, text: `Бесплатно от ${money(order.freeDeliveryFrom)}` },
    !order.deliveryEnabled && order.pickupEnabled && { icon: <Bike size={15} />, text: 'Только самовывоз' },
    order.minOrder > 0 && { icon: <Wallet size={15} />, text: `Заказ от ${money(order.minOrder)}` },
  ].filter(Boolean) as { icon: ReactNode; text: string }[];

  return (
    <ul
      className={cn(
        layout === 'row' ? 'no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4' : 'flex flex-col gap-2.5',
      )}>
      {facts.map((f) => (
        <li
          key={f.text}
          className={cn(
            'flex shrink-0 items-center gap-2 text-[13px] font-medium',
            layout === 'row' ? 'rounded-full bg-surface px-3 py-1.5' : 'text-muted',
          )}>
          <span className="text-muted">{f.icon}</span>
          {f.text}
        </li>
      ))}
    </ul>
  );
}
