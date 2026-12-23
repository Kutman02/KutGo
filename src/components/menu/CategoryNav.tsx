import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import type { Category } from '@/types/restaurant';
import { useMenuNavigation } from '@/hooks/useMenuNavigation';
import { cn } from '@/lib/cn';

interface CategoryNavProps {
  categories: Category[];
  activeId: string | null;
  query: string;
  onQueryChange: (q: string) => void;
}

/**
 * Липкая панель над меню: поиск + категории.
 * На ПК категории живут в боковой панели, здесь остаётся только поиск.
 */
export function CategoryNav({ categories, activeId, query, onQueryChange }: CategoryNavProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const goTo = useMenuNavigation();

  // Держим активную категорию в зоне видимости ленты.
  // Важно: прокручиваем ТОЛЬКО ленту (scrollTo), а не scrollIntoView —
  // тот на iPhone прерывает инерционную прокрутку страницы пальцем.
  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(`[data-id="${activeId}"]`);
    if (!list || !chip) return;
    const left = chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [activeId]);

  return (
    <div className="sticky top-0 z-30 -mx-4 bg-canvas px-4 pb-2.5 pt-2.5 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 lg:pt-6">
      <label className="flex h-11 items-center gap-2.5 rounded-full bg-surface px-4 focus-within:ring-2 focus-within:ring-brand">
        <Search size={18} className="shrink-0 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Найти блюдо"
          aria-label="Найти блюдо"
          enterKeyHint="search"
          // 16px — иначе iPhone увеличивает страницу при нажатии на поле
          className="w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button type="button" aria-label="Очистить поиск" onClick={() => onQueryChange('')} className="-mr-1 rounded-full p-1 text-muted">
            <X size={18} />
          </button>
        )}
      </label>

      {!query && (
        <div ref={listRef} className="no-scrollbar relative -mx-4 mt-2.5 flex gap-1.5 overflow-x-auto overscroll-x-contain px-4 lg:hidden">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              data-id={c.id}
              onClick={() => goTo(c.id)}
              className={cn(
                'h-9 shrink-0 rounded-full px-4 text-sm font-semibold',
                activeId === c.id ? 'bg-ink text-canvas' : 'bg-surface text-ink/70',
              )}>
              {c.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
