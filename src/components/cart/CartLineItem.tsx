import type { CartLine } from '@/hooks/useCart';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';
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
        alt=""
        fallback={emoji}
        displayWidth={72}
        className={cn('shrink-0 rounded-[14px] object-cover text-2xl', compact ? 'h-12 w-12' : 'h-16 w-16')}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-bold leading-tight">{line.product.name}</p>
        <p className="mt-0.5 text-[13px] text-muted">
          {line.variant ? `${line.variant.name}, ` : ''}
          {formatPrice(line.lineTotal, order.currency)}
        </p>
      </div>
      <QuantityStepper size="sm" value={line.quantity} onChange={(q) => cart.setQuantity(line.key, q)} />
    </li>
  );
}
