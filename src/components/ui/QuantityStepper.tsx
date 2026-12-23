import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export function QuantityStepper({ value, onChange, min = 0, max = 99, size = 'md', className }: QuantityStepperProps) {
  const btn = cn(
    'flex items-center justify-center rounded-full transition active:scale-90 disabled:opacity-35',
    size === 'sm' ? 'h-8 w-8' : 'h-10 w-10',
  );
  return (
    <div
      className={cn('inline-flex items-center rounded-full bg-surface-2 p-1', className)}
      onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        aria-label="Уменьшить"
        className={cn(btn, 'hover:bg-surface')}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}>
        <Minus size={size === 'sm' ? 15 : 17} strokeWidth={2.5} />
      </button>
      <span
        key={value}
        className={cn('animate-pop text-center font-bold tabular-nums', size === 'sm' ? 'w-7 text-sm' : 'w-9')}>
        {value}
      </span>
      <button
        type="button"
        aria-label="Увеличить"
        className={cn(btn, 'hover:bg-surface')}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}>
        <Plus size={size === 'sm' ? 15 : 17} strokeWidth={2.5} />
      </button>
    </div>
  );
}
