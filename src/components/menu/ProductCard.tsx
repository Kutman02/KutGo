import { memo } from 'react';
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

/**
 * Товар. На телефоне — строка списка (текст слева, фото справа),
 * на широких экранах — плитка (фото сверху).
 */
export const ProductCard = memo(function ProductCard({ product, fallbackEmoji, onOpen }: ProductCardProps) {
  const { order } = useRestaurant();
  const cart = useCart();
  const hasVariants = product.variants.length > 0;
  const simpleLine = !hasVariants ? cart.lines.find((l) => l.productId === product.id) : undefined;
  const inCartCount = cart.quantityOf(product.id);
  const price = getMinPrice(product);

  return (
    <article className="flex cursor-pointer items-start gap-4 py-4 sm:flex-col sm:gap-3 sm:py-0" onClick={() => onOpen(product)}>
      <div className="relative order-last h-[104px] w-[104px] shrink-0 sm:order-first sm:aspect-[4/3] sm:h-auto sm:w-full">
        <SmartImage
          src={product.image}
          alt={product.name}
          fallback={fallbackEmoji}
          displayWidth={240}
          className={cn(
            'absolute inset-0 h-full w-full rounded-[18px] object-cover text-4xl sm:rounded-[22px]',
            !product.available && 'grayscale',
          )}
        />

        {product.available && (
          <div className="absolute -bottom-1.5 -right-1.5 sm:bottom-2.5 sm:right-2.5">
            {simpleLine ? (
              <QuantityStepper size="sm" tone="brand" value={simpleLine.quantity} onChange={(q) => cart.setQuantity(simpleLine.key, q)} />
            ) : (
              <button
                type="button"
                aria-label={hasVariants ? `Выбрать ${product.name}` : `Добавить ${product.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (hasVariants) onOpen(product);
                  else cart.add(product.id, null);
                }}
                className="relative flex h-9 min-w-9 items-center justify-center rounded-full bg-brand px-2 text-sm font-extrabold text-brand-ink ring-4 ring-surface active:scale-90 sm:ring-0">
                {inCartCount > 0 ? inCartCount : <Plus size={18} strokeWidth={3} />}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 sm:w-full">
        <h3 className="text-base font-bold leading-snug">
          {product.name}
          {product.popular && product.available && (
            <span className="ml-1.5 align-middle text-xs font-semibold text-brand-text">хит</span>
          )}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted">{product.description}</p>
        <p className="mt-2 text-[15px] font-extrabold">
          {hasVariants && product.variants.length > 1 && <span className="font-semibold text-muted">от </span>}
          {formatPrice(price, order.currency)}
          {product.weight && <span className="ml-2 text-xs font-medium text-muted">{product.weight}</span>}
          {!product.available && <span className="ml-2 text-xs font-semibold text-red-500">нет в наличии</span>}
        </p>
      </div>
    </article>
  );
});
