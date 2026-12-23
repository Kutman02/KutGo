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
    <div role="radiogroup" className={cn('flex gap-1 rounded-[18px] bg-surface-2 p-1', className)}>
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
              'flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center rounded-[14px] px-3 py-1.5 text-sm font-bold transition',
              active ? 'bg-ink text-canvas' : 'text-muted hover:text-ink',
            )}>
            {opt.label}
            {opt.hint && <span className="max-w-full truncate text-[11px] font-medium opacity-70">{opt.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}
