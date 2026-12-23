import { cn } from '@/lib/cn';

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

interface SegmentedProps<T extends string> {
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
  className?: string;
}

/** Переключатель-«таблетка» (варианты товара, способ получения). */
export function Segmented<T extends string>({ value, options, onChange, className }: SegmentedProps<T>) {
  return (
    <div role="radiogroup" className={cn('flex gap-1 rounded-2xl bg-surface-2 p-1', className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'flex min-h-10 flex-1 flex-col items-center justify-center rounded-xl px-3 py-1.5 text-sm font-semibold transition',
              active ? 'bg-surface text-ink shadow-soft' : 'text-muted hover:text-ink',
            )}>
            {opt.label}
            {opt.hint && <span className="text-[11px] font-medium text-muted">{opt.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}
