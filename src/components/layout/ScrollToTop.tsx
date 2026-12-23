import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Прокрутка наверх при смене страницы. */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}
