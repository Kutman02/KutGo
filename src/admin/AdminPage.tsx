import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Check, ExternalLink, Loader2, RotateCcw, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { useBrandTheme } from '@/hooks/useBrandTheme';
import { cn } from '@/lib/cn';
import { useAdminDraft } from './useAdminDraft';
import { ADMIN_SECTIONS } from './sections';

function useHashSection(): [string, (id: string) => void] {
  const read = () => window.location.hash.slice(1) || ADMIN_SECTIONS[0].id;
  const [id, setId] = useState(read);
  useEffect(() => {
    const onHash = () => setId(read());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return [id, (next) => (window.location.hash = next)];
}

/**
 * Админ-панель. Доступна ТОЛЬКО в режиме разработки: `npm run dev` → /admin.
 * Изменения сохраняются в src/data/restaurant.json и попадают на сайт после `npm run build`.
 */
export default function AdminPage() {
  useBrandTheme();
  const admin = useAdminDraft();
  const [sectionId, setSectionId] = useHashSection();
  const section = ADMIN_SECTIONS.find((s) => s.id === sectionId) ?? ADMIN_SECTIONS[0];
  const SectionComponent = section.component;

  useEffect(() => {
    document.title = 'Админка — KutGo';
  }, []);

  if (admin.loadError) {
    return (
      <div className="mx-auto max-w-md p-10 text-center">
        <p className="text-lg font-bold">Не удалось загрузить данные</p>
        <p className="mt-2 text-sm text-muted">{admin.loadError}</p>
        <p className="mt-4 text-sm text-muted">Админка работает только при запуске через «npm run dev».</p>
      </div>
    );
  }

  if (!admin.draft) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-muted">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      {/* Верхняя панель */}
      <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <div className="min-w-0">
            <p className="truncate font-display text-base font-semibold">{admin.draft.info.name}</p>
            <p className="text-xs font-semibold text-muted">Админка (режим разработки)</p>
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <SaveStatus dirty={admin.dirty} saving={admin.saving} savedAt={admin.savedAt} />
            <ThemeToggle />
            <Link to="/" target="_blank" className={buttonClasses({ variant: 'ghost', size: 'sm', className: 'max-sm:hidden' })}>
              <ExternalLink size={15} />
              Сайт
            </Link>
            <Button variant="secondary" size="sm" icon={<RotateCcw size={15} />} disabled={!admin.dirty || admin.saving} onClick={admin.reset}>
              <span className="max-sm:hidden">Отменить</span>
            </Button>
            <Button
              size="sm"
              icon={admin.saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              disabled={!admin.dirty || admin.saving}
              onClick={() => void admin.save()}>
              Сохранить
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row">
        {/* Навигация по разделам */}
        <nav className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:sticky lg:top-24 lg:mx-0 lg:w-60 lg:shrink-0 lg:flex-col lg:self-start lg:px-0">
          {ADMIN_SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSectionId(id)}
              className={cn(
                'flex h-11 shrink-0 items-center gap-2.5 rounded-xl px-3.5 text-sm font-semibold transition',
                section.id === id ? 'bg-surface text-ink' : 'text-muted hover:bg-surface-2 hover:text-ink',
              )}>
              <Icon size={18} className={section.id === id ? 'text-brand-text' : ''} />
              {label}
            </button>
          ))}
          <p className="mt-4 hidden px-3 text-xs leading-relaxed text-muted lg:block">
            Изменения записываются в <code className="rounded bg-surface-2 px-1">src/data/restaurant.json</code>. Чтобы они
            появились на опубликованном сайте — выполните сборку и деплой.
            <br />
            <br />
            <kbd className="rounded bg-surface-2 px-1">Ctrl/⌘ + S</kbd> — сохранить
          </p>
        </nav>

        <main className="min-w-0 flex-1">
          {(admin.issues.length > 0 || admin.saveError) && (
            <div className="mb-5 rounded-2xl bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-400">
              <p className="flex items-center gap-2 font-bold">
                <AlertTriangle size={17} /> Не сохранено
              </p>
              <ul className="mt-2 list-disc pl-6">
                {admin.saveError && <li>{admin.saveError}</li>}
                {admin.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </div>
          )}
          <SectionComponent {...admin} />
        </main>
      </div>
    </div>
  );
}

function SaveStatus({ dirty, saving, savedAt }: { dirty: boolean; saving: boolean; savedAt: string | null }) {
  if (saving) return null;
  if (dirty)
    return (
      <span className="hidden items-center gap-1.5 text-xs font-semibold text-amber-600 md:flex">
        <span className="h-2 w-2 rounded-full bg-amber-500" /> Есть несохранённые изменения
      </span>
    );
  if (savedAt)
    return (
      <span className="hidden items-center gap-1 text-xs font-semibold text-emerald-600 md:flex">
        <Check size={14} /> Сохранено
      </span>
    );
  return null;
}
