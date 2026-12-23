import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { Copy, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import type { Product } from '@/types/restaurant';
import type { AdminDraft } from '../useAdminDraft';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { formatPrice } from '@/lib/format';
import { slugify } from '@/lib/id';
import { getMinPrice } from '@/services/restaurant';
import { cn } from '@/lib/cn';
import { AdminCard } from '../components/AdminCard';
import { MoveButtons } from '../components/MoveButtons';
import { Toggle } from '../components/Toggle';
import { moveItem, uniqueId } from '../utils';
import { ProductEditor } from './ProductEditor';

export function ProductsSection({ draft, update }: AdminDraft) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [editing, setEditing] = useState<{ product: Product; isNew: boolean } | null>(null);

  const filtered = useMemo(() => {
    if (!draft) return [];
    const term = query.trim().toLowerCase();
    return draft.products
      .map((product, index) => ({ product, index }))
      .filter(({ product }) => (category === 'all' || product.categoryId === category) && (!term || product.name.toLowerCase().includes(term)));
  }, [draft, query, category]);

  if (!draft) return null;
  const { categories, products, order } = draft;
  const categoryOf = (id: string) => categories.find((c) => c.id === id);
  const canReorder = !query && category === 'all';

  const startNew = () =>
    setEditing({
      isNew: true,
      product: {
        id: '',
        categoryId: category !== 'all' ? category : (categories[0]?.id ?? ''),
        name: '',
        description: '',
        price: 0,
        image: '',
        weight: '',
        variants: [],
        available: true,
        popular: false,
      },
    });

  const saveProduct = (p: Product) => {
    update((d) => {
      if (editing?.isNew) {
        const id = uniqueId(slugify(p.name) || 'product', d.products.map((x) => x.id));
        d.products.push({ ...p, id });
      } else {
        const i = d.products.findIndex((x) => x.id === p.id);
        if (i >= 0) d.products[i] = p;
      }
    });
    setEditing(null);
  };

  const duplicate = (index: number) =>
    update((d) => {
      const src = d.products[index];
      const id = uniqueId(`${src.id}-copy`, d.products.map((x) => x.id));
      d.products.splice(index + 1, 0, { ...JSON.parse(JSON.stringify(src)), id, name: `${src.name} (копия)` });
    });

  const remove = (index: number) => {
    if (window.confirm(`Удалить «${products[index].name}»?`)) update((d) => void d.products.splice(index, 1));
  };

  return (
    <>
      <AdminCard
        title="Товары"
        description={`${products.length} позиций в меню`}
        actions={
          <Button icon={<Plus size={17} />} onClick={startNew} disabled={categories.length === 0}>
            Добавить товар
          </Button>
        }>
        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <label className="flex h-11 flex-1 items-center gap-2 rounded-xl bg-surface-2 px-3">
            <Search size={17} className="text-muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск по названию" className="w-full bg-transparent text-sm outline-none" />
          </label>
          <div className="no-scrollbar flex gap-1 overflow-x-auto">
            {[{ id: 'all', name: 'Все', emoji: '' }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={cn(
                  'h-11 shrink-0 rounded-xl px-3 text-sm font-semibold transition',
                  category === c.id ? 'bg-ink text-canvas' : 'bg-surface-2 text-muted hover:text-ink',
                )}>
                {c.emoji} {c.name}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">Товары не найдены</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {filtered.map(({ product: p, index }) => {
              const cat = categoryOf(p.categoryId);
              return (
                <li key={p.id} className={cn('flex items-center gap-3 rounded-2xl bg-surface-2/50 p-2 pr-3', !p.available && 'opacity-60')}>
                  {canReorder && <MoveButtons index={index} total={products.length} onMove={(from, to) => update((d) => moveItem(d.products, from, to))} />}
                  <SmartImage src={p.image} alt="" fallback={cat?.emoji} className="h-14 w-14 shrink-0 rounded-xl object-cover text-2xl" />
                  <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setEditing({ product: p, isNew: false })}>
                    <span className="block truncate font-bold">
                      {p.name}
                      {p.popular && <span className="ml-2 rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-bold text-brand-ink">Хит</span>}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {cat ? `${cat.emoji} ${cat.name}` : '⚠️ без категории'} · {p.variants.length > 1 ? 'от ' : ''}
                      {formatPrice(getMinPrice(p), order.currency)}
                      {p.variants.length > 0 && ` · ${p.variants.length} вар.`}
                    </span>
                  </button>
                  <div className="hidden items-center gap-2 sm:flex" title="В наличии">
                    <Toggle size="sm" checked={p.available} onChange={(v) => update((d) => void (d.products[index].available = v))} />
                  </div>
                  <div className="flex">
                    <IconAction label="Изменить" onClick={() => setEditing({ product: p, isNew: false })}>
                      <Pencil size={16} />
                    </IconAction>
                    <IconAction label="Дублировать" onClick={() => duplicate(index)} className="max-sm:hidden">
                      <Copy size={16} />
                    </IconAction>
                    <IconAction label="Удалить" danger onClick={() => remove(index)}>
                      <Trash2 size={16} />
                    </IconAction>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </AdminCard>

      {editing && (
        <ProductEditor
          product={editing.product}
          isNew={editing.isNew}
          categories={categories}
          onSave={saveProduct}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}

function IconAction({
  label,
  danger,
  className,
  onClick,
  children,
}: {
  label: string;
  danger?: boolean;
  className?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        'flex h-9 w-9 items-center justify-center rounded-xl text-muted transition',
        danger ? 'hover:bg-red-500/10 hover:text-red-500' : 'hover:bg-surface hover:text-ink',
        className,
      )}>
      {children}
    </button>
  );
}
