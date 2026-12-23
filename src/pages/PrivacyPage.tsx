import { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useRestaurant } from '@/hooks/useRestaurant';
import { buildPrivacyPolicy } from '@/content/legal/privacyPolicy';
import { clearAllStorage } from '@/lib/storage';
import { Button } from '@/components/ui/Button';
import { LegalDocumentView } from '@/components/legal/LegalDocumentView';
import { LegalLinks } from '@/components/legal/LegalLinks';

export default function PrivacyPage() {
  const config = useRestaurant();
  const document = useMemo(() => buildPrivacyPolicy(config), [config]);
  const [confirming, setConfirming] = useState(false);

  const clearData = () => {
    clearAllStorage();
    // Корзина живёт в памяти приложения — перезагрузка начинает с чистого листа
    window.location.reload();
  };

  return (
    <LegalDocumentView
      document={document}
      footer={
        <div className="flex flex-col gap-5">
          <div className="rounded-[24px] bg-surface px-5 py-5 sm:px-8">
            <h2 className="text-lg font-extrabold">Данные на этом устройстве</h2>
            <p className="mt-1 text-[15px] text-ink/80">
              Удалим корзину, сохранённые имя, телефон и адрес, отметку о согласии и выбранную тему. Заказы, уже отправленные в WhatsApp, это не затронет.
            </p>
            {confirming ? (
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="danger" onClick={clearData}>
                  <Trash2 size={16} /> Да, удалить
                </Button>
                <Button variant="ghost" onClick={() => setConfirming(false)}>
                  Отмена
                </Button>
              </div>
            ) : (
              <Button variant="secondary" className="mt-4" onClick={() => setConfirming(true)}>
                <Trash2 size={16} /> Удалить мои данные с этого устройства
              </Button>
            )}
          </div>
          <LegalLinks className="px-1" />
        </div>
      }
    />
  );
}
