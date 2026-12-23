import { Link, NavLink, useLocation } from 'react-router-dom';
import { Info, Settings2, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useRestaurant } from '@/hooks/useRestaurant';
import { useCart } from '@/hooks/useCart';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { useMenuNavigation } from '@/hooks/useMenuNavigation';
import { groupMenu } from '@/services/restaurant';
import { cn } from '@/lib/cn';
import { LegalLinks } from '@/components/legal/LegalLinks';
import { sectionId } from '@/components/menu/sectionId';
import { VenueIdentity } from './VenueIdentity';
import { DeliveryFacts } from './DeliveryFacts';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEM = 'flex h-11 items-center gap-3 rounded-[14px] px-3 text-[15px] font-semibold transition';

/** Боковая панель приложения на ПК: заведение, категории, навигация. */
export function Sidebar() {
  const config = useRestaurant();
  const { count } = useCart();
  const { pathname } = useLocation();
  const goToCategory = useMenuNavigation();

  const categories = groupMenu(config).map((s) => s.category);
  const active = useScrollSpy(categories.map((c) => sectionId(c.id)));
  const onMenu = pathname === '/';

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] flex-col border-r border-line bg-surface lg:flex">
      <div className="px-5 pb-5 pt-6">
        <VenueIdentity />
      </div>
      <div className="px-5 pb-5">
        <DeliveryFacts layout="column" />
      </div>

      <nav className="no-scrollbar flex flex-1 flex-col gap-0.5 overflow-y-auto border-t border-line px-3 py-4">
        <NavLink to="/" end className={({ isActive }) => cn(NAV_ITEM, isActive ? 'text-ink' : 'text-muted hover:bg-surface-2 hover:text-ink')}>
          <UtensilsCrossed size={19} />
          Меню
        </NavLink>

        <ul className="mb-2 ml-[22px] flex flex-col border-l border-line pl-3">
          {categories.map((c) => {
            const isActive = onMenu && active === sectionId(c.id);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => goToCategory(c.id)}
                  className={cn(
                    'relative flex h-9 w-full items-center gap-2 rounded-xl px-2.5 text-left text-sm transition',
                    isActive ? 'bg-brand font-bold text-brand-ink' : 'text-muted hover:text-ink',
                  )}>
                  <span aria-hidden>{c.emoji}</span>
                  {c.name}
                </button>
              </li>
            );
          })}
        </ul>

        <NavLink
          to="/cart"
          className={({ isActive }) => cn(NAV_ITEM, isActive ? 'bg-surface-2 text-ink' : 'text-muted hover:bg-surface-2 hover:text-ink')}>
          <ShoppingBag size={19} />
          Корзина
          {count > 0 && (
            <span key={count} className="ml-auto flex h-6 min-w-6 animate-bump items-center justify-center rounded-full bg-ink px-1.5 text-xs font-bold text-canvas">
              {count}
            </span>
          )}
        </NavLink>
        <NavLink
          to="/info"
          className={({ isActive }) => cn(NAV_ITEM, isActive ? 'bg-surface-2 text-ink' : 'text-muted hover:bg-surface-2 hover:text-ink')}>
          <Info size={19} />
          О заведении
        </NavLink>
      </nav>

      <LegalLinks className="px-5 pb-3" />
      <div className="flex items-center gap-2 border-t border-line px-4 py-3">
        <ThemeToggle />
        {import.meta.env.DEV && (
          <Link
            to="/admin"
            className="ml-auto flex h-9 items-center gap-1.5 rounded-full border border-dashed border-line px-3 text-xs font-bold text-muted transition hover:text-ink">
            <Settings2 size={14} /> Админка
          </Link>
        )}
      </div>
    </aside>
  );
}
