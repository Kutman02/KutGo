import { Outlet } from 'react-router-dom';
import { useBrandTheme } from '@/hooks/useBrandTheme';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ScrollRestoration } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TabBar } from './TabBar';

/**
 * Оболочка приложения.
 * ПК: боковая панель слева + контент. Телефон: контент + нижние вкладки.
 */
export function AppLayout() {
  useBrandTheme();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  return (
    <div className="min-h-dvh lg:pl-[272px]">
      {/* Каждая вкладка помнит свою позицию прокрутки — как в мобильном приложении */}
      <ScrollRestoration getKey={(location) => location.pathname} />
      {isDesktop && <Sidebar />}
      <main className="pb-[calc(4rem+env(safe-area-inset-bottom)+1.5rem)] lg:pb-12">
        <Outlet />
      </main>
      {!isDesktop && <TabBar />}
    </div>
  );
}
