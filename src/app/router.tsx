import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import MenuPage from '@/pages/MenuPage';
import CartPage from '@/pages/CartPage';
import InfoPage from '@/pages/InfoPage';
import PrivacyPage from '@/pages/PrivacyPage';
import TermsPage from '@/pages/TermsPage';
import NotFoundPage from '@/pages/NotFoundPage';
import { PRIVACY_PATH, TERMS_PATH } from '@/content/legal/paths';

/**
 * Админка подключается ТОЛЬКО в режиме разработки (`npm run dev`).
 * В production-сборке условие `import.meta.env.DEV` равно false,
 * поэтому код админки вообще не попадает в бандл.
 */
const AdminPage = import.meta.env.DEV ? lazy(() => import('@/admin/AdminPage')) : null;

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <MenuPage /> },
      { path: '/cart', element: <CartPage /> },
      { path: '/info', element: <InfoPage /> },
      { path: PRIVACY_PATH, element: <PrivacyPage /> },
      { path: TERMS_PATH, element: <TermsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  ...(AdminPage
    ? [
        {
          path: '/admin',
          element: (
            <Suspense fallback={<div className="p-10 text-center text-muted">Загрузка админки…</div>}>
              <AdminPage />
            </Suspense>
          ),
        },
      ]
    : []),
]);
