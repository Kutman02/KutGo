import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: 'sm' | 'md';
}

export function IconButton({ label, size = 'md', className, children, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full text-ink transition',
        'hover:bg-surface-2 active:scale-95 disabled:opacity-40',
        size === 'md' ? 'h-10 w-10' : 'h-8 w-8',
        className,
      )}
      {...rest}>
      {children}
    </button>
  );
}
