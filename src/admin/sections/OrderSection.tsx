import type { AdminDraft } from '../useAdminDraft';
import { Input } from '@/components/ui/Field';
import { AdminCard } from '../components/AdminCard';
import { NumberInput } from '../components/NumberInput';
import { Toggle } from '../components/Toggle';

export function OrderSection({ draft, update }: AdminDraft) {
  if (!draft) return null;
  const { order } = draft;

  return (
    <div className="flex flex-col gap-5">
      <AdminCard title="Способы получения">
        <div className="flex flex-col divide-y divide-line">
          <div className="pb-3">
            <Toggle
              label="Доставка"
              description="Клиент указывает адрес доставки"
              checked={order.deliveryEnabled}
              onChange={(v) => update((d) => void (d.order.deliveryEnabled = v))}
            />
          </div>
          <div className="py-3">
            <Toggle
              label="Самовывоз"
              description="Клиент забирает заказ сам"
              checked={order.pickupEnabled}
              onChange={(v) => update((d) => void (d.order.pickupEnabled = v))}
            />
          </div>
          <div className="pt-3">
            <Toggle
              label="Принимать заказы в нерабочее время"
              description="Заказ будет помечен как предзаказ. Если выключено — кнопка заказа неактивна, пока закрыто"
              checked={order.acceptWhenClosed}
              onChange={(v) => update((d) => void (d.order.acceptWhenClosed = v))}
            />
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Цены и условия" description="0 — условие отключено">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Валюта" value={order.currency} placeholder="сом" onChange={(e) => update((d) => void (d.order.currency = e.target.value))} />
          <Input
            label="Время доставки"
            value={order.deliveryTime}
            placeholder="40–60 мин"
            onChange={(e) => update((d) => void (d.order.deliveryTime = e.target.value))}
          />
          <NumberInput label="Стоимость доставки" value={order.deliveryFee} onChange={(v) => update((d) => void (d.order.deliveryFee = v))} />
          <NumberInput
            label="Бесплатная доставка от суммы"
            value={order.freeDeliveryFrom}
            onChange={(v) => update((d) => void (d.order.freeDeliveryFrom = v))}
          />
          <NumberInput label="Минимальная сумма заказа" value={order.minOrder} onChange={(v) => update((d) => void (d.order.minOrder = v))} />
        </div>
      </AdminCard>
    </div>
  );
}
