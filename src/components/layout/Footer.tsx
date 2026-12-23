import type { ReactNode } from 'react';
import { Instagram, Globe, MapPin, Phone } from 'lucide-react';
import { useRestaurant } from '@/hooks/useRestaurant';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { buildWhatsAppUrl } from '@/services/whatsapp';

export function Footer() {
  const { info, contacts } = useRestaurant();
  const year = new Date().getFullYear();

  const links = [
    contacts.whatsapp && { href: buildWhatsAppUrl(contacts.whatsapp, ''), label: 'WhatsApp', icon: <WhatsAppIcon size={16} /> },
    contacts.phone && { href: `tel:${contacts.phone.replace(/[^\d+]/g, '')}`, label: contacts.phone, icon: <Phone size={16} /> },
    contacts.instagram && { href: contacts.instagram, label: 'Instagram', icon: <Instagram size={16} /> },
    contacts.mapUrl && { href: contacts.mapUrl, label: 'На карте', icon: <MapPin size={16} /> },
    contacts.website && { href: contacts.website, label: 'Сайт', icon: <Globe size={16} /> },
  ].filter(Boolean) as { href: string; label: string; icon: ReactNode }[];

  return (
    <footer className="mt-16 border-t border-line bg-surface pb-28 pt-10 md:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold">{info.name}</p>
          <p className="mt-1 text-sm text-muted">
            {[info.city, info.address].filter(Boolean).join(', ')}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3.5 py-2 text-sm font-semibold transition hover:bg-line">
              {l.icon}
              {l.label}
            </a>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl px-4 text-xs text-muted sm:px-6 lg:px-8">
        © {year} {info.name}. Заказы принимаются через WhatsApp.
      </p>
    </footer>
  );
}
