import { useEffect, useState } from 'react';
import type { Product } from '@/types/restaurant';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { getProductPrice } from '@/services/restaurant';
import { formatPrice } from '@/lib/format';
import { Dialog } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { Segmented } from '@/components/ui/Segmented';
import { SmartImage } from '@/components/ui/SmartImage';

interface ProductDialogProps {
  product: Product | null;
  fallbackEmoji: string;
  onClose: () => void;
}

/** Карточка товара: выбор варианта, количества и добавление в корзину. */
export function ProductDialog({ product, fallbackEmoji, onClose }: ProductDialogProps) {
  const { order } = useRestaurant();
  const cart = useCart();
  const [variantId, setVariantId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setVariantId(product.variants[0]?.id ?? null);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const unitPrice = getProductPrice(product, variantId);

  const handleAdd = () => {
    cart.add(product.id, variantId, quantity);
    onClose();
  };

  return (
    <Dialog open onClose={onClose} title={product.name}>
      <div className="aspect-[4/3] w-full sm:aspect-[16/10]">
        <SmartImage src={product.image} alt={product.name} fallback={fallbackEmoji} displayWidth={560} loading="eager" className="h-full w-full object-cover text-7xl" />
      </div>

      <div className="flex flex-col gap-5 p-5 sm:p-6">
        <div>
          <h2 className="poster text-3xl">{product.name}</h2>
          {product.weight && <p className="mt-1 text-sm text-muted">{product.weight}</p>}
          {product.description && <p className="mt-3 leading-relaxed text-ink/80">{product.description}</p>}
        </div>

        {product.variants.length > 1 && (
          <Segmented
            value={variantId ?? ''}
            onChange={setVariantId}
            options={product.variants.map((v) => ({
              value: v.id,
              label: v.name,
              hint: formatPrice(v.price, order.currency),
            }))}
          />
        )}
      </div>

      <div className="sticky bottom-0 flex items-center gap-3 border-t border-line bg-surface p-4 pb-safe sm:px-6">
        {product.available ? (
          <>
            <QuantityStepper value={quantity} onChange={setQuantity} min={1} />
            <Button size="lg" block onClick={handleAdd}>
              Добавить за {formatPrice(unitPrice * quantity, order.currency)}
            </Button>
          </>
        ) : (
          <Button size="lg" block disabled variant="secondary">
            Временно нет в наличии
          </Button>
        )}
      </div>
    </Dialog>
  );
}
