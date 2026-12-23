import { useEffect, useState } from 'react';

/**
 * Возвращает id секции, которая сейчас в зоне видимости (для подсветки категорий).
 * Пересчёт — не чаще одного раза за кадр (requestAnimationFrame), слушатель пассивный,
 * поэтому прокрутка пальцем не тормозит.
 */
export function useScrollSpy(ids: string[], enabled = true): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);
  const key = ids.join('|');

  useEffect(() => {
    if (!enabled || ids.length === 0) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      // Категория активна, когда её заголовок поднялся выше ~40% экрана
      const line = Math.min(window.innerHeight * 0.4, 360);
      let current: string | null = ids[0] ?? null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - line <= 0) current = id;
        else break; // секции идут по порядку — дальше можно не смотреть
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = ids[ids.length - 1] ?? current;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);

  return active;
}
