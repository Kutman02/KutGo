import type { ReactNode } from 'react';

interface EmptyStateProps {
  emoji: string;
  title: string;
  text?: string;
  action?: ReactNode;
}

export function EmptyState({ emoji, title, text, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 text-6xl" aria-hidden>
        {emoji}
      </div>
      <h2 className="text-xl font-extrabold">{title}</h2>
      {text && <p className="mt-2 max-w-xs text-[15px] text-muted">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
