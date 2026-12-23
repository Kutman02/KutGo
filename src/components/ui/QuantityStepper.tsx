import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  /** brand — заметный (поверх фото), neutral — спокойный (в списках) */
  tone?: 'neutral' | 'brand';
  className?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  size = 'md',
  tone = 'neutral',
  className,
}: QuantityStepperProps) {
  const btn = cn(
    'flex items-center justify-center rounded-full transition active:scale-90 disabled:opacity-35',
    size === 'sm' ? 'h-8 w-8' : 'h-11 w-11',
    tone === 'brand' ? 'hover:bg-black/10' : 'hover:bg-surface',
  );
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full p-0.5',
        tone === 'brand' ? 'bg-brand text-brand-ink shadow-float' : 'bg-surface-2',
        className,
      )}
      onClick={(e) => e.stopPropagation()}>
      <button type="button" aria-label="Уменьшить" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min}>
        <Minus size={size === 'sm' ? 15 : 18} strokeWidth={2.75} />
      </button>
      <span
        key={value}
        className={cn('animate-bump text-center font-extrabold tabular-nums', size === 'sm' ? 'w-6 text-sm' : 'w-8 text-base')}>
        {value}
      </span>
      <button type="button" aria-label="Увеличить" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max}>
        <Plus size={size === 'sm' ? 15 : 18} strokeWidth={2.75} />
      </button>
    </div>
  );
}
