import { useOpenStatus } from '@/hooks/useOpenStatus';
import { useRestaurant } from '@/hooks/useRestaurant';
import { cn } from '@/lib/cn';

/** «Сейчас закрыто» — коротко, одной строкой, сразу в меню. */
export function StoreStatusBanner({ className }: { className?: string }) {
  const { isOpen, label } = useOpenStatus();
  const { order } = useRestaurant();
  if (isOpen) return null;

  return (
    <p role="status" className={cn('rounded-[16px] bg-surface px-4 py-3 text-sm', className)}>
      <b className="font-bold">Сейчас закрыто.</b>{' '}
      <span className="text-muted">
        {label}. {order.acceptWhenClosed ? 'Можно оформить предзаказ.' : 'Заказ — в рабочее время.'}
      </span>
    </p>
  );
}
