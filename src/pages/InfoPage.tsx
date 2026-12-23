import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, FileText, Globe, Instagram, Link2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useRestaurant } from '@/hooks/useRestaurant';
import { DAY_LABELS, DAY_ORDER, formatDaySchedule, getTodayKey } from '@/services/schedule';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import { cn } from '@/lib/cn';
import { SmartImage } from '@/components/ui/SmartImage';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { OpenStatusBadge } from '@/components/layout/OpenStatusBadge';
import { DeliveryFacts } from '@/components/layout/DeliveryFacts';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { PRIVACY_PATH, TERMS_PATH } from '@/content/legal/paths';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 px-1 text-sm font-bold text-muted">{title}</h2>
      <div className="overflow-hidden rounded-[24px] bg-surface">{children}</div>
    </section>
  );
}

function LinkRow({ href, icon, label, value }: { href: string; icon: ReactNode; label: string; value?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-3 border-b border-line px-4 py-3 transition last:border-0 hover:bg-surface-2">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-surface-2">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold">{label}</span>
        {value && <span className="block truncate text-[13px] text-muted">{value}</span>}
      </span>
      <ChevronRight size={18} className="text-muted" />
    </a>
  );
}

function DocRow({ to, icon, label }: { to: string; icon: ReactNode; label: string }) {
  return (
    <Link to={to} className="flex items-center gap-3 border-b border-line px-4 py-3 transition last:border-0 hover:bg-surface-2">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-surface-2">{icon}</span>
      <span className="min-w-0 flex-1 text-[15px] font-bold">{label}</span>
      <ChevronRight size={18} className="text-muted" />
    </Link>
  );
}

export default function InfoPage() {
  const { info, contacts, hours, legal } = useRestaurant();
  const requisites = [legal.operatorName, legal.taxId && `ИНН ${legal.taxId}`, legal.legalAddress]
    .map((s) => s.trim())
    .filter(Boolean);
  const today = getTodayKey(hours);
  const scheduleByDay = new Map(hours.schedule.map((d) => [d.day, d]));
  const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
      <ScreenHeader title="О заведении" actions={<span className="lg:hidden"><ThemeToggle /></span>} />

      {/* Карточка заведения */}
      <div className="relative overflow-hidden rounded-[28px] bg-surface">
        <SmartImage src={info.coverImage} alt="" loading="eager" displayWidth={960} className="h-36 w-full object-cover sm:h-52" fallback="🍽️" />
        <div className="px-5 pb-5">
          <SmartImage
            src={info.logo}
            alt=""
            loading="eager"
            className="-mt-9 h-[72px] w-[72px] rounded-[20px] object-cover text-3xl ring-4 ring-surface"
          />
          <h2 className="poster mt-3 text-4xl">{info.name}</h2>
          <OpenStatusBadge compact className="mt-2" />
          {info.description && <p className="mt-4 max-w-prose leading-relaxed text-ink/80">{info.description}</p>}
          <div className="mt-5">
            <DeliveryFacts layout="column" />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Group title="Связаться">
          {contacts.whatsapp && (
            <LinkRow
              href={buildWhatsAppUrl(contacts.whatsapp, '')}
              icon={<WhatsAppIcon size={19} className="text-[#25D366]" />}
              label="WhatsApp"
              value={`+${contacts.whatsapp}`}
            />
          )}
          {contacts.phone && (
            <LinkRow href={`tel:${contacts.phone.replace(/[^\d+]/g, '')}`} icon={<Phone size={19} />} label="Позвонить" value={contacts.phone} />
          )}
          {(contacts.mapUrl || info.address) && (
            <LinkRow
              href={contacts.mapUrl || `https://maps.google.com/?q=${encodeURIComponent(`${info.city} ${info.address}`)}`}
              icon={<MapPin size={19} />}
              label="Как добраться"
              value={[info.city, info.address].filter(Boolean).join(', ')}
            />
          )}
          {contacts.instagram && (
            <LinkRow href={contacts.instagram} icon={<Instagram size={19} />} label="Instagram" value={prettyUrl(contacts.instagram)} />
          )}
          {contacts.website && <LinkRow href={contacts.website} icon={<Globe size={19} />} label="Сайт" value={prettyUrl(contacts.website)} />}
          {contacts.links.map((link) => (
            <LinkRow key={link.id} href={link.url} icon={<Link2 size={19} />} label={link.label} value={prettyUrl(link.url)} />
          ))}
        </Group>

        <Group title="Часы работы">
          <ul className="px-2 py-2">
            {DAY_ORDER.map((day) => {
              const d = scheduleByDay.get(day);
              const isToday = day === today;
              return (
                <li
                  key={day}
                  className={cn(
                    'flex justify-between rounded-[14px] px-3 py-2.5 text-[15px]',
                    isToday ? 'bg-brand font-bold text-brand-ink' : d?.closed ? 'text-muted' : '',
                  )}>
                  <span>
                    {DAY_LABELS[day].full}
                    {isToday && ', сегодня'}
                  </span>
                  <span className="tabular-nums">{d ? formatDaySchedule(d) : '—'}</span>
                </li>
              );
            })}
          </ul>
        </Group>

        <Group title="Документы">
          <DocRow to={TERMS_PATH} icon={<FileText size={19} />} label="Условия заказа" />
          <DocRow to={PRIVACY_PATH} icon={<ShieldCheck size={19} />} label="Политика конфиденциальности" />
        </Group>
        {requisites.length > 0 && (
          <Group title="Продавец">
            <p className="px-4 py-3 text-[15px] leading-relaxed">{requisites.join(', ')}</p>
          </Group>
        )}
      </div>
    </div>
  );
}
