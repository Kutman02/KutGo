import type { ReactNode } from 'react';
import { Clock, ExternalLink, Globe, Instagram, Link2, MapPin, Phone } from 'lucide-react';
import { useRestaurant } from '@/hooks/useRestaurant';
import { DAY_LABELS, DAY_ORDER, formatDaySchedule, getTodayKey } from '@/services/schedule';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import { cn } from '@/lib/cn';
import { SmartImage } from '@/components/ui/SmartImage';
import { OpenStatusBadge } from '@/components/layout/OpenStatusBadge';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';

function Card({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-3xl bg-surface p-5 shadow-soft ring-1 ring-line/60 sm:p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
        <span className="text-brand">{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function LinkRow({ href, icon, label, value }: { href: string; icon: ReactNode; label: string; value?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-2xl p-3 transition hover:bg-surface-2">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 group-hover:bg-surface">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold">{label}</span>
        {value && <span className="block truncate text-xs text-muted">{value}</span>}
      </span>
      <ExternalLink size={16} className="text-muted" />
    </a>
  );
}

export default function InfoPage() {
  const { info, contacts, hours } = useRestaurant();
  const today = getTodayKey(hours);
  const scheduleByDay = new Map(hours.schedule.map((d) => [d.day, d]));
  const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-4 sm:px-6 sm:pt-8 lg:px-8">
      <div className="flex items-center gap-4">
        <SmartImage src={info.logo} alt="" loading="eager" className="h-16 w-16 rounded-3xl object-cover text-3xl ring-1 ring-line" />
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">{info.name}</h1>
          <OpenStatusBadge className="mt-1.5" />
        </div>
      </div>
      {info.description && <p className="mt-5 max-w-2xl leading-relaxed text-ink/80">{info.description}</p>}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card title="Режим работы" icon={<Clock size={20} />}>
          <ul className="flex flex-col">
            {DAY_ORDER.map((day) => {
              const d = scheduleByDay.get(day);
              const isToday = day === today;
              return (
                <li
                  key={day}
                  className={cn(
                    'flex justify-between rounded-xl px-3 py-2 text-sm',
                    isToday && 'bg-brand/10 font-bold text-brand',
                  )}>
                  <span>
                    {DAY_LABELS[day].full}
                    {isToday && ' · сегодня'}
                  </span>
                  <span className={cn('tabular-nums', d?.closed && !isToday && 'text-muted')}>
                    {d ? formatDaySchedule(d) : '—'}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card title="Контакты и ссылки" icon={<Link2 size={20} />}>
          <div className="-m-3 flex flex-col">
            {contacts.whatsapp && (
              <LinkRow
                href={buildWhatsAppUrl(contacts.whatsapp, '')}
                icon={<WhatsAppIcon size={19} className="text-[#25D366]" />}
                label="Написать в WhatsApp"
                value={`+${contacts.whatsapp}`}
              />
            )}
            {contacts.phone && (
              <LinkRow
                href={`tel:${contacts.phone.replace(/[^\d+]/g, '')}`}
                icon={<Phone size={19} />}
                label="Позвонить"
                value={contacts.phone}
              />
            )}
            {(contacts.mapUrl || info.address) && (
              <LinkRow
                href={contacts.mapUrl || `https://maps.google.com/?q=${encodeURIComponent(`${info.city} ${info.address}`)}`}
                icon={<MapPin size={19} />}
                label="Мы на карте"
                value={[info.city, info.address].filter(Boolean).join(', ')}
              />
            )}
            {contacts.instagram && (
              <LinkRow href={contacts.instagram} icon={<Instagram size={19} />} label="Instagram" value={prettyUrl(contacts.instagram)} />
            )}
            {contacts.website && (
              <LinkRow href={contacts.website} icon={<Globe size={19} />} label="Сайт" value={prettyUrl(contacts.website)} />
            )}
            {contacts.links.map((link) => (
              <LinkRow key={link.id} href={link.url} icon={<Link2 size={19} />} label={link.label} value={prettyUrl(link.url)} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
