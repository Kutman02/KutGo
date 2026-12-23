import { Link, NavLink } from 'react-router-dom';
import { Info, Settings2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';
import { IconButton } from '@/components/ui/IconButton';
import { Logo } from './Logo';
import { OpenStatusBadge } from './OpenStatusBadge';
import { ThemeToggle } from './ThemeToggle';

const NAV = [
  { to: '/', label: 'Меню' },
  { to: '/info', label: 'О нас' },
];

export function Header() {
  const { count, subtotal } = useCart();
  const { order } = useRestaurant();

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Logo />

        <nav className="ml-6 hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                cn(
                  'rounded-full px-4 py-2 text-sm font-semibold transition',
                  isActive ? 'bg-surface-2 text-ink' : 'text-muted hover:text-ink',
                )
              }>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <div className="hidden lg:block">
            <OpenStatusBadge />
          </div>

          {import.meta.env.DEV && (
            <Link
              to="/admin"
              className="hidden items-center gap-1.5 rounded-full border border-dashed border-brand/50 px-3 py-1.5 text-xs font-bold text-brand transition hover:bg-brand/10 sm:inline-flex">
              <Settings2 size={14} /> Админка
            </Link>
          )}

          <Link to="/info" className="md:hidden">
            <IconButton label="О заведении" tabIndex={-1}>
              <Info size={20} />
            </IconButton>
          </Link>
          <ThemeToggle />

          <Link
            to="/cart"
            aria-label={`Корзина, ${count} шт.`}
            className={cn(
              'relative flex h-10 items-center gap-2 rounded-full pl-3 pr-3 text-sm font-bold transition active:scale-95',
              count > 0 ? 'bg-brand text-white' : 'bg-surface-2 text-ink hover:bg-line',
            )}>
            <ShoppingBag size={18} />
            {count > 0 ? (
              <>
                <span className="hidden sm:inline">{formatPrice(subtotal, order.currency)}</span>
                <span
                  key={count}
                  className="flex h-5 min-w-5 animate-pop items-center justify-center rounded-full bg-white px-1 text-[11px] text-brand sm:hidden">
                  {count}
                </span>
              </>
            ) : (
              <span className="hidden sm:inline">Корзина</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
