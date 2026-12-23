import type { AdminDraft } from '../useAdminDraft';
import { Input, Textarea } from '@/components/ui/Field';
import { AdminCard } from '../components/AdminCard';
import { ImageField } from '../components/ImageField';

const BRAND_PRESETS = ['#ffc21a', '#f04e23', '#e11d48', '#ea580c', '#16a34a', '#0891b2', '#2563eb', '#7c3aed', '#1c1917'];

export function GeneralSection({ draft, update }: AdminDraft) {
  if (!draft) return null;
  const { info } = draft;

  return (
    <div className="flex flex-col gap-5">
      <AdminCard title="Основное" description="Название и описание, которые видят клиенты">
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Название заведения" required value={info.name} onChange={(e) => update((d) => void (d.info.name = e.target.value))} />
          <Input label="Слоган" value={info.tagline} placeholder="Горячая еда с доставкой" onChange={(e) => update((d) => void (d.info.tagline = e.target.value))} />
          <div className="md:col-span-2">
            <Textarea label="Описание" rows={3} value={info.description} onChange={(e) => update((d) => void (d.info.description = e.target.value))} />
          </div>
          <Input label="Город" value={info.city} onChange={(e) => update((d) => void (d.info.city = e.target.value))} />
          <Input label="Адрес" value={info.address} placeholder="ул. Киевская, 95" onChange={(e) => update((d) => void (d.info.address = e.target.value))} />
        </div>
      </AdminCard>

      <AdminCard title="Оформление" description="Логотип, обложка и фирменный цвет сайта">
        <div className="grid gap-6 md:grid-cols-2">
          <ImageField label="Логотип" aspect="square" value={info.logo} onChange={(v) => update((d) => void (d.info.logo = v))} hint="Квадратная картинка, от 256×256" />
          <ImageField label="Обложка" value={info.coverImage} onChange={(v) => update((d) => void (d.info.coverImage = v))} hint="Широкая картинка, от 1600×600" />
        </div>
        <div className="mt-6 flex flex-col gap-2">
          <span className="text-sm font-semibold">Фирменный цвет</span>
          <div className="flex flex-wrap items-center gap-2">
            {BRAND_PRESETS.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={c}
                onClick={() => update((d) => void (d.info.brandColor = c))}
                className="h-9 w-9 rounded-full ring-offset-2 ring-offset-surface transition hover:scale-110"
                style={{ background: c, boxShadow: info.brandColor === c ? `0 0 0 2px var(--surface), 0 0 0 4px ${c}` : undefined }}
              />
            ))}
            <label className="ml-2 flex h-10 items-center gap-2 rounded-full bg-surface-2 pl-1 pr-3">
              <input
                type="color"
                value={info.brandColor}
                onChange={(e) => update((d) => void (d.info.brandColor = e.target.value))}
                className="h-8 w-8 cursor-pointer rounded-full border-0 bg-transparent p-0"
              />
              <span className="font-mono text-sm">{info.brandColor}</span>
            </label>
          </div>
        </div>
      </AdminCard>
    </div>
  );
}
