import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { plural } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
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
      <EmptyState
        emoji="🛒"
        title="Корзина пуста"
        text="Загляните в меню — там много вкусного"
        action={
          <Link to="/">
            <Button size="lg" tabIndex={-1}>
              Перейти в меню
            </Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6 sm:pt-8 lg:px-8">
      <div className="mb-6 flex items-center gap-3">
        <Link
          to="/"
          aria-label="Назад в меню"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 transition hover:bg-line">
          <ArrowLeft size={19} />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">Оформление заказа</h1>
          <p className="text-sm text-muted">
            {cart.count} {plural(cart.count, ['товар', 'товара', 'товаров'])}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_440px] lg:items-start lg:gap-8">
        <section className="rounded-3xl bg-surface p-4 shadow-soft ring-1 ring-line/60 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Корзина</h2>
            {confirmClear ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted">Очистить?</span>
                <Button size="sm" variant="danger" onClick={cart.clear}>
                  Да
                </Button>
                <Button size="sm" variant="secondary" onClick={() => setConfirmClear(false)}>
                  Нет
                </Button>
              </div>
            ) : (
              <Button size="sm" variant="ghost" icon={<Trash2 size={15} />} onClick={() => setConfirmClear(true)}>
                Очистить
              </Button>
            )}
          </div>
          <ul className="mt-2 divide-y divide-line">
            {cart.lines.map((line) => (
              <CartLineItem key={line.key} line={line} />
            ))}
          </ul>
          <Link to="/" className="mt-3 inline-block text-sm font-semibold text-brand hover:opacity-80">
            + Добавить ещё
          </Link>
        </section>

        <section className="rounded-3xl bg-surface p-4 shadow-soft ring-1 ring-line/60 sm:p-6 lg:sticky lg:top-24">
          <h2 className="mb-5 text-lg font-semibold">Ваши данные</h2>
          <CheckoutForm onSent={() => setSent(true)} />
        </section>
      </div>
    </div>
  );
}
