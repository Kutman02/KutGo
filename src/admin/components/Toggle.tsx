import { cn } from '@/lib/cn';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  size?: 'sm' | 'md';
}

export function Toggle({ checked, onChange, label, description, size = 'md' }: ToggleProps) {
  const track = size === 'sm' ? 'h-5 w-9' : 'h-6 w-11';
  const knob = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const shift = size === 'sm' ? 'translate-x-4' : 'translate-x-5';

  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors',
        track,
        checked ? 'bg-brand' : 'bg-line',
      )}>
      <span className={cn('rounded-full bg-white shadow transition-transform', knob, checked && shift)} />
    </button>
  );

  if (!label) return control;

  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl py-1">
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        {description && <span className="block text-xs text-muted">{description}</span>}
      </span>
      {control}
    </label>
  );
}
