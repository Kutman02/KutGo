/** Короткий уникальный id для новых сущностей в админке. */
export function createId(prefix = ''): string {
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}${prefix ? '-' : ''}${Date.now().toString(36)}${random}`;
}

/** «Шаурма с курицей» → «shaurma-s-kuricey» (для читаемых id) */
export function slugify(text: string): string {
  const map: Record<string, string> = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y',
    к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
    х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
    ң: 'n', ө: 'o', ү: 'u',
  };
  return text
    .toLowerCase()
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}
