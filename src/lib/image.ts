/**
 * Подбирает размер картинки под место, где она показывается.
 * Для Unsplash меняем параметр w (сервис сам отдаёт уменьшенную копию),
 * остальные ссылки и локальные файлы возвращаем как есть.
 */
export function sizedImage(src: string, width: number): string {
  if (!src) return src;
  try {
    const url = new URL(src, window.location.origin);
    if (url.hostname === 'images.unsplash.com') {
      // Учитываем плотность экрана, но не больше 2x — разницы глаз не заметит
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      url.searchParams.set('w', String(Math.round(width * dpr)));
      url.searchParams.set('q', '70');
      url.searchParams.set('auto', 'format');
      url.searchParams.set('fit', 'crop');
      return url.toString();
    }
  } catch {
    /* некорректная ссылка — отдаём как есть */
  }
  return src;
}
