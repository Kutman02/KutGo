/**
 * Юридические настройки: значения по умолчанию и производные данные
 * для страниц документов и согласия клиента.
 */
import type { LegalSettings, RestaurantConfig } from '@/types/restaurant';

export const DEFAULT_LEGAL: LegalSettings = {
  operatorName: '',
  taxId: '',
  legalAddress: '',
  privacyContact: '',
  retentionPeriod: '',
  paymentTerms: '',
  extraTerms: '',
  updatedAt: '2026-12-24',
  requireConsent: true,
};

/** Дополняет конфиг полями, которых нет в старых файлах и резервных копиях. */
export function withLegalDefaults(config: RestaurantConfig): RestaurantConfig {
  return { ...config, legal: { ...DEFAULT_LEGAL, ...(config.legal ?? {}) } };
}

/** Кто продаёт и обрабатывает данные. Пока реквизиты не заполнены — название заведения. */
export function getOperatorName(config: RestaurantConfig): string {
  return config.legal.operatorName.trim() || config.info.name;
}

/** Куда писать по вопросам персональных данных. */
export function getPrivacyContact(config: RestaurantConfig): string {
  const { legal, contacts } = config;
  return legal.privacyContact.trim() || contacts.phone.trim() || (contacts.whatsapp ? `WhatsApp +${contacts.whatsapp}` : '');
}

/** Не заполненные реквизиты, без которых документы нельзя считать готовыми. */
export function getMissingLegalFields(legal: LegalSettings): string[] {
  const missing: string[] = [];
  if (!legal.operatorName.trim()) missing.push('продавец (ИП или организация)');
  if (!legal.taxId.trim()) missing.push('ИНН');
  if (!legal.legalAddress.trim()) missing.push('юридический адрес');
  if (!legal.privacyContact.trim()) missing.push('контакт для обращений по персональным данным');
  return missing;
}

/** «2026-12-24» → «24 декабря 2026 г.» */
export function formatLegalDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}
