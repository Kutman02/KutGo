import { calcTotals, type FulfillmentType } from '@/services/pricing';
import { getOrderState } from '@/services/orderRules';
import { useCart } from './useCart';
import { useOpenStatus } from './useOpenStatus';
import { useRestaurant } from './useRestaurant';

/** Итоги корзины + можно ли оформить заказ прямо сейчас. */
export function useOrderState(fulfillment: FulfillmentType) {
  const { order, contacts } = useRestaurant();
  const cart = useCart();
  const status = useOpenStatus();
  const totals = calcTotals(cart.subtotal, order, fulfillment);
  const state = getOrderState({
    status,
    settings: order,
    totals,
    whatsapp: contacts.whatsapp,
    itemsCount: cart.count,
  });
  return { ...state, totals, status };
}
