import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Category } from '@/types/restaurant';
import { cn } from '@/lib/cn';
import { sectionId } from './sectionId';

interface CategoryNavProps {
  categories: Category[];
  activeId: string | null;
  query: string;
  onQueryChange: (q: string) => void;
}

/** Липкая лента категорий + поиск по меню. */
export function CategoryNav({ categories, activeId, query, onQueryChange }: CategoryNavProps) {
  const [searchOpen, setSearchOpen] = useState(Boolean(query));
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Держим активную категорию в зоне видимости ленты
  useEffect(() => {
    if (!activeId) return;
    const chip = listRef.current?.querySelector<HTMLElement>(`[data-id="${activeId}"]`);
    chip?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [activeId]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const scrollTo = (id: string) => {
    document.getElementById(sectionId(id))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const closeSearch = () => {
    onQueryChange('');
    setSearchOpen(false);
  };

  return (
    <div className="sticky top-16 z-30 -mx-4 border-b border-line/70 bg-canvas/85 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:top-[72px] lg:mx-0 lg:rounded-b-2xl lg:px-0">
      <div className="flex h-14 items-center gap-2">
        {/* Поиск: на мобильных раскрывается на всю ширину */}
        <div
          className={cn(
            'flex items-center transition-all',
            searchOpen ? 'flex-1 md:max-w-xs' : 'w-10 md:w-64',
          )}>
          <label
            className={cn(
              'flex h-10 w-full items-center gap-2 rounded-full bg-surface-2 px-3 transition focus-within:ring-2 focus-within:ring-brand/30',
              !searchOpen && 'max-md:cursor-pointer max-md:justify-center max-md:px-0',
            )}
            onClick={() => setSearchOpen(true)}>
            <Search size={17} className="shrink-0 text-muted" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Поиск блюд"
              aria-label="Поиск блюд"
              className={cn(
                'w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted',
                !searchOpen && 'max-md:hidden',
              )}
            />
            {query && (
              <button type="button" aria-label="Очистить поиск" onClick={closeSearch} className="text-muted hover:text-ink">
                <X size={16} />
              </button>
            )}
          </label>
        </div>

        <div
          ref={listRef}
          className={cn('no-scrollbar flex flex-1 gap-1.5 overflow-x-auto', searchOpen && 'max-md:hidden')}>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              data-id={c.id}
              onClick={() => scrollTo(c.id)}
              className={cn(
                'flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition',
                activeId === c.id ? 'bg-ink text-canvas' : 'text-muted hover:bg-surface-2 hover:text-ink',
              )}>
              <span aria-hidden>{c.emoji}</span>
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
