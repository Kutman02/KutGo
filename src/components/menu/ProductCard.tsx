import { Plus } from 'lucide-react';
import type { Product } from '@/types/restaurant';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { getMinPrice } from '@/services/restaurant';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';
import { SmartImage } from '@/components/ui/SmartImage';
import { QuantityStepper } from '@/components/ui/QuantityStepper';

interface ProductCardProps {
  product: Product;
  fallbackEmoji: string;
  onOpen: (product: Product) => void;
}

export function ProductCard({ product, fallbackEmoji, onOpen }: ProductCardProps) {
  const { order } = useRestaurant();
  const cart = useCart();
  const hasVariants = product.variants.length > 0;
  const simpleLine = !hasVariants ? cart.lines.find((l) => l.productId === product.id) : undefined;
  const inCartCount = cart.quantityOf(product.id);
  const price = getMinPrice(product);

  return (
    <article
      className={cn(
        'group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-surface p-2 shadow-soft ring-1 ring-line/60 transition',
        'hover:-translate-y-0.5 hover:shadow-lift',
        !product.available && 'opacity-60',
      )}
      onClick={() => onOpen(product)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
        <SmartImage
          src={product.image}
          alt={product.name}
          fallback={fallbackEmoji}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex gap-1">
          {product.popular && product.available && (
            <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">Хит</span>
          )}
          {!product.available && (
            <span className="rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-bold text-white">Нет в наличии</span>
          )}
        </div>
        {inCartCount > 0 && (
          <span className="absolute right-2 top-2 flex h-7 min-w-7 animate-pop items-center justify-center rounded-full bg-ink px-2 text-xs font-bold text-canvas">
            {inCartCount}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-2.5 sm:px-2">
        <h3 className="font-sans text-[15px] font-bold leading-snug sm:text-base">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted sm:text-[13px]">{product.description}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="min-w-0 leading-tight">
            <p className="text-[15px] font-extrabold sm:text-base">
              {hasVariants && product.variants.length > 1 && <span className="text-xs font-semibold text-muted">от </span>}
              {formatPrice(price, order.currency)}
            </p>
            {product.weight && <p className="text-[11px] text-muted">{product.weight}</p>}
          </div>

          {product.available &&
            (simpleLine ? (
              <QuantityStepper size="sm" value={simpleLine.quantity} onChange={(q) => cart.setQuantity(simpleLine.key, q)} />
            ) : (
              <button
                type="button"
                aria-label={hasVariants ? `Выбрать ${product.name}` : `Добавить ${product.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (hasVariants) onOpen(product);
                  else cart.add(product.id, null);
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink transition group-hover:bg-brand group-hover:text-white active:scale-90 sm:h-10 sm:w-10">
                <Plus size={19} strokeWidth={2.5} />
              </button>
            ))}
        </div>
      </div>
    </article>
  );
}
