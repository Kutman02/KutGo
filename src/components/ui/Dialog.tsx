import { useEffect, useRef, type ReactNode, type TouchEvent } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

/** Насколько нужно потянуть шторку вниз, чтобы она закрылась (px). */
const CLOSE_DISTANCE = 110;

/**
 * Адаптивное модальное окно: на телефоне — шторка снизу (закрывается свайпом вниз),
 * на ПК — окно по центру. Закрывается по Esc и тапу по фону, блокирует прокрутку страницы.
 */
export function Dialog({ open, onClose, title, children, className }: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startY: number; dy: number } | null>(null);
  // onClose часто передают стрелочной функцией — держим её в ref,
  // чтобы эффект не перезапускался (и не сбивал фокус) на каждой перерисовке
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCloseRef.current();
    // Блокируем прокрутку и html, и body — иначе iPhone прокручивает страницу под окном
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow];
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    const auto = panelRef.current?.querySelector<HTMLElement>('[data-autofocus], [autofocus]');
    (auto ?? panelRef.current)?.focus({ preventScroll: true });
    return () => {
      [html.style.overflow, document.body.style.overflow] = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // --- Свайп вниз для закрытия (только когда содержимое прокручено к началу) ---
  const setOffset = (dy: number, animate: boolean) => {
    const panel = panelRef.current;
    if (!panel) return;
    panel.style.transition = animate ? 'transform 0.25s cubic-bezier(0.2, 0.9, 0.25, 1)' : 'none';
    panel.style.transform = dy ? `translateY(${dy}px)` : '';
  };

  const onTouchStart = (e: TouchEvent) => {
    if ((scrollRef.current?.scrollTop ?? 0) > 0) return;
    drag.current = { startY: e.touches[0].clientY, dy: 0 };
  };

  const onTouchMove = (e: TouchEvent) => {
    if (!drag.current) return;
    const dy = e.touches[0].clientY - drag.current.startY;
    if (dy <= 0) {
      // тянут вверх — это обычная прокрутка содержимого
      drag.current = null;
      setOffset(0, false);
      return;
    }
    drag.current.dy = dy;
    setOffset(dy, false);
  };

  const onTouchEnd = () => {
    if (!drag.current) return;
    const { dy } = drag.current;
    drag.current = null;
    if (dy > CLOSE_DISTANCE) {
      setOffset(window.innerHeight, true);
      window.setTimeout(() => onCloseRef.current(), 200);
    } else {
      setOffset(0, true);
    }
  };

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 animate-fade-in touch-none bg-black/55" onClick={() => onCloseRef.current()} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        className={cn(
          'relative flex max-h-[92dvh] w-full animate-sheet-up flex-col overflow-hidden bg-surface shadow-sheet outline-none will-change-transform sm:animate-fade-in',
          'rounded-t-[28px] sm:max-w-lg sm:rounded-[28px]',
          className,
        )}>
        <div className="absolute left-1/2 top-2 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-white/80 sm:hidden" />
        <button
          type="button"
          onClick={() => onCloseRef.current()}
          aria-label="Закрыть"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink">
          <X size={18} />
        </button>
        <div ref={scrollRef} className="overflow-y-auto overscroll-contain">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
