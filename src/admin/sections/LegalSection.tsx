import { ExternalLink, TriangleAlert } from 'lucide-react';
import type { AdminDraft } from '../useAdminDraft';
import { Input, Textarea } from '@/components/ui/Field';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { getMissingLegalFields } from '@/services/legal';
import { PRIVACY_PATH, TERMS_PATH } from '@/content/legal/paths';
import { AdminCard } from '../components/AdminCard';
import { Toggle } from '../components/Toggle';

const today = () => new Date().toISOString().slice(0, 10);

export function LegalSection({ draft, update }: AdminDraft) {
  if (!draft) return null;
  const { legal } = draft;
  const missing = getMissingLegalFields(legal);

  return (
    <div className="flex flex-col gap-5">
      {missing.length > 0 && (
        <div role="status" className="flex gap-3 rounded-[20px] bg-amber-500/12 px-5 py-4 text-sm text-amber-900 dark:text-amber-200">
          <TriangleAlert size={18} className="mt-0.5 shrink-0" />
          <p>
            <b>Заполните до запуска сайта:</b> {missing.join(', ')}. Пока реквизитов нет, в документах вместо продавца указано название заведения.
          </p>
        </div>
      )}

      <AdminCard
        title="Продавец"
        description="Попадает в политику конфиденциальности, условия заказа и на страницу «О заведении»">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="ИП или организация"
            placeholder="ИП Асанов Азамат Асанович"
            value={legal.operatorName}
            onChange={(e) => update((d) => void (d.legal.operatorName = e.target.value))}
          />
          <Input
            label="ИНН"
            inputMode="numeric"
            placeholder="14 цифр"
            value={legal.taxId}
            onChange={(e) => update((d) => void (d.legal.taxId = e.target.value))}
          />
          <div className="sm:col-span-2">
            <Input
              label="Юридический адрес"
              placeholder="г. Бишкек, ул. Примерная, 1"
              value={legal.legalAddress}
              onChange={(e) => update((d) => void (d.legal.legalAddress = e.target.value))}
            
            />
          </div>
          <div className="sm:col-span-2">
            <Input
              label="Контакт для обращений по персональным данным"
              placeholder="privacy@example.kg или +996 700 123 456"
              hint="Сюда клиенты пишут, чтобы узнать, исправить или удалить свои данные"
              value={legal.privacyContact}
              onChange={(e) => update((d) => void (d.legal.privacyContact = e.target.value))}
            
            />
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Условия" description="Пустое поле — в документе будет общая формулировка">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Способы оплаты"
            placeholder="наличными или переводом курьеру"
            value={legal.paymentTerms}
            onChange={(e) => update((d) => void (d.legal.paymentTerms = e.target.value))}
          />
          <Input
            label="Срок хранения переписки с заказом"
            placeholder="12 месяцев"
            value={legal.retentionPeriod}
            onChange={(e) => update((d) => void (d.legal.retentionPeriod = e.target.value))}
          />
          <div className="sm:col-span-2">
            <Textarea
              label="Дополнительные условия"
              rows={4}
              placeholder="Например: зона доставки, условия для корпоративных заказов. Абзацы разделяйте пустой строкой."
              value={legal.extraTerms}
              onChange={(e) => update((d) => void (d.legal.extraTerms = e.target.value))}
            
            />
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Согласие клиента">
        <div className="flex flex-col gap-5">
          <Toggle
            label="Требовать отметку согласия перед заказом"
            description="Клиент ставит галочку один раз, дальше она запоминается. Если выключить, под кнопкой заказа будет только текст со ссылками на документы"
            checked={legal.requireConsent}
            onChange={(v) => update((d) => void (d.legal.requireConsent = v))}
          />
          <div>
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <Input
                  label="Дата редакции документов"
                  type="date"
                  value={legal.updatedAt}
                  onChange={(e) => update((d) => void (d.legal.updatedAt = e.target.value))}
                />
              </div>
              <button
                type="button"
                className={buttonClasses({ variant: 'secondary', className: 'h-12' })}
                onClick={() => update((d) => void (d.legal.updatedAt = today()))}>
                Сегодня
              </button>
            </div>
            <p className="mt-1.5 text-xs text-muted">
              Меняйте, когда меняются условия или работа с данными. Клиенты подтвердят согласие заново.
            </p>
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Проверить документы" description="Открываются сохранённые данные: сначала нажмите «Сохранить»">
        <div className="flex flex-wrap gap-2">
          <a href={TERMS_PATH} target="_blank" rel="noreferrer" className={buttonClasses({ variant: 'secondary' })}>
            Условия заказа <ExternalLink size={15} />
          </a>
          <a href={PRIVACY_PATH} target="_blank" rel="noreferrer" className={buttonClasses({ variant: 'secondary' })}>
            Политика конфиденциальности <ExternalLink size={15} />
          </a>
        </div>
        <p className="mt-4 text-sm text-muted">
          Тексты составлены под то, как работает сайт, но это не юридическая консультация. Перед запуском покажите их юристу. Чек-лист — в docs/LEGAL.md.
        </p>
      </AdminCard>
    </div>
  );
}
