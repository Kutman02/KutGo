import { NavLink } from 'react-router-dom';
import { Info, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { cn } from '@/lib/cn';

const TABS = [
  { to: '/', label: 'Меню', icon: UtensilsCrossed, end: true },
  { to: '/cart', label: 'Корзина', icon: ShoppingBag, end: false },
  { to: '/info', label: 'О нас', icon: Info, end: false },
];

/** Нижняя панель вкладок на телефоне — как в нативном приложении. */
export function TabBar() {
  const { count } = useCart();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="mx-auto flex h-16 max-w-md">
        {TABS.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors',
                  isActive ? 'text-ink' : 'text-muted',
                )
              }>
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'relative flex h-8 w-14 items-center justify-center rounded-full transition-colors',
                      isActive && 'bg-brand text-brand-ink',
                    )}>
                    <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
                    {to === '/cart' && count > 0 && (
                      <span
                        key={count}
                        className="absolute -right-0.5 -top-1 flex h-[18px] min-w-[18px] animate-bump items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-canvas ring-2 ring-surface">
                        {count}
                      </span>
                    )}
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
