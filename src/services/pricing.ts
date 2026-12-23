/** Расчёт итогов корзины: сумма, доставка, минимальный заказ. */
import type { OrderSettings } from '@/types/restaurant';

export type FulfillmentType = 'delivery' | 'pickup';

export interface CartTotals {
  subtotal: number;
  deliveryFee: number;
  total: number;
  /** Сколько не хватает до минимального заказа (0 — хватает) */
  missingForMinOrder: number;
  /** Сколько не хватает до бесплатной доставки (0 — уже бесплатно или не применимо) */
  missingForFreeDelivery: number;
}

export function calcTotals(subtotal: number, settings: OrderSettings, type: FulfillmentType): CartTotals {
  const isDelivery = type === 'delivery';
  const freeApplies = settings.freeDeliveryFrom > 0 && subtotal >= settings.freeDeliveryFrom;
  const deliveryFee = isDelivery && subtotal > 0 && !freeApplies ? settings.deliveryFee : 0;

  return {
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    missingForMinOrder: Math.max(0, settings.minOrder - subtotal),
    missingForFreeDelivery:
      isDelivery && settings.freeDeliveryFrom > 0 && settings.deliveryFee > 0
        ? Math.max(0, settings.freeDeliveryFrom - subtotal)
        : 0,
  };
}
