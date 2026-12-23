import type { RestaurantConfig } from '@/types/restaurant';
import { normalizePhone } from '@/services/whatsapp';

/** Проверка данных перед сохранением. Возвращает список проблем (пустой — всё ок). */
export function validateConfig(c: RestaurantConfig): string[] {
  const issues: string[] = [];
  const time = /^([01]\d|2[0-3]):[0-5]\d$/;

  if (!c.info.name.trim()) issues.push('Заведение: укажите название');
  const wa = normalizePhone(c.contacts.whatsapp);
  if (wa.length < 10 || wa.length > 15) issues.push('Контакты: номер WhatsApp должен содержать 10–15 цифр с кодом страны');
  if (!c.order.deliveryEnabled && !c.order.pickupEnabled) issues.push('Заказ: включите доставку или самовывоз');

  c.hours.schedule.forEach((d) => {
    if (!d.closed && (!time.test(d.open) || !time.test(d.close))) issues.push(`Часы работы: неверное время (${d.day})`);
  });

  const categoryIds = new Set<string>();
  c.categories.forEach((cat, i) => {
    if (!cat.name.trim()) issues.push(`Категории: у категории №${i + 1} нет названия`);
    if (categoryIds.has(cat.id)) issues.push(`Категории: повторяется id «${cat.id}»`);
    categoryIds.add(cat.id);
  });

  const productIds = new Set<string>();
  c.products.forEach((p) => {
    const label = p.name.trim() || p.id;
    if (!p.name.trim()) issues.push(`Товар «${p.id}»: нет названия`);
    if (!categoryIds.has(p.categoryId)) issues.push(`Товар «${label}»: не выбрана категория`);
    if (productIds.has(p.id)) issues.push(`Товар «${label}»: повторяется id`);
    productIds.add(p.id);
    if (p.variants.length === 0 && !(p.price > 0)) issues.push(`Товар «${label}»: укажите цену`);
    p.variants.forEach((v) => {
      if (!v.name.trim() || !(v.price > 0)) issues.push(`Товар «${label}»: у варианта нет названия или цены`);
    });
  });

  return issues;
}
