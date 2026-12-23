import { useEffect } from 'react';
import { useRestaurant } from './useRestaurant';

/** Применяет фирменный цвет и название заведения к документу. */
export function useBrandTheme() {
  const { info } = useRestaurant();

  useEffect(() => {
    if (/^#[0-9a-f]{3,8}$/i.test(info.brandColor)) {
      document.documentElement.style.setProperty('--brand', info.brandColor);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', info.brandColor);
    }
    document.title = info.tagline ? `${info.name} — ${info.tagline}` : info.name;
  }, [info.brandColor, info.name, info.tagline]);
}
