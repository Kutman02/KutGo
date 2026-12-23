import { Outlet } from 'react-router-dom';
import { useBrandTheme } from '@/hooks/useBrandTheme';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

export function AppLayout() {
  useBrandTheme();
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
