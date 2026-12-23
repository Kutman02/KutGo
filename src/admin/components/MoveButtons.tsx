import { ChevronDown, ChevronUp } from 'lucide-react';

interface MoveButtonsProps {
  index: number;
  total: number;
  onMove: (from: number, to: number) => void;
}

/** Кнопки «выше / ниже» для изменения порядка. */
export function MoveButtons({ index, total, onMove }: MoveButtonsProps) {
  const cls = 'flex h-6 w-7 items-center justify-center rounded-md text-muted transition hover:bg-surface-2 hover:text-ink disabled:opacity-25';
  return (
    <div className="flex flex-col">
      <button type="button" className={cls} aria-label="Выше" disabled={index === 0} onClick={() => onMove(index, index - 1)}>
        <ChevronUp size={16} />
      </button>
      <button type="button" className={cls} aria-label="Ниже" disabled={index === total - 1} onClick={() => onMove(index, index + 1)}>
        <ChevronDown size={16} />
      </button>
    </div>
  );
}

