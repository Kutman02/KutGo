import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { Category, Product } from '@/types/restaurant';
import { Dialog } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Field';
import { createId } from '@/lib/id';
import { ImageField } from '../components/ImageField';
import { NumberInput } from '../components/NumberInput';
import { Select } from '../components/Select';
import { Toggle } from '../components/Toggle';

interface ProductEditorProps {
  product: Product;
  categories: Category[];
  isNew: boolean;
  onSave: (product: Product) => void;
  onClose: () => void;
}

const SMALL_INPUT =
  'h-11 w-full rounded-xl border border-line bg-surface px-3 text-[15px] transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15';

/** Форма создания/редактирования товара (в модальном окне). */
export function ProductEditor({ product, categories, isNew, onSave, onClose }: ProductEditorProps) {
  const [p, setP] = useState<Product>(product);
  const [error, setError] = useState('');
  const set = <K extends keyof Product>(key: K, value: Product[K]) => setP((prev) => ({ ...prev, [key]: value }));

  const setVariant = (i: number, patch: Partial<Product['variants'][number]>) =>
    setP((prev) => ({ ...prev, variants: prev.variants.map((v, j) => (j === i ? { ...v, ...patch } : v)) }));

  const submit = () => {
    if (!p.name.trim()) return setError('Введите название');
    if (!p.categoryId) return setError('Выберите категорию');
    if (p.variants.length === 0 && !(p.price > 0)) return setError('Укажите цену');
    if (p.variants.some((v) => !v.name.trim() || !(v.price > 0))) return setError('Заполните название и цену у всех вариантов');
    // Базовая цена = минимальная цена варианта (для сортировок/подписей «от …»)
    const price = p.variants.length ? Math.min(...p.variants.map((v) => v.price)) : p.price;
    onSave({ ...p, name: p.name.trim(), price });
  };

  return (
    <Dialog open onClose={onClose} title={isNew ? 'Новый товар' : 'Редактирование товара'} className="sm:max-w-2xl">
      <div className="flex flex-col gap-5 p-5 pt-7 sm:p-7">
        <h2 className="font-sans text-xl font-bold">{isNew ? 'Новый товар' : 'Редактирование товара'}</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Название" required value={p.name} onChange={(e) => set('name', e.target.value)} data-autofocus />
          <Select
            label="Категория"
            value={p.categoryId}
            onChange={(e) => set('categoryId', e.target.value)}
            options={[
              ...(p.categoryId ? [] : [{ value: '', label: '— выберите —' }]),
              ...categories.map((c) => ({ value: c.id, label: `${c.emoji} ${c.name || c.id}` })),
            ]}
          />
          <div className="sm:col-span-2">
            <Textarea label="Описание / состав" rows={2} value={p.description} onChange={(e) => set('description', e.target.value)} />
          </div>
          {p.variants.length === 0 && <NumberInput label="Цена" required value={p.price} onChange={(v) => set('price', v)} />}
          <Input label="Вес / объём" placeholder="350 г" value={p.weight} onChange={(e) => set('weight', e.target.value)} />
        </div>

        <ImageField label="Фото" value={p.image} onChange={(v) => set('image', v)} />

        <div className="rounded-2xl bg-surface-2/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Варианты (размеры, объём)</p>
              <p className="text-xs text-muted">Например: 26 см / 30 см / 40 см. У каждого своя цена</p>
            </div>
            <Button
              size="sm"
              variant="secondary"
              icon={<Plus size={15} />}
              onClick={() =>
                setP((prev) => ({
                  ...prev,
                  variants: [...prev.variants, { id: createId('v'), name: '', price: prev.variants.length ? 0 : prev.price }],
                }))
              }>
              Вариант
            </Button>
          </div>
          {p.variants.length > 0 && (
            <ul className="flex flex-col gap-2">
              {p.variants.map((v, i) => (
                <li key={v.id} className="flex items-center gap-2">
                  <input aria-label="Название варианта" placeholder="30 см" className={SMALL_INPUT} value={v.name} onChange={(e) => setVariant(i, { name: e.target.value })} />
                  <input
                    aria-label="Цена варианта"
                    type="number"
                    min={0}
                    placeholder="Цена"
                    className={`${SMALL_INPUT} w-32`}
                    value={v.price || ''}
                    onChange={(e) => setVariant(i, { price: Math.max(0, Number(e.target.value)) })}
                  />
                  <button
                    type="button"
                    aria-label="Удалить вариант"
                    onClick={() => setP((prev) => ({ ...prev, variants: prev.variants.filter((_, j) => j !== i) }))}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted hover:bg-red-500/10 hover:text-red-500">
                    <Trash2 size={17} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Toggle label="В наличии" description="Если выключено — товар виден, но заказать нельзя" checked={p.available} onChange={(v) => set('available', v)} />
          <Toggle label="Хит продаж" description="Рядом с названием появится пометка «хит»" checked={p.popular} onChange={(v) => set('popular', v)} />
        </div>

        {error && <p className="text-sm font-medium text-red-500">{error}</p>}
      </div>

      <div className="sticky bottom-0 flex gap-2 border-t border-line bg-surface p-4 pb-safe sm:px-7">
        <Button variant="secondary" size="lg" onClick={onClose}>
          Отмена
        </Button>
        <Button size="lg" block onClick={submit}>
          {isNew ? 'Добавить товар' : 'Применить'}
        </Button>
      </div>
    </Dialog>
  );
}
