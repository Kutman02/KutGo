import { useOpenStatus } from '@/hooks/useOpenStatus';
import { cn } from '@/lib/cn';

export function OpenStatusBadge({ className }: { className?: string }) {
  const { isOpen, label } = useOpenStatus();
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
        isOpen
          ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
          : 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
        className,
      )}>
      <span className={cn('h-1.5 w-1.5 rounded-full', isOpen ? 'animate-pulse bg-emerald-500' : 'bg-amber-500')} />
      {label}
    </span>
  );
}
