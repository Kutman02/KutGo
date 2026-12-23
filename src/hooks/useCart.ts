import { useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addItem, clearCart, removeItem, setQuantity, type CartItem } from '@/store/cartSlice';
import { findVariant, getProductPrice } from '@/services/restaurant';
import type { Product, ProductVariant } from '@/types/restaurant';
import { useRestaurant } from './useRestaurant';

export interface CartLine extends CartItem {
  product: Product;
  variant: ProductVariant | null;
  unitPrice: number;
  lineTotal: number;
}

/** Корзина, «склеенная» с актуальными данными меню. */
export function useCart() {
  const { products } = useRestaurant();
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();

  const lines = useMemo<CartLine[]>(() => {
    const byId = new Map(products.map((p) => [p.id, p]));
    return items.flatMap((item) => {
      const product = byId.get(item.productId);
      // Товар удалён из меню или снят с продажи — не показываем
      if (!product || !product.available) return [];
      const variant = findVariant(product, item.variantId);
      if (product.variants.length > 0 && !variant) return [];
      const unitPrice = getProductPrice(product, item.variantId);
      return [{ ...item, product, variant, unitPrice, lineTotal: unitPrice * item.quantity }];
    });
  }, [items, products]);

  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);

  return {
    lines,
    subtotal,
    count,
    isEmpty: lines.length === 0,
    add: (productId: string, variantId: string | null, quantity = 1) =>
      dispatch(addItem({ productId, variantId, quantity })),
    setQuantity: (key: string, quantity: number) => dispatch(setQuantity({ key, quantity })),
    remove: (key: string) => dispatch(removeItem(key)),
    clear: () => dispatch(clearCart()),
    /** Сколько штук товара (во всех вариантах) уже в корзине */
    quantityOf: (productId: string) =>
      lines.filter((l) => l.productId === productId).reduce((s, l) => s + l.quantity, 0),
  };
}
