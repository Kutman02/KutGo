/**
 * Формирование заказа для WhatsApp.
 * Клиент нажимает «Заказать» → открывается WhatsApp с готовым текстом →
 * клиент нажимает «Отправить» → заказ приходит заведению.
 */
import { formatPrice } from '@/lib/format';
import type { CartTotals, FulfillmentType } from './pricing';

export interface OrderLine {
  name: string;
  variantName?: string;
  quantity: number;
  unitPrice: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  comment: string;
  /** Ссылка на геолокацию клиента (если он поделился) */
  locationUrl: string;
}

export interface OrderMessageInput {
  restaurantName: string;
  currency: string;
  fulfillment: FulfillmentType;
  customer: CustomerDetails;
  lines: OrderLine[];
  totals: CartTotals;
  isPreorder: boolean;
}

/** Оставляет только цифры: «+996 (774) 52-26-40» → «996774522640» */
export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function buildOrderMessage(input: OrderMessageInput): string {
  const { customer, lines, totals, currency } = input;
  const money = (n: number) => formatPrice(n, currency);
  const out: string[] = [];

  out.push(`🛒 *Новый заказ — ${input.restaurantName}*`);
  if (input.isPreorder) out.push('⏰ _Предзаказ (оформлен в нерабочее время)_');
  out.push('');

  out.push(`👤 *Имя:* ${customer.name.trim()}`);
  if (customer.phone.trim()) out.push(`📞 *Телефон:* ${customer.phone.trim()}`);
  out.push(`🚚 *Получение:* ${input.fulfillment === 'delivery' ? 'Доставка' : 'Самовывоз'}`);
  if (input.fulfillment === 'delivery') {
    out.push(`🏠 *Адрес:* ${customer.address.trim()}`);
    if (customer.locationUrl) out.push(`📍 *Геолокация:* ${customer.locationUrl}`);
  }
  out.push('');

  out.push('*Заказ:*');
  lines.forEach((line, i) => {
    const name = line.variantName ? `${line.name} (${line.variantName})` : line.name;
    out.push(`${i + 1}. ${name} × ${line.quantity} — ${money(line.unitPrice * line.quantity)}`);
  });
  out.push('');

  if (input.fulfillment === 'delivery') {
    out.push(`Сумма: ${money(totals.subtotal)}`);
    out.push(`Доставка: ${totals.deliveryFee > 0 ? money(totals.deliveryFee) : 'бесплатно'}`);
  }
  out.push(`💰 *Итого: ${money(totals.total)}*`);

  if (customer.comment.trim()) {
    out.push('');
    out.push(`💬 *Комментарий:* ${customer.comment.trim()}`);
  }

  return out.join('\n');
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  return `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(text)}`;
}

export function buildMapsUrl(lat: number, lng: number): string {
  return `https://maps.google.com/?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
}
