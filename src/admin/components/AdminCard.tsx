import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface AdminCardProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function AdminCard({ title, description, actions, children, className }: AdminCardProps) {
  return (
    <section className={cn('rounded-3xl bg-surface p-5 shadow-soft ring-1 ring-line/60 sm:p-6', className)}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-sans text-lg font-bold">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}
