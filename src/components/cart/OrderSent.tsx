import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface OrderSentProps {
  onNewOrder: () => void;
  onBack: () => void;
}

/** Экран после перехода в WhatsApp. */
export function OrderSent({ onNewOrder, onBack }: OrderSentProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-6 py-16 text-center">
      <div className="mb-5 flex h-20 w-20 animate-pop items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
        <CheckCircle2 size={40} />
      </div>
      <h1 className="text-2xl font-semibold">Почти готово!</h1>
      <p className="mt-3 text-muted">
        Мы открыли WhatsApp с текстом заказа. Нажмите <b className="text-ink">«Отправить»</b> в чате — и мы сразу
        возьмём заказ в работу.
      </p>
      <div className="mt-8 flex w-full flex-col gap-2">
        <Button size="lg" block onClick={onNewOrder}>
          Готово, очистить корзину
        </Button>
        <Button size="lg" block variant="ghost" onClick={onBack}>
          Не отправилось? Вернуться к заказу
        </Button>
      </div>
    </div>
  );
}
