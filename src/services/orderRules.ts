/**
 * Правила оформления заказа: что мешает отправить заказ прямо сейчас.
 * Одна функция используется и в меню, и в корзине, и в форме,
 * чтобы клиент везде видел одинаковые и понятные причины.
 */
import { formatPrice } from '@/lib/format';
import type { OrderSettings } from '@/types/restaurant';
import type { CartTotals } from './pricing';
import type { OpenStatus } from './schedule';
import { normalizePhone } from './whatsapp';

export type OrderBlockerKind = 'closed' | 'minOrder' | 'noWhatsApp' | 'empty';

export interface OrderBlocker {
  kind: OrderBlockerKind;
  /** Подробное объяснение для клиента */
  message: string;
  /** Короткий текст для кнопки */
  short: string;
}

export interface OrderState {
  canOrder: boolean;
  /** Заведение закрыто, но предзаказы разрешены */
  isPreorder: boolean;
  blockers: OrderBlocker[];
}

interface OrderStateInput {
  status: OpenStatus;
  settings: OrderSettings;
  totals: CartTotals;
  whatsapp: string;
  itemsCount: number;
}

export function getOrderState({ status, settings, totals, whatsapp, itemsCount }: OrderStateInput): OrderState {
  const money = (n: number) => formatPrice(n, settings.currency);
  const blockers: OrderBlocker[] = [];

  if (itemsCount === 0) {
    blockers.push({ kind: 'empty', message: 'Корзина пуста', short: 'Корзина пуста' });
  }

  if (!status.isOpen && !settings.acceptWhenClosed) {
    blockers.push({
      kind: 'closed',
      message: `Сейчас мы закрыты и не принимаем заказы. ${status.label}.`,
      short: status.label,
    });
  }

  if (itemsCount > 0 && totals.missingForMinOrder > 0) {
    blockers.push({
      kind: 'minOrder',
      message: `Минимальная сумма заказа — ${money(settings.minOrder)} (без учёта доставки). Добавьте блюд ещё на ${money(totals.missingForMinOrder)}.`,
      short: `Добавьте ещё на ${money(totals.missingForMinOrder)}`,
    });
  }

  if (normalizePhone(whatsapp).length < 10) {
    blockers.push({
      kind: 'noWhatsApp',
      message: 'Онлайн-заказ временно недоступен: не указан номер WhatsApp заведения.',
      short: 'Заказ недоступен',
    });
  }

  return {
    canOrder: blockers.length === 0,
    isPreorder: !status.isOpen && settings.acceptWhenClosed,
    blockers,
  };
}
