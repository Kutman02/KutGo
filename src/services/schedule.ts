/**
 * Расчёт режима работы с учётом таймзоны заведения.
 * Поддерживает работу после полуночи (например 10:00–02:00).
 */
import type { DayKey, DaySchedule, RestaurantHours } from '@/types/restaurant';

export const DAY_ORDER: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const DAY_LABELS: Record<DayKey, { short: string; full: string }> = {
  mon: { short: 'Пн', full: 'Понедельник' },
  tue: { short: 'Вт', full: 'Вторник' },
  wed: { short: 'Ср', full: 'Среда' },
  thu: { short: 'Чт', full: 'Четверг' },
  fri: { short: 'Пт', full: 'Пятница' },
  sat: { short: 'Сб', full: 'Суббота' },
  sun: { short: 'Вс', full: 'Воскресенье' },
};

const WEEKDAY_TO_KEY: Record<string, DayKey> = {
  Mon: 'mon', Tue: 'tue', Wed: 'wed', Thu: 'thu', Fri: 'fri', Sat: 'sat', Sun: 'sun',
};

function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** Текущий день недели и минуты от полуночи в таймзоне заведения. */
export function getZonedNow(timezone: string, date = new Date()): { day: DayKey; minutes: number } {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(date);
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    return {
      day: WEEKDAY_TO_KEY[get('weekday')] ?? 'mon',
      minutes: Number(get('hour')) * 60 + Number(get('minute')),
    };
  } catch {
    const day = DAY_ORDER[(date.getDay() + 6) % 7];
    return { day, minutes: date.getHours() * 60 + date.getMinutes() };
  }
}

function getDay(hours: RestaurantHours, day: DayKey): DaySchedule | undefined {
  return hours.schedule.find((d) => d.day === day);
}

function prevDay(day: DayKey): DayKey {
  return DAY_ORDER[(DAY_ORDER.indexOf(day) + 6) % 7];
}

export interface OpenStatus {
  isOpen: boolean;
  /** Короткий текст для бейджа: «Открыто до 23:00» / «Откроется в 10:00» */
  label: string;
}

export function getOpenStatus(hours: RestaurantHours, date = new Date()): OpenStatus {
  const { day, minutes } = getZonedNow(hours.timezone, date);
  const today = getDay(hours, day);
  const yesterday = getDay(hours, prevDay(day));

  // Хвост вчерашней смены после полуночи (например вчера 10:00–02:00, сейчас 01:00)
  if (yesterday && !yesterday.closed) {
    const yOpen = toMinutes(yesterday.open);
    const yClose = toMinutes(yesterday.close);
    if (yClose <= yOpen && minutes < yClose) {
      return { isOpen: true, label: `Открыто до ${yesterday.close}` };
    }
  }

  if (today && !today.closed) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    const overnight = close <= open;
    if (minutes >= open && (overnight || minutes < close)) {
      return { isOpen: true, label: `Открыто до ${today.close}` };
    }
    if (minutes < open) {
      return { isOpen: false, label: `Откроется в ${today.open}` };
    }
  }

  // Ищем ближайший рабочий день
  const startIndex = DAY_ORDER.indexOf(day);
  for (let i = 1; i <= 7; i++) {
    const key = DAY_ORDER[(startIndex + i) % 7];
    const next = getDay(hours, key);
    if (next && !next.closed) {
      const when = i === 1 ? 'завтра' : DAY_LABELS[key].short.toLowerCase();
      return { isOpen: false, label: `Откроется ${when} в ${next.open}` };
    }
  }
  return { isOpen: false, label: 'Временно закрыто' };
}

export function getTodayKey(hours: RestaurantHours): DayKey {
  return getZonedNow(hours.timezone).day;
}

export function formatDaySchedule(d: DaySchedule): string {
  return d.closed ? 'Выходной' : `${d.open} – ${d.close}`;
}
