import { Plus, Trash2 } from 'lucide-react';
import type { AdminDraft } from '../useAdminDraft';
import { Button } from '@/components/ui/Button';
import { slugify } from '@/lib/id';
import { AdminCard } from '../components/AdminCard';
import { MoveButtons } from '../components/MoveButtons';
import { moveItem, uniqueId } from '../utils';

const INPUT =
  'h-11 w-full rounded-xl border border-line bg-surface px-3 text-[15px] transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15';

export function CategoriesSection({ draft, update }: AdminDraft) {
  if (!draft) return null;
  const { categories, products } = draft;
  const countIn = (id: string) => products.filter((p) => p.categoryId === id).length;

  const addCategory = () =>
    update((d) => {
      const id = uniqueId(`category-${d.categories.length + 1}`, d.categories.map((c) => c.id));
      d.categories.push({ id, name: '', emoji: '🍽️' });
    });

  return (
    <AdminCard
      title="Категории меню"
      description="Порядок здесь = порядок разделов на сайте. Пустые категории на сайте скрыты"
      actions={
        <Button size="sm" icon={<Plus size={16} />} onClick={addCategory}>
          Категория
        </Button>
      }>
      <ul className="flex flex-col gap-2">
        {categories.map((cat, i) => {
          const count = countIn(cat.id);
          return (
            <li key={cat.id} className="flex items-center gap-2 rounded-2xl bg-surface-2/60 p-2 sm:gap-3">
              <MoveButtons index={i} total={categories.length} onMove={(from, to) => update((d) => moveItem(d.categories, from, to))} />
              <input
                aria-label="Эмодзи"
                className={`${INPUT} w-14 text-center text-xl`}
                value={cat.emoji}
                maxLength={4}
                onChange={(e) => update((d) => void (d.categories[i].emoji = e.target.value))}
              />
              <input
                aria-label="Название категории"
                placeholder="Название"
                className={`${INPUT} flex-1`}
                value={cat.name}
                onChange={(e) => update((d) => void (d.categories[i].name = e.target.value))}
                onBlur={() =>
                  update((d) => {
                    // Новым категориям даём читаемый id по названию (если товаров ещё нет)
                    const c = d.categories[i];
                    if (c.id.startsWith('category-') && c.name && countIn(c.id) === 0) {
                      c.id = uniqueId(slugify(c.name), d.categories.filter((_, j) => j !== i).map((x) => x.id));
                    }
                  })
                }
              />
              <span className="hidden w-20 text-right text-xs text-muted sm:block">{count} товаров</span>
              <button
                type="button"
                aria-label="Удалить категорию"
                title={count > 0 ? 'Сначала перенесите или удалите товары этой категории' : 'Удалить'}
                disabled={count > 0}
                onClick={() => update((d) => void d.categories.splice(i, 1))}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted transition hover:bg-red-500/10 hover:text-red-500 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-muted">
                <Trash2 size={18} />
              </button>
            </li>
          );
        })}
      </ul>
    </AdminCard>
  );
}
