import { useState } from 'react';
import { readStorage, writeStorage } from '@/lib/storage';
import { useRestaurant } from './useRestaurant';

/**
 * Согласие клиента на обработку данных.
 * Запоминается вместе с датой редакции документов: если документы обновили,
 * клиент подтверждает согласие заново.
 */
export function useConsent() {
  const { legal } = useRestaurant();
  const [acceptedVersion, setAcceptedVersion] = useState(() => readStorage<string>('consent', ''));

  const accepted = acceptedVersion === legal.updatedAt;
  const setAccepted = (value: boolean) => {
    const next = value ? legal.updatedAt : '';
    setAcceptedVersion(next);
    writeStorage('consent', next);
  };

  return { required: legal.requireConsent, accepted, setAccepted };
}
