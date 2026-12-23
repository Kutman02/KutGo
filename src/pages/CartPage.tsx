import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { plural } from '@/lib/format';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { EmptyState } from '@/components/ui/EmptyState';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { CheckoutForm } from '@/components/cart/CheckoutForm';
import { OrderSent } from '@/components/cart/OrderSent';

export default function CartPage() {
  const cart = useCart();
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  if (sent) {
    return (
      <OrderSent
        onNewOrder={() => {
          cart.clear();
          navigate('/');
        }}
        onBack={() => setSent(false)}
      />
    );
  }

  if (cart.isEmpty) {
    return (
      <div className="px-4 sm:px-6 lg:px-10">
        <ScreenHeader title="Корзина" />
        <EmptyState
          emoji="🛒"
          title="В корзине пусто"
          text="Выберите блюда в меню — они появятся здесь"
          action={
            <Link to="/" className={buttonClasses({ size: 'lg' })}>
              Открыть меню
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-10">
      <ScreenHeader
        title="Корзина"
        subtitle={`${cart.count} ${plural(cart.count, ['блюдо', 'блюда', 'блюд'])}`}
        back
        actions={
          confirmClear ? (
            <div className="flex items-center gap-1">
              <button type="button" onClick={cart.clear} className="h-9 rounded-full bg-red-500/10 px-3 text-sm font-bold text-red-600 dark:text-red-400">
                Очистить
              </button>
              <button type="button" onClick={() => setConfirmClear(false)} className="h-9 rounded-full px-3 text-sm font-semibold text-muted">
                Отмена
              </button>
            </div>
          ) : (
            <button
              type="button"
              aria-label="Очистить корзину"
              onClick={() => setConfirmClear(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink">
              <Trash2 size={19} />
            </button>
          )
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_420px] lg:items-start lg:gap-8">
        <section className="rounded-[24px] bg-surface px-4 py-1 sm:px-5 lg:sticky lg:top-6">
          <ul className="divide-y divide-line">
            {cart.lines.map((line) => (
              <CartLineItem key={line.key} line={line} />
            ))}
          </ul>
          <Link to="/" className="flex h-12 items-center border-t border-line text-sm font-bold text-brand-text">
            Добавить ещё блюда
          </Link>
        </section>

        <section className="rounded-[24px] bg-surface p-4 sm:p-6">
          <h2 className="mb-5 text-lg font-extrabold">Куда и кому</h2>
          <CheckoutForm onSent={() => setSent(true)} />
        </section>
      </div>
    </div>
  );
}
