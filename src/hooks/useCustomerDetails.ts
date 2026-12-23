import { useEffect, useState } from 'react';
import { readStorage, writeStorage } from '@/lib/storage';
import type { CustomerDetails } from '@/services/whatsapp';

const EMPTY: CustomerDetails = { name: '', phone: '', address: '', comment: '', locationUrl: '' };

/** Данные клиента запоминаются, чтобы не вводить их заново при следующем заказе. */
export function useCustomerDetails() {
  const [details, setDetails] = useState<CustomerDetails>(() => ({
    ...EMPTY,
    ...readStorage<Partial<CustomerDetails>>('customer', {}),
    comment: '',
    locationUrl: '',
  }));

  useEffect(() => {
    const { name, phone, address } = details;
    writeStorage('customer', { name, phone, address });
  }, [details]);

  const update = <K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) =>
    setDetails((prev) => ({ ...prev, [key]: value }));

  return { details, update };
}
