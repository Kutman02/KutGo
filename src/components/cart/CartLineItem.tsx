import type { CartLine } from '@/hooks/useCart';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { formatPrice } from '@/lib/format';
import { SmartImage } from '@/components/ui/SmartImage';
import { QuantityStepper } from '@/components/ui/QuantityStepper';

export function CartLineItem({ line, compact = false }: { line: CartLine; compact?: boolean }) {
  const { order, categories } = useRestaurant();
  const cart = useCart();
  const emoji = categories.find((c) => c.id === line.product.categoryId)?.emoji ?? '🍽️';

  return (
    <li className="flex items-center gap-3 py-3">
      <SmartImage
        src={line.product.image}
        alt={line.product.name}
        fallback={emoji}
        className={compact ? 'h-14 w-14 shrink-0 rounded-xl object-cover text-2xl' : 'h-16 w-16 shrink-0 rounded-2xl object-cover text-2xl sm:h-20 sm:w-20'}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold sm:text-[15px]">{line.product.name}</p>
        {line.variant && <p className="text-xs text-muted">{line.variant.name}</p>}
        <p className="mt-0.5 text-sm font-extrabold">{formatPrice(line.lineTotal, order.currency)}</p>
      </div>
      <QuantityStepper size="sm" value={line.quantity} onChange={(q) => cart.setQuantity(line.key, q)} />
    </li>
  );
}
