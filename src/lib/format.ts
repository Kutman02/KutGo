const numberFormatter = new Intl.NumberFormat('ru-RU');

/** 1250 → «1 250 сом» */
export function formatPrice(value: number, currency: string): string {
  return `${numberFormatter.format(Math.round(value))} ${currency}`.trim();
}

/** Русская плюрализация: plural(3, ['товар', 'товара', 'товаров']) → «товара» */
export function plural(n: number, forms: [string, string, string]): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}
