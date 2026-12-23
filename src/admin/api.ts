/** Клиент к dev-API (см. vite/adminApiPlugin.ts). Работает только при `npm run dev`. */
import type { RestaurantConfig } from '@/types/restaurant';

async function handle<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `Ошибка ${res.status}`);
  return data as T;
}

export async function loadRestaurant(): Promise<RestaurantConfig> {
  return handle(await fetch('/__admin/restaurant', { cache: 'no-store' }));
}

export async function saveRestaurant(config: RestaurantConfig): Promise<{ savedAt: string }> {
  return handle(
    await fetch('/__admin/restaurant', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    }),
  );
}

/** Загружает картинку в public/images/uploads и возвращает её публичный путь. */
export async function uploadImage(file: File): Promise<string> {
  const { url } = await handle<{ url: string }>(
    await fetch('/__admin/upload', {
      method: 'POST',
      headers: { 'X-File-Name': encodeURIComponent(file.name) },
      body: file,
    }),
  );
  return url;
}
