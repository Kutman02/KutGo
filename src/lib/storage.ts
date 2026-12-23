/** Безопасная обёртка над localStorage (приватный режим, переполнение и т.п.). */
const PREFIX = 'kutgo:';

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* хранилище недоступно — молча игнорируем */
  }
}

/** Удаляет все данные сайта с устройства (корзина, данные клиента, согласие, тема). */
export function clearAllStorage(): void {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    /* хранилище недоступно — удалять нечего */
  }
}
