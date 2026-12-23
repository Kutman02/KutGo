import type { ReactNode } from 'react';
import { Clock, MapPin, Bike, Wallet } from 'lucide-react';
import { useRestaurant } from '@/hooks/useRestaurant';
import { formatPrice } from '@/lib/format';
import { SmartImage } from '@/components/ui/SmartImage';
import { OpenStatusBadge } from '@/components/layout/OpenStatusBadge';

export function RestaurantHero() {
  const { info, order, contacts } = useRestaurant();

  const facts = [
    order.deliveryEnabled && order.deliveryTime && { icon: <Clock size={15} />, text: order.deliveryTime },
    order.deliveryEnabled && {
      icon: <Bike size={15} />,
      text:
        order.deliveryFee === 0
          ? 'Бесплатная доставка'
          : order.freeDeliveryFrom > 0
            ? `Доставка бесплатно от ${formatPrice(order.freeDeliveryFrom, order.currency)}`
            : `Доставка ${formatPrice(order.deliveryFee, order.currency)}`,
    },
    order.minOrder > 0 && { icon: <Wallet size={15} />, text: `Заказ от ${formatPrice(order.minOrder, order.currency)}` },
  ].filter(Boolean) as { icon: ReactNode; text: string }[];

  return (
    <section className="relative">
      <div className="relative h-44 overflow-hidden rounded-[28px] sm:h-60 lg:h-72">
        <SmartImage src={info.coverImage} alt={info.name} loading="eager" className="h-full w-full object-cover" fallback="🍕" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 hidden p-8 text-white sm:block">
          <h1 className="max-w-2xl text-3xl font-semibold leading-tight lg:text-4xl">{info.name}</h1>
          <p className="mt-2 max-w-xl text-white/85">{info.tagline}</p>
        </div>
      </div>

      <div className="relative -mt-10 mx-3 rounded-3xl border border-line bg-surface p-4 shadow-soft sm:mx-0 sm:mt-4 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none">
        <div className="sm:hidden">
          <h1 className="text-2xl font-semibold leading-tight">{info.name}</h1>
          <p className="mt-1 text-sm text-muted">{info.tagline}</p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-0">
          <OpenStatusBadge />
          {facts.map((f) => (
            <span
              key={f.text}
              className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-ink/80">
              {f.icon}
              {f.text}
            </span>
          ))}
          {info.address && (
            <a
              href={contacts.mapUrl || undefined}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-ink/80 transition hover:text-brand">
              <MapPin size={15} />
              {info.address}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
