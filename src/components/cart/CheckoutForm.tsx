import { useState, type FormEvent } from 'react';
import { LocateFixed, Loader2, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { useOpenStatus } from '@/hooks/useOpenStatus';
import { useCustomerDetails } from '@/hooks/useCustomerDetails';
import { calcTotals, type FulfillmentType } from '@/services/pricing';
import { buildMapsUrl, buildOrderMessage, buildWhatsAppUrl } from '@/services/whatsapp';
import { formatPrice } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Field';
import { Segmented } from '@/components/ui/Segmented';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { CartTotals } from './CartTotals';

type Errors = Partial<Record<'name' | 'address', string>>;

interface CheckoutFormProps {
  onSent: () => void;
}

/**
 * Оформление заказа: имя, адрес, способ получения → кнопка «Заказать»
 * открывает WhatsApp с готовым текстом заказа.
 */
export function CheckoutForm({ onSent }: CheckoutFormProps) {
  const { info, order, contacts } = useRestaurant();
  const cart = useCart();
  const status = useOpenStatus();
  const { details, update } = useCustomerDetails();

  const [fulfillment, setFulfillment] = useState<FulfillmentType>(order.deliveryEnabled ? 'delivery' : 'pickup');
  const [errors, setErrors] = useState<Errors>({});
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState('');

  const isDelivery = fulfillment === 'delivery';
  const totals = calcTotals(cart.subtotal, order, fulfillment);
  const closedBlocked = !status.isOpen && !order.acceptWhenClosed;
  const minOrderBlocked = totals.missingForMinOrder > 0;
  const noWhatsApp = !contacts.whatsapp;

  const validate = (): Errors => {
    const next: Errors = {};
    if (details.name.trim().length < 2) next.name = 'Введите ваше имя';
    if (isDelivery && details.address.trim().length < 5) next.address = 'Укажите адрес доставки';
    return next;
  };

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Браузер не поддерживает геолокацию');
      return;
    }
    setLocating(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        update('locationUrl', buildMapsUrl(pos.coords.latitude, pos.coords.longitude));
        setLocating(false);
      },
      () => {
        setGeoError('Не удалось определить местоположение. Разрешите доступ или введите адрес вручную.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 15_000 },
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (closedBlocked || minOrderBlocked || noWhatsApp) return;

    const message = buildOrderMessage({
      restaurantName: info.name,
      currency: order.currency,
      fulfillment,
      customer: details,
      totals,
      isPreorder: !status.isOpen,
      lines: cart.lines.map((l) => ({
        name: l.product.name,
        variantName: l.variant?.name,
        quantity: l.quantity,
        unitPrice: l.unitPrice,
      })),
    });

    const url = buildWhatsAppUrl(contacts.whatsapp, message);
    // Без 'noopener' в features: с ним window.open всегда возвращает null
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url; // всплывающее окно заблокировано — переходим в этой вкладке
    onSent();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {order.deliveryEnabled && order.pickupEnabled && (
        <Segmented
          value={fulfillment}
          onChange={setFulfillment}
          options={[
            { value: 'delivery', label: '🚚 Доставка', hint: order.deliveryTime || undefined },
            { value: 'pickup', label: '🏃 Самовывоз', hint: info.address || undefined },
          ]}
        />
      )}

      <div className="flex flex-col gap-4">
        <Input
          label="Ваше имя"
          required
          autoComplete="name"
          placeholder="Например, Айбек"
          value={details.name}
          error={errors.name}
          onChange={(e) => update('name', e.target.value)}
        />
        <Input
          label="Телефон"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+996 ___ ___ ___"
          hint="Необязательно — мы ответим вам в WhatsApp"
          value={details.phone}
          onChange={(e) => update('phone', e.target.value)}
        />

        {isDelivery && (
          <div className="flex flex-col gap-2">
            <Textarea
              label="Адрес доставки"
              required
              rows={2}
              autoComplete="street-address"
              placeholder="Улица, дом, квартира, подъезд, этаж"
              value={details.address}
              error={errors.address}
              onChange={(e) => update('address', e.target.value)}
            />
            {details.locationUrl ? (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <LocateFixed size={16} />
                Геолокация добавлена к заказу
                <button
                  type="button"
                  aria-label="Убрать геолокацию"
                  className="ml-auto opacity-70 hover:opacity-100"
                  onClick={() => update('locationUrl', '')}>
                  <X size={16} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={requestLocation}
                disabled={locating}
                className="inline-flex items-center gap-2 self-start rounded-full px-1 text-sm font-semibold text-brand transition hover:opacity-80 disabled:opacity-60">
                {locating ? <Loader2 size={16} className="animate-spin" /> : <LocateFixed size={16} />}
                {locating ? 'Определяем…' : 'Отправить мою геолокацию'}
              </button>
            )}
            {geoError && <p className="text-xs text-red-500">{geoError}</p>}
          </div>
        )}

        <Textarea
          label="Комментарий к заказу"
          rows={2}
          placeholder="Например: без лука, позвонить за 10 минут"
          value={details.comment}
          onChange={(e) => update('comment', e.target.value)}
        />
      </div>

      <div className="rounded-3xl bg-surface-2/60 p-4">
        <CartTotals totals={totals} currency={order.currency} showDelivery={isDelivery} />
      </div>

      <div className="flex flex-col gap-2">
        {closedBlocked && (
          <p className="rounded-xl bg-amber-500/10 px-3 py-2 text-sm font-medium text-amber-700 dark:text-amber-400">
            Сейчас мы закрыты. {status.label}.
          </p>
        )}
        {!closedBlocked && !status.isOpen && (
          <p className="rounded-xl bg-surface-2 px-3 py-2 text-sm text-muted">
            Сейчас нерабочее время — заказ будет оформлен как предзаказ.
          </p>
        )}
        {minOrderBlocked && (
          <p className="rounded-xl bg-amber-500/10 px-3 py-2 text-sm font-medium text-amber-700 dark:text-amber-400">
            Минимальная сумма заказа — {formatPrice(order.minOrder, order.currency)}. Добавьте ещё на{' '}
            {formatPrice(totals.missingForMinOrder, order.currency)}.
          </p>
        )}
        {noWhatsApp && (
          <p className="rounded-xl bg-red-500/10 px-3 py-2 text-sm font-medium text-red-600">
            Номер WhatsApp заведения не настроен.
          </p>
        )}

        <Button
          type="submit"
          variant="whatsapp"
          size="lg"
          block
          disabled={closedBlocked || minOrderBlocked || noWhatsApp || cart.isEmpty}
          icon={<WhatsAppIcon size={22} />}>
          Заказать · {formatPrice(totals.total, order.currency)}
        </Button>
        <p className="text-center text-xs text-muted">
          Откроется WhatsApp с готовым текстом заказа — останется нажать «Отправить»
        </p>
      </div>
    </form>
  );
}
