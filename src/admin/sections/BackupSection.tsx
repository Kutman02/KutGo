import { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import type { RestaurantConfig } from '@/types/restaurant';
import { withLegalDefaults } from '@/services/legal';
import type { AdminDraft } from '../useAdminDraft';
import { Button } from '@/components/ui/Button';
import { AdminCard } from '../components/AdminCard';

export function BackupSection({ draft, replace }: AdminDraft) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  if (!draft) return null;

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `restaurant-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importJson = async (file?: File) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text()) as RestaurantConfig;
      if (!data.info || !Array.isArray(data.products) || !Array.isArray(data.categories)) throw new Error();
      replace(withLegalDefaults(data));
      setMessage('✅ Файл загружен в черновик. Проверьте данные и нажмите «Сохранить».');
    } catch {
      setMessage('❌ Не удалось прочитать файл — это не похоже на экспорт KutGo.');
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <AdminCard
      title="Резервная копия"
      description="Все данные сайта хранятся в одном файле src/data/restaurant.json. Можно скачать копию или загрузить данные из файла">
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" icon={<Download size={17} />} onClick={exportJson}>
          Скачать JSON
        </Button>
        <Button variant="secondary" icon={<Upload size={17} />} onClick={() => fileRef.current?.click()}>
          Загрузить из файла
        </Button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => void importJson(e.target.files?.[0])} />
      </div>
      {message && <p className="mt-4 text-sm">{message}</p>}
    </AdminCard>
  );
}
