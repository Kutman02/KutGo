import { Copy } from 'lucide-react';
import type { AdminDraft } from '../useAdminDraft';
import { Button } from '@/components/ui/Button';
import { DAY_LABELS, DAY_ORDER, getOpenStatus } from '@/services/schedule';
import { cn } from '@/lib/cn';
import { AdminCard } from '../components/AdminCard';
import { Toggle } from '../components/Toggle';
import { Select } from '../components/Select';

const TIMEZONES = [
  'Asia/Bishkek',
  'Asia/Almaty',
  'Asia/Tashkent',
  'Asia/Dushanbe',
  'Europe/Moscow',
  'Asia/Novosibirsk',
  'Asia/Dubai',
  'Europe/Istanbul',
  'Europe/Berlin',
  'UTC',
];

const TIME_INPUT =
  'h-11 w-full rounded-xl border border-line bg-surface px-3 text-[15px] tabular-nums transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 disabled:opacity-40';

export function HoursSection({ draft, update }: AdminDraft) {
  if (!draft) return null;
  const { hours } = draft;
  const status = getOpenStatus(hours);
  const tzOptions = TIMEZONES.includes(hours.timezone) ? TIMEZONES : [hours.timezone, ...TIMEZONES];

  const indexOf = (day: string) => hours.schedule.findIndex((d) => d.day === day);

  const copyMondayToAll = () =>
    update((d) => {
      const mon = d.hours.schedule.find((x) => x.day === 'mon');
      if (!mon) return;
      d.hours.schedule.forEach((x) => {
        x.open = mon.open;
        x.close = mon.close;
        x.closed = mon.closed;
      });
    });

  return (
    <div className="flex flex-col gap-5">
      <AdminCard
        title="Часы работы"
        description="Если время закрытия меньше открытия (например 10:00–02:00), значит работаете после полуночи"
        actions={
          <Button size="sm" variant="secondary" icon={<Copy size={15} />} onClick={copyMondayToAll}>
            Как в понедельник
          </Button>
        }>
        <ul className="flex flex-col gap-2">
          {DAY_ORDER.map((day) => {
            const i = indexOf(day);
            const d = hours.schedule[i];
            if (!d) return null;
            return (
              <li
                key={day}
                className={cn(
                  'grid grid-cols-[1fr_auto] items-center gap-3 rounded-2xl p-3 sm:grid-cols-[150px_auto_1fr_1fr]',
                  d.closed ? 'bg-surface-2/40' : 'bg-surface-2/80',
                )}>
                <span className="font-semibold">{DAY_LABELS[day].full}</span>
                <div className="flex items-center gap-2">
                  <Toggle size="sm" checked={!d.closed} onChange={(on) => update((x) => void (x.hours.schedule[i].closed = !on))} />
                  <span className="w-16 text-xs text-muted">{d.closed ? 'Выходной' : 'Работаем'}</span>
                </div>
                <input
                  type="time"
                  aria-label={`${DAY_LABELS[day].full}: открытие`}
                  className={TIME_INPUT}
                  value={d.open}
                  disabled={d.closed}
                  onChange={(e) => update((x) => void (x.hours.schedule[i].open = e.target.value))}
                />
                <input
                  type="time"
                  aria-label={`${DAY_LABELS[day].full}: закрытие`}
                  className={TIME_INPUT}
                  value={d.close}
                  disabled={d.closed}
                  onChange={(e) => update((x) => void (x.hours.schedule[i].close = e.target.value))}
                />
              </li>
            );
          })}
        </ul>
      </AdminCard>

      <AdminCard title="Часовой пояс" description={`Сейчас по этому расписанию: ${status.isOpen ? '🟢' : '🟠'} ${status.label}`}>
        <div className="max-w-sm">
          <Select
            label="Часовой пояс заведения"
            value={hours.timezone}
            options={tzOptions.map((tz) => ({ value: tz, label: tz }))}
            onChange={(e) => update((d) => void (d.hours.timezone = e.target.value))}
          />
        </div>
      </AdminCard>
    </div>
  );
}
