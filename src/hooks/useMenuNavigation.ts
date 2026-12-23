import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { sectionId } from '@/components/menu/sectionId';

/**
 * Переход к категории меню из любого места приложения:
 * если мы уже в меню — плавно прокручиваем, иначе открываем меню и прокручиваем.
 */
export function useMenuNavigation() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return useCallback(
    (categoryId: string) => {
      const scroll = () =>
        document.getElementById(sectionId(categoryId))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (pathname === '/') scroll();
      else {
        navigate('/');
        // ждём, пока меню отрисуется
        window.setTimeout(scroll, 60);
      }
    },
    [pathname, navigate],
  );
}
