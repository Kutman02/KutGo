import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';

interface OrderSentProps {
  onNewOrder: () => void;
  onBack: () => void;
}

/** Экран после перехода в WhatsApp. */
export function OrderSent({ onNewOrder, onBack }: OrderSentProps) {
  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-sm flex-col justify-center px-6 py-12">
      <div className="mb-6 flex h-16 w-16 animate-bump items-center justify-center rounded-[20px] bg-[#25D366] text-[#0b2e17]">
        <WhatsAppIcon size={32} />
      </div>
      <h1 className="poster text-4xl">Осталось нажать «Отправить»</h1>
      <p className="mt-4 text-muted">
        Мы открыли WhatsApp с готовым текстом заказа. Отправьте сообщение — и заведение возьмёт заказ в работу.
      </p>
      <div className="mt-8 flex flex-col gap-2">
        <Button size="lg" block onClick={onNewOrder}>
          Отправил, очистить корзину
        </Button>
        <Button size="lg" block variant="ghost" onClick={onBack}>
          WhatsApp не открылся
        </Button>
      </div>
    </div>
  );
}
