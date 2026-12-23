/**
 * Схема данных заведения. Всё, что видит клиент на сайте, описано здесь
 * и хранится в `src/data/restaurant.json`.
 */

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface DaySchedule {
  day: DayKey;
  /** Выходной день */
  closed: boolean;
  /** Время открытия, формат HH:MM */
  open: string;
  /** Время закрытия, формат HH:MM. Если меньше open — работа после полуночи */
  close: string;
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  description: string;
  /** Путь к логотипу: /images/... или https://... */
  logo: string;
  coverImage: string;
  city: string;
  address: string;
  /** Фирменный цвет (HEX), задаёт акцент всего сайта */
  brandColor: string;
}

export interface CustomLink {
  id: string;
  label: string;
  url: string;
}

export interface RestaurantContacts {
  /** Номер WhatsApp, на который приходят заказы. Только цифры с кодом страны: 996700123456 */
  whatsapp: string;
  phone: string;
  /** Ссылка на заведение на карте (2ГИС / Google Maps / Яндекс) */
  mapUrl: string;
  instagram: string;
  website: string;
  /** Любые дополнительные ссылки */
  links: CustomLink[];
}

export interface RestaurantHours {
  /** IANA-таймзона заведения, например Asia/Bishkek */
  timezone: string;
  schedule: DaySchedule[];
}

export interface OrderSettings {
  currency: string;
  deliveryEnabled: boolean;
  pickupEnabled: boolean;
  deliveryFee: number;
  /** Бесплатная доставка от суммы (0 — выключено) */
  freeDeliveryFrom: number;
  /** Минимальная сумма заказа (0 — без ограничений) */
  minOrder: number;
  /** Принимать заказы в нерабочее время (как предзаказ) */
  acceptWhenClosed: boolean;
  /** Примерное время доставки, показывается клиенту */
  deliveryTime: string;
}

/**
 * Юридические данные для политики конфиденциальности, условий заказа
 * и согласия клиента. Заполняются в админке, раздел «Документы и согласие».
 */
export interface LegalSettings {
  /** Кто продаёт и обрабатывает данные: «ИП Асанов А. А.» или «ОсОО „Пример“» */
  operatorName: string;
  /** ИНН */
  taxId: string;
  /** Юридический адрес */
  legalAddress: string;
  /** Email или телефон для обращений по персональным данным */
  privacyContact: string;
  /** Сколько заведение хранит переписку с заказом, например «12 месяцев» */
  retentionPeriod: string;
  /** Способы оплаты, например «наличными или переводом курьеру» */
  paymentTerms: string;
  /** Дополнительные условия заказа (свободный текст, абзацы через пустую строку) */
  extraTerms: string;
  /** Дата редакции документов, YYYY-MM-DD. Если её изменить, клиенты дадут согласие заново */
  updatedAt: string;
  /** Требовать отметку согласия перед отправкой заказа */
  requireConsent: boolean;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
}

export interface ProductVariant {
  id: string;
  /** Например «30 см» или «0,5 л» */
  name: string;
  price: number;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  /** Базовая цена. Если есть варианты — используется цена варианта */
  price: number;
  image: string;
  /** Например «450 г» или «0,5 л» */
  weight: string;
  variants: ProductVariant[];
  available: boolean;
  popular: boolean;
}

export interface RestaurantConfig {
  info: RestaurantInfo;
  contacts: RestaurantContacts;
  hours: RestaurantHours;
  order: OrderSettings;
  legal: LegalSettings;
  categories: Category[];
  products: Product[];
}
