import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import type { AdminDraft } from '../useAdminDraft';
import { Input } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { buildWhatsAppUrl, normalizePhone } from '@/services/whatsapp';
import { createId } from '@/lib/id';
import { AdminCard } from '../components/AdminCard';

export function ContactsSection({ draft, update }: AdminDraft) {
  if (!draft) return null;
  const { contacts } = draft;
  const wa = normalizePhone(contacts.whatsapp);

  return (
    <div className="flex flex-col gap-5">
      <AdminCard
        title="WhatsApp для заказов"
        description="На этот номер клиенты отправляют заказы из корзины">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="flex-1">
            <Input
              label="Номер WhatsApp"
              required
              inputMode="tel"
              placeholder="996700123456"
              value={contacts.whatsapp}
              onChange={(e) => update((d) => void (d.contacts.whatsapp = e.target.value))}
              onBlur={() => update((d) => void (d.contacts.whatsapp = normalizePhone(d.contacts.whatsapp)))}
              hint="Только цифры, с кодом страны, без «+» и пробелов. Например: 996774522640"
            />
          </div>
          <a
            href={wa.length >= 10 ? buildWhatsAppUrl(wa, 'Тестовое сообщение с сайта ✅') : undefined}
            target="_blank"
            rel="noreferrer"
            aria-disabled={wa.length < 10}
            className={buttonClasses({ variant: 'whatsapp', className: 'sm:mt-7 aria-disabled:pointer-events-none aria-disabled:opacity-45' })}>
            <WhatsAppIcon size={18} />
            Проверить
          </a>
        </div>
      </AdminCard>

      <AdminCard title="Ссылки на заведение" description="Показываются на странице «О нас» и в подвале сайта">
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Ссылка на карте"
            type="url"
            placeholder="https://2gis.kg/bishkek/firm/…"
            hint="2ГИС, Google Maps или Яндекс Карты"
            value={contacts.mapUrl}
            onChange={(e) => update((d) => void (d.contacts.mapUrl = e.target.value))}
          />
          <Input
            label="Телефон для звонков"
            type="tel"
            placeholder="+996 700 123 456"
            value={contacts.phone}
            onChange={(e) => update((d) => void (d.contacts.phone = e.target.value))}
          />
          <Input
            label="Instagram"
            type="url"
            placeholder="https://instagram.com/…"
            value={contacts.instagram}
            onChange={(e) => update((d) => void (d.contacts.instagram = e.target.value))}
          />
          <Input
            label="Сайт"
            type="url"
            placeholder="https://…"
            value={contacts.website}
            onChange={(e) => update((d) => void (d.contacts.website = e.target.value))}
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Дополнительные ссылки"
        description="Telegram, Glovo, отзывы — любые ссылки с вашим названием"
        actions={
          <Button
            size="sm"
            variant="secondary"
            icon={<Plus size={16} />}
            onClick={() => update((d) => void d.contacts.links.push({ id: createId('link'), label: '', url: '' }))}>
            Добавить
          </Button>
        }>
        {contacts.links.length === 0 ? (
          <p className="text-sm text-muted">Пока нет дополнительных ссылок.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {contacts.links.map((link, i) => (
              <li key={link.id} className="grid gap-2 rounded-2xl bg-surface-2/50 p-3 sm:grid-cols-[1fr_2fr_auto] sm:items-center">
                <Input
                  aria-label="Название"
                  placeholder="Название"
                  value={link.label}
                  onChange={(e) => update((d) => void (d.contacts.links[i].label = e.target.value))}
                />
                <Input
                  aria-label="Ссылка"
                  type="url"
                  placeholder="https://…"
                  value={link.url}
                  onChange={(e) => update((d) => void (d.contacts.links[i].url = e.target.value))}
                />
                <div className="flex gap-1">
                  {link.url && (
                    <a href={link.url} target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center rounded-2xl text-muted hover:bg-surface hover:text-ink" aria-label="Открыть">
                      <ExternalLink size={18} />
                    </a>
                  )}
                  <button
                    type="button"
                    aria-label="Удалить ссылку"
                    onClick={() => update((d) => void d.contacts.links.splice(i, 1))}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-muted hover:bg-red-500/10 hover:text-red-500">
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </AdminCard>
    </div>
  );
}
