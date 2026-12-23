import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Clock, LocateFixed, Loader2, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useRestaurant } from '@/hooks/useRestaurant';
import { useCustomerDetails } from '@/hooks/useCustomerDetails';
import { useOrderState } from '@/hooks/useOrderState';
import { useConsent } from '@/hooks/useConsent';
import type { FulfillmentType } from '@/services/pricing';
import { buildMapsUrl, buildOrderMessage, buildWhatsAppUrl, normalizePhone } from '@/services/whatsapp';
import { formatPrice } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Input, Textarea } from '@/components/ui/Field';
import { Segmented } from '@/components/ui/Segmented';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { CartTotals } from './CartTotals';
import { ConsentCheckbox, ConsentNotice } from './ConsentCheckbox';

type FieldName = 'name' | 'phone' | 'address' | 'consent';
type Errors = Partial<Record<FieldName, string>>;

interface CheckoutFormProps {
  onSent: () => void;
}

/** Геолокация в браузере работает только по HTTPS (или на localhost). */
const canUseGeolocation = typeof window !== 'undefined' && window.isSecureContext && 'geolocation' in navigator;

/**
 * Оформление заказа: имя, адрес, способ получения → кнопка «Заказать»
 * открывает WhatsApp с готовым текстом заказа.
 */
export function CheckoutForm({ onSent }: CheckoutFormProps) {
  const { info, order, contacts } = useRestaurant();
  const cart = useCart();
  const { details, update } = useCustomerDetails();
  const consent = useConsent();

  const [fulfillment, setFulfillment] = useState<FulfillmentType>(order.deliveryEnabled ? 'delivery' : 'pickup');
  const [errors, setErrors] = useState<Errors>({});
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState('');
  const fieldRefs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({});

  const isDelivery = fulfillment === 'delivery';
  const { totals, status, canOrder, isPreorder, blockers } = useOrderState(fulfillment);
  const closedBlocker = blockers.find((b) => b.kind === 'closed');
  const otherBlockers = blockers.filter((b) => b.kind !== 'closed' && b.kind !== 'empty');

  const validate = (): Errors => {
    const next: Errors = {};
    if (details.name.trim().length < 2) next.name = 'Введите ваше имя';
    const phoneDigits = normalizePhone(details.phone);
    if (phoneDigits && (phoneDigits.length < 9 || phoneDigits.length > 15)) next.phone = 'Проверьте номер телефона';
    if (isDelivery && details.address.trim().length < 5) next.address = 'Укажите адрес: улица и номер дома';
    if (consent.required && !consent.accepted) next.consent = 'Чтобы отправить заказ, отметьте согласие';
    return next;
  };

  const setField = (key: Exclude<FieldName, 'consent'>, value: string) => {
    update(key, value);
    // Убираем ошибку, как только клиент начал исправлять поле
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const requestLocation = () => {
    setLocating(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        update('locationUrl', buildMapsUrl(pos.coords.latitude, pos.coords.longitude));
        setLocating(false);
      },
      (err) => {
        setGeoError(
          err.code === err.PERMISSION_DENIED
            ? 'Доступ к геолокации запрещён. Разрешите его в настройках браузера или просто укажите адрес.'
            : 'Не удалось определить местоположение. Укажите адрес вручную.',
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 60_000 },
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canOrder) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    const firstInvalid = (['name', 'phone', 'address', 'consent'] as FieldName[]).find((f) => nextErrors[f]);
    if (firstInvalid) {
      const el = fieldRefs.current[firstInvalid];
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el?.focus({ preventScroll: true });
      return;
    }

    const message = buildOrderMessage({
      restaurantName: info.name,
      currency: order.currency,
      fulfillment,
      customer: details,
      totals,
      isPreorder,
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
      {/* Статус заведения — сверху, чтобы клиент не заполнял форму зря */}
      {closedBlocker && (
        <Notice tone="warning" icon={<Clock size={18} />}>
          {closedBlocker.message} Корзина сохранится — оформите заказ, когда мы откроемся.
        </Notice>
      )}
      {isPreorder && (
        <Notice tone="info" icon={<Clock size={18} />}>
          Сейчас мы закрыты ({status.label.toLowerCase()}). Заказ будет оформлен как <b>предзаказ</b>.
        </Notice>
      )}

      {order.deliveryEnabled && order.pickupEnabled && (
        <Segmented
          value={fulfillment}
          onChange={setFulfillment}
          options={[
            { value: 'delivery', label: 'Доставка', hint: order.deliveryTime || undefined },
            { value: 'pickup', label: 'Заберу сам', hint: info.address || undefined },
          ]}
        />
      )}
      {!order.deliveryEnabled && order.pickupEnabled && info.address && (
        <Notice tone="info">
          Только самовывоз: <b>{info.address}</b>
        </Notice>
      )}

      <div className="flex flex-col gap-4">
        <Input
          ref={(el) => void (fieldRefs.current.name = el)}
          label="Ваше имя"
          required
          autoComplete="name"
          enterKeyHint="next"
          placeholder="Например, Айбек"
          value={details.name}
          error={errors.name}
          onChange={(e) => setField('name', e.target.value)}
        />
        <Input
          ref={(el) => void (fieldRefs.current.phone = el)}
          label="Телефон"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="next"
          placeholder="+996 700 123 456"
          hint="Необязательно — мы ответим вам в WhatsApp"
          value={details.phone}
          error={errors.phone}
          onChange={(e) => setField('phone', e.target.value)}
        />

        {isDelivery && (
          <div className="flex flex-col gap-2">
            <Textarea
              ref={(el) => void (fieldRefs.current.address = el)}
              label="Адрес доставки"
              required
              rows={2}
              autoComplete="street-address"
              placeholder="Улица, дом, квартира, подъезд, этаж"
              value={details.address}
              error={errors.address}
              onChange={(e) => setField('address', e.target.value)}
            />
            {canUseGeolocation &&
              (details.locationUrl ? (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  <LocateFixed size={16} />
                  Геолокация добавлена к заказу
                  <button
                    type="button"
                    aria-label="Убрать геолокацию"
                    className="ml-auto p-1 opacity-70 hover:opacity-100"
                    onClick={() => update('locationUrl', '')}>
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={requestLocation}
                  disabled={locating}
                  className="inline-flex items-center gap-2 self-start rounded-full py-1 text-sm font-semibold text-brand-text transition hover:opacity-80 disabled:opacity-60">
                  {locating ? <Loader2 size={16} className="animate-spin" /> : <LocateFixed size={16} />}
                  {locating ? 'Определяем…' : 'Добавить мою геолокацию (для курьера)'}
                </button>
              ))}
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

      <div className="rounded-[20px] bg-surface-2 p-4">
        <CartTotals totals={totals} currency={order.currency} showDelivery={isDelivery} />
      </div>

      {consent.required && (
        <ConsentCheckbox
          ref={(el) => void (fieldRefs.current.consent = el)}
          checked={consent.accepted}
          error={errors.consent}
          onChange={(value) => {
            consent.setAccepted(value);
            if (value && errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
          }}
        />
      )}

      {otherBlockers.map((b) => (
        <Notice key={b.kind} tone="warning">
          {b.message}
          {b.kind === 'minOrder' && (
            <>
              {' '}
              <Link to="/" className="font-bold underline underline-offset-2">
                Перейти в меню
              </Link>
            </>
          )}
        </Notice>
      ))}

      {/* Кнопка закреплена внизу экрана — не нужно листать до конца формы */}
      <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-10 -mx-4 -mb-4 flex flex-col gap-2 rounded-b-[24px] border-t border-line bg-surface px-4 pb-4 pt-3 sm:-mx-6 sm:-mb-6 sm:px-6 sm:pb-6 lg:bottom-0">
        {blockers[0]?.kind === 'minOrder' ? (
          <Link to="/" className={buttonClasses({ variant: 'secondary', size: 'lg', block: true })}>
            {blockers[0].short}, вернуться в меню
          </Link>
        ) : (
        <Button
          type="submit"
          variant={canOrder ? 'whatsapp' : 'secondary'}
          size="lg"
          block
          disabled={!canOrder}
          className={canOrder ? 'justify-between!' : undefined}>
          {canOrder ? (
            <>
              <span className="flex items-center gap-2.5">
                <WhatsAppIcon size={22} />
                {isPreorder ? 'Предзаказ' : 'Заказать'}
              </span>
              <span className="tabular-nums">{formatPrice(totals.total, order.currency)}</span>
            </>
          ) : (
            blockers[0]?.short
          )}
        </Button>
        )}
        <p className="text-center text-xs text-muted">
          {canOrder
            ? 'Откроется WhatsApp с готовым текстом — останется нажать «Отправить»'
            : 'Заказ отправляется через WhatsApp'}
        </p>
        {!consent.required && <ConsentNotice />}
      </div>
    </form>
  );
}

function Notice({
  tone,
  icon,
  children,
}: {
  tone: 'warning' | 'info';
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      role={tone === 'warning' ? 'alert' : 'status'}
      className={
        tone === 'warning'
          ? 'flex gap-2.5 rounded-[16px] bg-ink px-4 py-3 text-sm text-canvas'
          : 'flex gap-2.5 rounded-[16px] bg-surface-2 px-4 py-3 text-sm text-ink/80'
      }>
      {icon && <span className="mt-0.5 shrink-0">{icon}</span>}
      <p>{children}</p>
    </div>
  );
}
