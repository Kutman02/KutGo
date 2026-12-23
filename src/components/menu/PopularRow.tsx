import type { Product } from '@/types/restaurant';
import { useRestaurant } from '@/hooks/useRestaurant';
import { getMinPrice } from '@/services/restaurant';
import { formatPrice } from '@/lib/format';
import { SmartImage } from '@/components/ui/SmartImage';

interface PopularRowProps {
  products: Product[];
  onOpen: (product: Product) => void;
}

/** Горизонтальная лента хитов. */
export function PopularRow({ products, onOpen }: PopularRowProps) {
  const { order, categories } = useRestaurant();
  if (products.length === 0) return null;
  const emojiOf = (p: Product) => categories.find((c) => c.id === p.categoryId)?.emoji ?? '🍽️';

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold sm:text-xl">🔥 Часто заказывают</h2>
      <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
        {products.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpen(p)}
            className="flex w-64 shrink-0 snap-start items-center gap-3 rounded-2xl bg-surface p-2 pr-4 text-left shadow-soft ring-1 ring-line/60 transition hover:shadow-lift">
            <SmartImage src={p.image} alt={p.name} fallback={emojiOf(p)} className="h-16 w-16 shrink-0 rounded-xl object-cover text-2xl" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold">{p.name}</span>
              <span className="text-sm font-semibold text-brand">{formatPrice(getMinPrice(p), order.currency)}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
