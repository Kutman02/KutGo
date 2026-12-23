import { useEffect } from 'react';
import { useRestaurant } from './useRestaurant';

/** Относительная яркость цвета (WCAG). */
function luminance(hex: string): number {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Применяет фирменный цвет заведения и выбирает для него читаемый цвет текста
 * (тёмный на светлых брендах вроде жёлтого, белый — на тёмных).
 */
export function useBrandTheme() {
  const { info } = useRestaurant();

  useEffect(() => {
    const root = document.documentElement;
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(info.brandColor)) {
      root.style.setProperty('--brand', info.brandColor);
      root.style.setProperty('--brand-ink', luminance(info.brandColor) > 0.18 ? '#15171c' : '#ffffff');
    }
    document.title = info.tagline ? `${info.name} — ${info.tagline}` : info.name;
  }, [info.brandColor, info.name, info.tagline]);
}
