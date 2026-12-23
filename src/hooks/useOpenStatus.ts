import { useEffect, useState } from 'react';
import { getOpenStatus, type OpenStatus } from '@/services/schedule';
import { useRestaurant } from './useRestaurant';

/** Статус «открыто/закрыто», пересчитывается каждую минуту. */
export function useOpenStatus(): OpenStatus {
  const { hours } = useRestaurant();
  const [status, setStatus] = useState(() => getOpenStatus(hours));

  useEffect(() => {
    setStatus(getOpenStatus(hours));
    const timer = window.setInterval(() => setStatus(getOpenStatus(hours)), 60_000);
    return () => window.clearInterval(timer);
  }, [hours]);

  return status;
}
