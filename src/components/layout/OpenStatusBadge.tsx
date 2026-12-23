import { useOpenStatus } from '@/hooks/useOpenStatus';
import { cn } from '@/lib/cn';

/** Статус работы. compact — строка текста с точкой, без «таблетки». */
export function OpenStatusBadge({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { isOpen, label } = useOpenStatus();
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-semibold',
        compact ? 'text-muted' : 'rounded-full bg-surface-2 px-2.5 py-1',
        className,
      )}>
      <span
        className={cn('h-2 w-2 shrink-0 rounded-full', isOpen ? 'bg-emerald-500' : 'bg-zinc-400 dark:bg-zinc-500')}
        aria-hidden
      />
      <span className={isOpen ? 'text-emerald-700 dark:text-emerald-400' : undefined}>{label}</span>
    </span>
  );
}
